#!/usr/bin/env python3
"""Linear sprint cleanup: slot Done issues into the sprint milestone their PR merged in,
move open issues out of past sprints, and close open SIL issues whose PRs all merged.

  sprint_cleanup.py selftest                 # read-only sprint_for assertions
  sprint_cleanup.py plan  [--project ID] [--open-dest current|next|split|active-only] [--today YYYY-MM-DD]
  sprint_cleanup.py apply [--project ID]     # applies the last plan; writes to Linear
  sprint_cleanup.py verify [--project ID]    # re-plans; exits 1 if any move is still pending

Sprints are project milestones (not cycles). A sprint owns the dates
(previous sprint's targetDate, its targetDate], in US Central time.
State lives in $SPRINT_CLEANUP_DIR (default ~/.cache/linear-sprint-cleanup).
"""
import argparse, collections, json, os, sys, urllib.request
from datetime import date, datetime, timedelta
from zoneinfo import ZoneInfo

CT = ZoneInfo("America/Chicago")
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
  nodes{identifier title completedAt state{type} projectMilestone{id name}
        attachments{nodes{url metadata}}}}}}"""


def fetch(project):
    issues, cursor = [], None
    while True:
        page = gql(ISSUES_Q, {"id": project, "c": cursor})["project"]["issues"]
        issues += page["nodes"]
        if not page["pageInfo"]["hasNextPage"]:
            return issues
        cursor = page["pageInfo"]["endCursor"]


CAL_Q = """query{projects(first:25,filter:{name:{startsWith:"Phase "}}){nodes{id name
  projectMilestones(first:30){nodes{id name targetDate}}}}}"""


def brief(name):
    return (name or "none").split(" \u2014")[0]


def fetch_calendar():
    """(calendar, due): calendar = dated milestones of every 'Phase ' project sorted by
    targetDate; due = milestone id -> targetDate ('' for undated, which counts as past)."""
    cal, due = [], {}
    for p in gql(CAL_Q)["projects"]["nodes"]:
        short = brief(p["name"])
        for m in p["projectMilestones"]["nodes"]:
            due[m["id"]] = m["targetDate"] or ""
            if m["targetDate"]:
                cal.append({"project": p["id"], "project_name": p["name"], "id": m["id"], "name": m["name"],
                            "targetDate": m["targetDate"], "label": f"{short} / {brief(m['name'])}"})
    return sorted(cal, key=lambda s: s["targetDate"]), due


SIL_Q = """query($c:String){issues(first:100,after:$c,filter:{team:{key:{eq:"SIL"}},
  state:{type:{nin:["completed","canceled","duplicate"]}}}){pageInfo{hasNextPage endCursor}
  nodes{identifier title state{type} project{name} projectMilestone{name} cycle{id}
        attachments{nodes{url metadata}}}}}"""
STATES_Q = 'query{workflowStates(filter:{team:{key:{eq:"SIL"}}}){nodes{id name type}}}'


def fetch_sil():
    """All open issues in team SIL, plus the id of its completed 'Done' state."""
    issues, cursor = [], None
    while True:
        page = gql(SIL_Q, {"c": cursor})["issues"]
        issues += page["nodes"]
        if not page["pageInfo"]["hasNextPage"]:
            break
        cursor = page["pageInfo"]["endCursor"]
    states = gql(STATES_Q)["workflowStates"]["nodes"]
    done = next(s["id"] for s in states if s["type"] == "completed" and s["name"] == "Done")
    return issues, done




def pr_state(issue):
    """none | merged (all PRs merged) | partial (merged + live PR) | abandoned (merged + rest closed)
    | stale (no merged, all closed-unmerged)."""
    prs = [((a.get("metadata") or {}).get("mergedAt"), (a.get("metadata") or {}).get("status"))
           for a in issue["attachments"]["nodes"] if "github.com" in a["url"] and "/pull/" in a["url"]]
    merged = sum(1 for m, _ in prs if m)
    if not prs or (not merged and any(st != "closed" for _, st in prs)):
        return "none"
    if merged == len(prs):
        return "merged"
    live = any(st != "closed" for m, st in prs if not m)
    if merged:
        return "partial" if live else "abandoned"
    return "stale"


def last_merge(issue):
    return max((a.get("metadata") or {}).get("mergedAt") or "" for a in issue["attachments"]["nodes"]
               if "github.com" in a["url"] and "/pull/" in a["url"])


BUCKETS = {"partial": "partial_merged", "abandoned": "merged_with_abandoned"}


def close_merged(issue, cal, cur):
    """Return (close|None, bucket|None). Merge date outside the calendar falls back to the current sprint."""
    state = pr_state(issue)
    if state == "merged":
        merged = last_merge(issue)
        sprint = sprint_for(ct_day(merged), cal)
        return {"id": issue["identifier"], "title": issue["title"], "to": (sprint or cur)["label"],
                "to_id": (sprint or cur)["id"], "to_project": (sprint or cur)["project"],
                "merged": merged, "fallback": sprint is None}, None
    if state == "stale" and issue["state"]["type"] == "started":
        return None, "stale_closed_prs"
    return None, BUCKETS.get(state)


def no_milestone(issues):
    """Read-only report of open SIL issues with no projectMilestone."""
    nm = [i for i in issues if not i["projectMilestone"]]
    return {"total": len(nm),
            "by_project": dict(collections.Counter((i["project"] or {}).get("name", "(no project)") for i in nm)),
            "no_cycle": [i["identifier"] for i in nm if not i["cycle"]]}


def sprint_for(day, cal):
    """First sprint (any Phase project) whose targetDate >= day, so Sundays/gaps go to the next sprint.
    None only before the first sprint's week or after the last."""
    if day < (date.fromisoformat(cal[0]["targetDate"]) - timedelta(days=6)).isoformat():
        return None
    return next((s for s in cal if day <= s["targetDate"]), None)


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


