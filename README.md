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

## Testing skills (`skills/testing/`)

Framework/tool-specific testing guidance, one `SKILL.md` per topic:

`playwright-e2e` · `playwright-cli-browser-automation` · `playwright-api-testing` ·
`jest-unit-testing` · `vitest-unit-testing` · `cypress-e2e` ·
`react-testing-library` · `vue-testing-utils` · `pytest-patterns` ·
`selenium-advanced-pom` · `rest-assured-api-framework` · `k6-performance-testing` ·
`lighthouse-performance` · `owasp-security-testing` · `puppeteer-automation` ·
`agent-browser` · `vibe-check-browser-automation` · `code-coverage-analysis` ·
`cicd-pipeline-config` · `msw-api-mocking`

Original content written for this repo — not fetched or installed from any
third-party package.

## Android / Kotlin / Compose skills (`skills/android/`)

`compose-animations` · `compose-focus-navigation` · `compose-modifier-and-layout-style` ·
`compose-recomposition-performance` · `compose-side-effects` · `compose-slot-api-pattern` ·
`compose-stability-diagnostics` · `compose-state-authoring` · `compose-state-deferred-reads` ·
`compose-state-hoisting` · `compose-state-holder-ui-split` · `compose-ui-testing-patterns` ·
`kotlin-control-flow` · `kotlin-coroutines-structured-concurrency` ·
`kotlin-flow-state-event-modeling` · `kotlin-functions` ·
`kotlin-multiplatform-expect-actual` · `kotlin-types-value-class`

Copied unmodified from [chrisbanes/skills](https://github.com/chrisbanes/skills)
(Chris Banes), licensed Apache-2.0 — see
[`skills/android/NOTICE.md`](skills/android/NOTICE.md) and
[`skills/android/LICENSE`](skills/android/LICENSE).

## iOS / Swift / SwiftUI skills (`skills/ios/`)

86 skills spanning SwiftUI, core Swift, and Apple frameworks (AVKit, HealthKit,
CloudKit, CoreML, WidgetKit, and more) — see
[`skills/ios/NOTICE.md`](skills/ios/NOTICE.md) for the full list, or browse
the folder directly.

Copied from [dpearson2699/swift-ios-skills](https://github.com/dpearson2699/swift-ios-skills),
licensed under **PolyForm Perimeter 1.0.0** — not permissive open source. That
license forbids distributing a competing product, including via plug-ins,
and this repo redistributes `skills/ios/` as part of its own plugin
marketplace, which is a real gray area under that clause. Kept in per
explicit decision when this was raised — see
[`skills/ios/NOTICE.md`](skills/ios/NOTICE.md) and
[`skills/ios/LICENSE`](skills/ios/LICENSE) before redistributing this repo
further.

Each skill is a single `SKILL.md` (name + description frontmatter, then
instructions) — the same file works unmodified across tools; only the
install path differs. The iOS skills additionally carry their own
`references/`/`evals/` subfolders, copied as-is.

## Install (local dev machine)

```bash
./install.sh
```

Finds every `SKILL.md` under `skills/` (any depth) and symlinks each one's
directory, flattened by name, into every AI tool config dir it finds under
`$HOME`: Claude Code (`~/.claude/skills`), Codex CLI (`~/.codex/skills`),
Cursor (`~/.cursor/skills`), OpenCode (`~/.config/opencode/skills`), Factory
Droid, Slate, Kiro, Hermes. Tools not installed on this machine are skipped —
re-run after installing a new one. Symlinks mean edits here take effect
everywhere immediately, no re-install needed.

## Install (as a plugin, from anywhere)

This repo is also packaged the way [gstack](https://github.com/garrytan/gstack)
and [chrisbanes/skills](https://github.com/chrisbanes/skills) are, so it can
be installed without cloning it into a fixed local path. Remote:
`https://github.com/shaikhsiddik/AiSkills` (push local commits before using
the remote-based install commands below).

**Claude Code**:
```
/plugin marketplace add shaikhsiddik/AiSkills
/plugin install aiskills@aiskills
```
(or `/plugin marketplace add /Users/shaikhsiddik/AiSkills` to install from
the local path without pushing first)

**Codex CLI**:
```bash
codex plugin marketplace add https://github.com/shaikhsiddik/AiSkills --ref main
codex plugin add aiskills@aiskills
```

**OpenCode** — see [`.opencode/INSTALL.md`](.opencode/INSTALL.md).

## Validate

```bash
npm run lint
```

Runs [`scripts/lint-skills.mjs`](scripts/lint-skills.mjs) against every
`SKILL.md`, checking each against [`skills.schema.json`](skills.schema.json):
`name`/`description` required, `name` kebab-case and matching its directory.
No dependencies — the schema is two flat string fields, not worth pulling in
a YAML/JSON-Schema library for.

## Add a skill

Add `skills/<name>/SKILL.md` (or nest it under a category folder like
`skills/testing/<name>/SKILL.md`) with `name`/`description` frontmatter, run
`npm run lint` to check it, then re-run `./install.sh`.

## License

MIT for this repo's own content — see [`LICENSE`](LICENSE). The
`skills/android/` folder is copied from a third party and stays under its
original Apache-2.0 license (see that folder's own `LICENSE`/`NOTICE.md`).
