# AiSkills

A tool-agnostic skill set: 209 skills across the core dev loop (plan → build
→ review → qa → ship), per-framework testing guidance, Android/Kotlin/Compose,
iOS/Swift/SwiftUI, React Native, and DevOps/pipelines — installable in Claude
Code, Codex CLI, Cursor, OpenCode, and others.

| Category | Count | Source |
|---|---|---|
| Core workflow (`skills/`) | 7 | Original |
| Testing (`skills/testing/`) | 20 | Original |
| Android / Kotlin / Compose (`skills/android/`) | 18 | Third-party (Apache-2.0) |
| iOS / Swift / SwiftUI (`skills/ios/`) | 86 | Third-party (PolyForm Perimeter 1.0.0) |
| React Native (`skills/react-native/`) | 9 | Third-party (MIT) |
| DevOps / pipelines (`skills/devops/`) | 69 | Third-party, two sources (MIT) |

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

Copied unmodified from a third-party skill set, licensed Apache-2.0 — see
[`skills/android/NOTICE.md`](skills/android/NOTICE.md) and
[`skills/android/LICENSE`](skills/android/LICENSE) for source and attribution.

## iOS / Swift / SwiftUI skills (`skills/ios/`)

86 skills spanning SwiftUI, core Swift, and Apple frameworks (AVKit, HealthKit,
CloudKit, CoreML, WidgetKit, and more) — see
[`skills/ios/NOTICE.md`](skills/ios/NOTICE.md) for the full list, or browse
the folder directly.

Copied from a third-party skill set, licensed under **PolyForm Perimeter
1.0.0** — not permissive open source. That license forbids distributing a
competing product, including via plug-ins, and this repo redistributes
`skills/ios/` as part of its own plugin marketplace, which is a real gray
area under that clause. Kept in per explicit decision when this was raised —
see [`skills/ios/NOTICE.md`](skills/ios/NOTICE.md) and
[`skills/ios/LICENSE`](skills/ios/LICENSE) for source, attribution, and the
full license text before redistributing this repo further.

Each skill is a single `SKILL.md` (name + description frontmatter, then
instructions) — the same file works unmodified across tools; only the
install path differs. The iOS skills additionally carry their own
`references/`/`evals/` subfolders, copied as-is.

## React Native skills (`skills/react-native/`)

`assess-react-native-migration` · `create-react-native-library` · `github` ·
`github-actions` · `react-native-best-practices` ·
`react-native-brownfield-migration` · `react-native-tv-best-practices` ·
`react-navigation` · `upgrading-react-native`

Copied unmodified from a third-party skill set, licensed MIT — see
[`skills/react-native/NOTICE.md`](skills/react-native/NOTICE.md) and
[`skills/react-native/LICENSE`](skills/react-native/LICENSE) for source and
attribution. Each skill folder also carries its own `agents/openai.yaml`,
`POWER.md`, and `references/` where present — copied as-is. Frontmatter here
also uses optional `license`/`metadata` fields beyond this repo's usual
`name`/`description` — see [`skills.schema.json`](skills.schema.json).

## DevOps / pipeline skills (`skills/devops/`)

69 skills from two third-party MIT-licensed sources:

**From Anmol Nagpal's devops-skills (12):** `adr` · `appsec` · `ci` ·
`deploy` · `docker` · `finops` · `k8s` · `owasp` · `tf` · `wrapper-tf` ·
`devops-github` · `devops-github-actions` (the last two renamed from
`github`/`github-actions` in the source, to avoid colliding with the
unrelated, React-Native-specific `github`/`github-actions` skills already in
`skills/react-native/`).

**From j4flmao's agent-skills, `skills/devops/` (57):** everything in that
folder except two empty placeholder entries and five direct topic/name
duplicates of the set above (`docker`, `kubernetes`, `terraform`, `finops`,
`github-actions`) — cloud providers (`aws`, `azure`, `gcp`, `oracle-cloud`,
`ibm-cloud`, `alibaba-cloud`, `digitalocean`, `hetzner`, ...), Kubernetes
specializations (`kubernetes-patterns`, `kubernetes-autoscaling`,
`kubernetes-operators`, `kubernetes-for-data`), CI tools (`jenkins`,
`circleci`, `gitlab-ci`), GitOps/platform (`argo-cd`, `gitops`, `helm-patterns`,
`crossplane`, `pulumi`, `vault`, `policy-as-code`, `service-mesh`,
`internal-developer-platform`), and more — see
[`skills/devops/NOTICE.md`](skills/devops/NOTICE.md) for the full list.

See [`skills/devops/NOTICE.md`](skills/devops/NOTICE.md) for exactly what
was excluded/renamed and why, and [`LICENSE-anmolnagpal`](skills/devops/LICENSE-anmolnagpal)
/ [`LICENSE-j4flmao`](skills/devops/LICENSE-j4flmao) for the two license
texts. A few source skills had frontmatter `name:` values that didn't match
their directory (inconsistent even within the source repos) — normalized to
match, per [`skills.schema.json`](skills.schema.json). Anmol Nagpal's
`specs/` reference folder (no `SKILL.md`, cost/security reference docs) is
also carried along, not installed as a skill itself.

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

This repo is packaged as an installable plugin, so it can be installed
without cloning it into a fixed local path. Remote:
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

MIT for this repo's own content — see [`LICENSE`](LICENSE). Four folders
carry their own third-party license instead, unchanged from their source:

| Folder | License | Details |
|---|---|---|
| `skills/android/` | Apache-2.0 | [`LICENSE`](skills/android/LICENSE) / [`NOTICE.md`](skills/android/NOTICE.md) |
| `skills/ios/` | PolyForm Perimeter 1.0.0 (not permissive) | [`LICENSE`](skills/ios/LICENSE) / [`NOTICE.md`](skills/ios/NOTICE.md) — read this one before redistributing the repo further |
| `skills/react-native/` | MIT | [`LICENSE`](skills/react-native/LICENSE) / [`NOTICE.md`](skills/react-native/NOTICE.md) |
| `skills/devops/` | MIT (two sources) | [`LICENSE-anmolnagpal`](skills/devops/LICENSE-anmolnagpal) + [`LICENSE-j4flmao`](skills/devops/LICENSE-j4flmao) / [`NOTICE.md`](skills/devops/NOTICE.md) |