def target(sprint):
    return {"to": sprint["label"], "to_id": sprint["id"], "to_project": sprint["project"]}


def classify(issue, cal, cur, nxt, dest, due):
    """Return (move|None, skip-reason|None)."""
    t, ms = issue["state"]["type"], issue["projectMilestone"]
    if t == "completed":
        src, when = done_date(issue)
        new = sprint_for(ct_day(when), cal)
        if new is None:
            return None, "done outside sprint window"
        return (None, None) if ms and new["id"] == ms["id"] else (
            {"kind": "done", "from": ms and ms["name"], "src": src, **target(new)}, None)
    if t not in OPEN:
        return None, t
    if not ms:
        return None, f"open, no milestone ({t})"
    if due.get(ms["id"], "") >= cur["targetDate"]:
        return None, None
    new = open_target(t, dest, cur, nxt)
    return (None, f"{t} left in past sprint") if new is None else (
        {"kind": "open", "from": ms["name"], "state": t, **target(new)}, None)


def build_plan(project, dest, today):
    cal, due = fetch_calendar()
    cur = sprint_for(today, cal) or cal[-1]
    project = project or cur["project"]
    pname = next((s["project_name"] for s in cal if s["project"] == project), project)
    nxt = next((s for s in cal if s["targetDate"] > cur["targetDate"]), None)
    moves, skipped = [], collections.Counter()
    issues = fetch(project)
    for i in issues:
        move, why = classify(i, cal, cur, nxt, dest, due)
        if move:
            moves.append({"id": i["identifier"], "title": i["title"], **move})
        elif why:
            skipped[why] += 1
    sil, done_state = fetch_sil()
    closes, buckets = [], collections.defaultdict(list)
    for i in sil:
        close, bucket = close_merged(i, cal, cur)
        if close:
            closes.append(close)
        elif bucket:
            buckets[bucket].append(i["identifier"])
    return {"project": project, "project_name": pname, "today": today,
            "closes": closes, "partial_merged": buckets["partial_merged"],
            "merged_with_abandoned": buckets["merged_with_abandoned"],
            "stale_closed_prs": buckets["stale_closed_prs"], "done_state_id": done_state,
            "no_milestone": no_milestone(sil), "current": cur["label"], "current_date": cur["targetDate"],
            "next": nxt and nxt["label"], "open_dest": dest, "total": len(issues),
            "moves": moves, "skipped": dict(skipped)}


