#!/usr/bin/env python3
"""Linear sprint cleanup: slot Done issues into the sprint milestone their PR merged in,
and move open issues out of past sprints.

  sprint_cleanup.py plan  [--project ID] [--open-dest current|next|split|active-only] [--today YYYY-MM-DD]
  sprint_cleanup.py apply [--project ID]     # applies the last plan; writes to Linear
  sprint_cleanup.py verify [--project ID]    # re-plans; exits 1 if any move is still pending

Sprints are project milestones (not cycles). A sprint owns the dates
(previous sprint's targetDate, its targetDate], in US Central time.
State lives in $SPRINT_CLEANUP_DIR (default ~/.cache/linear-sprint-cleanup).
"""
import argparse, collections, json, os, sys, urllib.request
from datetime import date, datetime, timedelta, timezone

PHASE2 = "3cf5b33d-e7a8-4518-9201-1eb1a36b6126"  # Phase 2 — Q3 2026: Retention & First Revenue
CT = timezone(timedelta(hours=-5))
OPEN = ("backlog", "unstarted", "started")
ACTIVE = ("unstarted", "started")
STATE = os.path.expanduser(os.environ.get("SPRINT_CLEANUP_DIR", "~/.cache/linear-sprint-cleanup"))


def api_key():
    if os.environ.get("LINEAR_API_KEY"):
        return os.environ["LINEAR_API_KEY"]
    cfg = json.load(open(os.path.expanduser("~/.claude.json")))
    return cfg["mcpServers"]["multi-linear"]["env"]["LINEAR_WORKSPACE_SILOH"]


def gql(query, variables=None):
    body = json.dumps({"query": query, "variables": variables or {}}).encode()
    req = urllib.request.Request("https://api.linear.app/graphql", body,
                                 {"Authorization": api_key(), "Content-Type": "application/json"})
    out = json.load(urllib.request.urlopen(req))
    if "errors" in out:
        raise RuntimeError(json.dumps(out["errors"]))
    return out["data"]


ISSUES_Q = """query($id:String!,$c:String){project(id:$id){issues(first:100,after:$c){
  pageInfo{hasNextPage endCursor}
  nodes{identifier title completedAt state{type} projectMilestone{name}
        attachments{nodes{url metadata}}}}}}"""


def fetch(project):
    ms = gql('query($id:String!){project(id:$id){projectMilestones{nodes{id name targetDate}}}}',
             {"id": project})["project"]["projectMilestones"]["nodes"]
    issues, cursor = [], None
    while True:
        page = gql(ISSUES_Q, {"id": project, "c": cursor})["project"]["issues"]
        issues += page["nodes"]
        if not page["pageInfo"]["hasNextPage"]:
            return ms, issues
        cursor = page["pageInfo"]["endCursor"]


def sprint_for(day, sprints):
    """First sprint whose targetDate >= day; None if before the first sprint's week or after the last."""
    if day < (date.fromisoformat(sprints[0]["targetDate"]) - timedelta(days=6)).isoformat():
        return None
    return next((s["name"] for s in sprints if day <= s["targetDate"]), None)


def ct_day(iso):
    return datetime.fromisoformat(iso.replace("Z", "+00:00")).astimezone(CT).date().isoformat()


def done_date(issue):
    merged = [a["metadata"]["mergedAt"] for a in issue["attachments"]["nodes"]
              if (a.get("metadata") or {}).get("mergedAt")]
    return ("pr", max(merged)) if merged else ("completedAt", issue["completedAt"])


def open_target(state, dest, cur, nxt):
    if dest == "current":
        return cur
    if dest == "next":
        return nxt or cur
    if dest == "split":
        return cur if state in ACTIVE else (nxt or cur)
    return cur if state in ACTIVE else None  # active-only


def classify(issue, sprints, cur, nxt, dest, due):
    """Return (move|None, skip-reason|None)."""
    t, ms = issue["state"]["type"], (issue["projectMilestone"] or {}).get("name")
    if t == "completed":
        src, when = done_date(issue)
        new = sprint_for(ct_day(when), sprints)
        if new is None:
            return None, "done outside sprint window"
        return (None, None) if new == ms else ({"kind": "done", "from": ms, "to": new, "src": src}, None)
    if t not in OPEN:
        return None, t
    if not ms:
        return None, f"open, no milestone ({t})"
    if due.get(ms, "") >= due[cur]:
        return None, None
    new = open_target(t, dest, cur, nxt)
    return (None, f"{t} left in past sprint") if new is None else ({"kind": "open", "from": ms, "to": new, "state": t}, None)


