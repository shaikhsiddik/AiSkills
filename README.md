# AiSkills

A small, tool-agnostic skill set for the dev loop: plan → build → review → qa → ship,
plus investigate (debugging) and document. Kept intentionally small.

## Skills

| Skill | Use it for |
|---|---|
| [`plan`](skills/plan/SKILL.md) | Scope a feature/bug before writing code |
| [`review`](skills/review/SKILL.md) | Find real bugs in a diff before it ships |
| [`qa`](skills/qa/SKILL.md) | Manually test a running app/feature |
| [`design`](skills/design/SKILL.md) | Audit and fix a UI's visual/interaction quality |
| [`investigate`](skills/investigate/SKILL.md) | Root-cause a bug before fixing it |
| [`ship`](skills/ship/SKILL.md) | Test, commit, and open the PR |
| [`document`](skills/document/SKILL.md) | Keep docs in sync with what shipped |

Each is a single `SKILL.md` (name + description frontmatter, then instructions) —
the same file works unmodified across tools; only the install path differs.

## Install

```bash
./install.sh
```

Symlinks `skills/*` into every AI tool config dir it finds under `$HOME`:
Claude Code (`~/.claude/skills`), Codex CLI (`~/.codex/skills`), Cursor
(`~/.cursor/skills`), OpenCode (`~/.config/opencode/skills`), Factory Droid,
Slate, Kiro, Hermes. Tools not installed on this machine are skipped — re-run
after installing a new one. Symlinks mean edits here take effect everywhere
immediately, no re-install needed.

## Add a skill

Add `skills/<name>/SKILL.md` with `name`/`description` frontmatter, then
re-run `./install.sh`.