def summary(plan):
    c = collections.Counter
    done = [m for m in plan["moves"] if m["kind"] == "done"]
    opn = [m for m in plan["moves"] if m["kind"] == "open"]
    return {"project": plan["project_name"], "issues": plan["total"], "current": plan["current"],
            "current_date": plan["current_date"], "next": plan["next"],
            "open_dest": plan["open_dest"], "done_moves": len(done),
            "done_by_source": dict(c(m["src"] for m in done)),
            "done_from": dict(c(brief(m["from"]) for m in done)),
            "done_to": dict(c(m["to"] for m in done)),
            "open_moves": len(opn), "open_by_state": dict(c(m["state"] for m in opn)),
            "open_to": dict(c(m["to"] for m in opn)), "left_alone": plan["skipped"],
            "close_merged": {"count": len(plan["closes"]),
                             "to": dict(c(m["to"] for m in plan["closes"])),
                             "ids": [m["id"] for m in plan["closes"]],
                             "fallback_current": [m["id"] for m in plan["closes"] if m["fallback"]],
                             "partial_merged": plan["partial_merged"],
                             "merged_with_abandoned": plan["merged_with_abandoned"]},
            "stale_closed_prs": plan["stale_closed_prs"],
            "no_milestone": plan["no_milestone"]}


def cmd_plan(a):
    plan = build_plan(a.project, a.open_dest, a.today)
    os.makedirs(STATE, exist_ok=True)
    json.dump(plan, open(os.path.join(STATE, "plan.json"), "w"), indent=1)
    print(json.dumps(summary(plan), indent=1))


def cmd_apply(a):
    plan = json.load(open(os.path.join(STATE, "plan.json")))
    if a.project and plan["project"] != a.project:
        sys.exit("plan.json is for a different project; re-run plan")
    ok, failed = 0, []
    # completedAt = apply time: IssueUpdateInput has no completedAt field
    inp = lambda m, extra: {"projectId": m["to_project"], "projectMilestoneId": m["to_id"], **extra}
    closes = [(m, inp(m, {"stateId": plan["done_state_id"]})) for m in plan.get("closes", [])]
    moves = [(m, inp(m, {})) for m in plan["moves"]]
    with open(os.path.join(STATE, "apply.log"), "w") as log:
        for m, body in closes + moves:
            try:
                gql('mutation($id:String!,$i:IssueUpdateInput!){issueUpdate(id:$id,input:$i){success}}',
                    {"id": m["id"], "i": body})
                ok += 1
                log.write(f"{m['id']}\t{m['to']}\tok\n")
            except Exception as e:  # keep going; report every failure
                failed.append(m["id"])
                log.write(f"{m['id']}\t{m['to']}\tFAIL {e}\n")
    print(json.dumps({"applied": ok, "planned": len(closes) + len(moves), "failed": failed,
                      "log": os.path.join(STATE, "apply.log")}))
    sys.exit(1 if failed else 0)


def cmd_verify(a):
    prior = json.load(open(os.path.join(STATE, "plan.json")))
    plan = build_plan(a.project or prior["project"], prior["open_dest"], prior["today"])
    pending = [m["id"] for m in plan["closes"] + plan["moves"]]
    print(json.dumps({"pending": len(pending), "ids": pending[:20]}))
    sys.exit(1 if pending else 0)


def cmd_selftest(a):
    cal, _ = fetch_calendar()
    sun = sprint_for("2026-09-27", cal)  # Sunday between sprints -> next sprint
    assert sun and "Phase 2" in sun["label"] and "Sprint 13" in sun["label"] and sun["targetDate"] == "2026-10-03", sun
    q4 = sprint_for("2026-10-07", cal)  # quarter rollover -> Phase 3's first sprint
    assert q4 and "Phase 3" in q4["label"] and q4["targetDate"] == "2026-10-10", q4
    assert sprint_for("2000-01-01", cal) is None and sprint_for("2100-01-01", cal) is None
    assert ct_day("2026-11-02T05:30:00Z") == "2026-11-01"  # CST (-6) after DST ends
    print("selftest ok")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("cmd", choices=["plan", "apply", "verify", "selftest"])
    p.add_argument("--project", default=None, help="default: project containing today's sprint")
    p.add_argument("--open-dest", default="current", choices=["current", "next", "split", "active-only"])
    p.add_argument("--today", default=datetime.now(CT).date().isoformat())
    a = p.parse_args()
    {"plan": cmd_plan, "apply": cmd_apply, "verify": cmd_verify, "selftest": cmd_selftest}[a.cmd](a)


if __name__ == "__main__":
    main()
