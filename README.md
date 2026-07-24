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

## Adding a skill

1. `mkdir skills/my-new-skill` and write `SKILL.md` with frontmatter:
   ```markdown
   ---
   name: my-new-skill
   description: What it does and when Claude should use it.
   ---

   Instructions...
   ```
2. Add `"./skills/my-new-skill"` to the `skills` array in `.claude-plugin/plugin.json`
3. Commit + push
4. Consumers get it on next plugin update

## Updating on a machine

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
