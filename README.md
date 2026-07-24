# skillreps — Kendall Reid's Agent Skill Library

81 Claude Code skills, installable as a plugin on any machine.

## Install (new machine or teammate)

```
/plugin marketplace add kreidProd/skillreps
/plugin install kreid-skills@kreidprod
```

Two commands. Auto-updates on `git pull` upstream. No symlinks.

## Why a plugin instead of symlinks

Symlinks into `~/.claude/skills/` break when:
- the source folder moves (path changes)
- upstream renames a skill (link points at a dead name)

Both happened. The plugin system owns the install path and resolves updates through git, so neither failure mode applies.

## Repo layout

```
skillreps/
├── .claude-plugin/
│   ├── plugin.json        # registers all 81 skill paths
│   └── marketplace.json   # makes the repo installable
├── skills/
│   ├── <skill-name>/
│   │   └── SKILL.md
│   └── ... (81 total)
└── README.md
```

Skills are flat (not bucketed). Categorize later by moving folders and regenerating `plugin.json` paths if it becomes useful.

## This repo is the only source of truth

Skills are consumed via the plugin install, **not** from `~/.claude/skills/`.
The installed copy lives at `~/.claude/plugins/marketplaces/kreidprod/` and is
managed by the plugin system — **never edit it directly, it is overwritten on
every update.** All edits happen here, then get published.

## Authoring workflow

```bash
bin/new-skill my-skill-name     # scaffold skills/<name>/SKILL.md + register it
$EDITOR skills/my-skill-name/SKILL.md
bin/publish "add my-skill-name" # sync manifest, commit, push, refresh install
```

Then restart Claude Code. Editing an existing skill is the same minus step one.

### Skill drafted in a Claude chat (web / Desktop)

Chat has no filesystem access, so copy the `SKILL.md` block and pipe it in — the
folder name comes from the frontmatter `name:`, so there's nothing to type twice:

```bash
pbpaste | bin/save-skill
bin/publish "add <name>"
```

`save-skill` strips a wrapping ``` fence, rejects content missing `name:` or
`description:`, and prompts before overwriting an existing skill.

In **Claude Code**, skip all of this — paste the skill into the session and ask
Claude to file it.

### Drafting without publishing

To iterate on a skill before it's ready to push, drop it in `~/.claude/skills/<name>/`
— that path still loads and takes effect immediately, no restart needed. Move the
folder into `skills/` here and run `bin/publish` once it's good.

### Scripts

| Script | Does |
|---|---|
| `bin/new-skill <name>` | Scaffolds `SKILL.md` with frontmatter, syncs the manifest |
| `bin/save-skill` | Lands a chat-drafted `SKILL.md` from stdin/clipboard; validates frontmatter |
| `bin/sync-manifest` | Regenerates `plugin.json`'s `skills` array from what's on disk; warns about dirs missing `SKILL.md` |
| `bin/publish [msg]` | sync-manifest → commit → push → `claude plugin marketplace update kreidprod` |

`plugin.json` is **generated** — never hand-edit the `skills` array. A skill
folder without a `SKILL.md` is silently invisible to Claude, which is exactly
the failure `sync-manifest` exists to catch.

## Updating on another machine

```
/plugin marketplace update kreidprod
```

## Important: where skills do and don't work

| Surface | Skills available |
|---|---|
| Claude Code (any machine) | ✅ |
| Claude Desktop | ✅ |
| claude.ai web | ❌ |
| Claude mobile | ❌ |
| Cowork | ⚠️ per-space |

Skills are **local-only**. For cross-surface context (web + mobile), use `~/.claude/CLAUDE.md` and claude.ai Projects/custom instructions instead — those carry *knowledge*, skills carry *procedure*.

## Third-party skills (kept separate, not vendored here)

| Source | Install |
|---|---|
| Matt Pocock | `/plugin marketplace add mattpocock/skills` |
| Google Ads Agent | `/plugin marketplace add itallstartedwithaidea/agent-skills` |
| Anthropic official | `/plugin marketplace add anthropics/claude-plugins-official` |

Third-party skills stay as their own marketplaces — never copied into this repo (keeps provenance and licensing clean, and they auto-update from their source).

## Provenance note

Some skills in this library originated elsewhere. Repo is **private** for that reason. Audit licensing before making it public.