def build_plan(project, dest, today):
    ms, issues = fetch(project)
    sprints = sorted((m for m in ms if m["targetDate"]), key=lambda m: m["targetDate"])
    due = {m["name"]: m["targetDate"] for m in sprints}
    due.update({m["name"]: "" for m in ms if not m["targetDate"]})  # undated (Carryover) counts as past
    cur = sprint_for(today, sprints) or sprints[-1]["name"]
    later = [s["name"] for s in sprints if s["targetDate"] > due[cur]]
    nxt = later[0] if later else None
    moves, skipped = [], collections.Counter()
    for i in issues:
        move, why = classify(i, sprints, cur, nxt, dest, due)
        if move:
            moves.append({"id": i["identifier"], "title": i["title"], **move})
        elif why:
            skipped[why] += 1
    return {"project": project, "today": today, "current": cur, "next": nxt, "open_dest": dest,
            "milestone_ids": {m["name"]: m["id"] for m in ms}, "total": len(issues),
            "moves": moves, "skipped": dict(skipped)}


def summary(plan):
    c = collections.Counter
    done = [m for m in plan["moves"] if m["kind"] == "done"]
    opn = [m for m in plan["moves"] if m["kind"] == "open"]
    short = lambda n: (n or "none").split(" —")[0]
    return {"issues": plan["total"], "current": plan["current"], "next": plan["next"],
            "open_dest": plan["open_dest"], "done_moves": len(done),
            "done_by_source": dict(c(m["src"] for m in done)),
            "done_from": dict(c(short(m["from"]) for m in done)),
            "done_to": dict(c(short(m["to"]) for m in done)),
            "open_moves": len(opn), "open_by_state": dict(c(m["state"] for m in opn)),
            "open_to": dict(c(short(m["to"]) for m in opn)), "left_alone": plan["skipped"]}


def cmd_plan(a):
    plan = build_plan(a.project, a.open_dest, a.today)
    os.makedirs(STATE, exist_ok=True)
    json.dump(plan, open(os.path.join(STATE, "plan.json"), "w"), indent=1)
    print(json.dumps(summary(plan), indent=1))


def cmd_apply(a):
    plan = json.load(open(os.path.join(STATE, "plan.json")))
    if plan["project"] != a.project:
        sys.exit("plan.json is for a different project; re-run plan")
    ok, failed = 0, []
    with open(os.path.join(STATE, "apply.log"), "w") as log:
        for m in plan["moves"]:
            try:
                gql('mutation($id:String!,$m:String!){issueUpdate(id:$id,input:{projectMilestoneId:$m}){success}}',
                    {"id": m["id"], "m": plan["milestone_ids"][m["to"]]})
                ok += 1
                log.write(f"{m['id']}\t{m['to']}\tok\n")
            except Exception as e:  # keep going; report every failure
                failed.append(m["id"])
                log.write(f"{m['id']}\t{m['to']}\tFAIL {e}\n")
    print(json.dumps({"applied": ok, "planned": len(plan["moves"]), "failed": failed,
                      "log": os.path.join(STATE, "apply.log")}))
    sys.exit(1 if failed else 0)


def cmd_verify(a):
    prior = json.load(open(os.path.join(STATE, "plan.json")))
    plan = build_plan(a.project, prior["open_dest"], prior["today"])
    pending = [m["id"] for m in plan["moves"]]
    print(json.dumps({"pending": len(pending), "ids": pending[:20]}))
    sys.exit(1 if pending else 0)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("cmd", choices=["plan", "apply", "verify"])
    p.add_argument("--project", default=PHASE2)
    p.add_argument("--open-dest", default="current", choices=["current", "next", "split", "active-only"])
    p.add_argument("--today", default=datetime.now(CT).date().isoformat())
    a = p.parse_args()
    {"plan": cmd_plan, "apply": cmd_apply, "verify": cmd_verify}[a.cmd](a)


if __name__ == "__main__":
    main()
