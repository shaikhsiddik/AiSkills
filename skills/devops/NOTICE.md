# Source

Skills in this folder are copied from two third-party skill sets, both
licensed MIT — see [`LICENSE-anmolnagpal`](LICENSE-anmolnagpal) and
[`LICENSE-j4flmao`](LICENSE-j4flmao) in this folder for the full texts and
copyright notices.

## From Anmol Nagpal's devops-skills (12 skills)

`adr` · `appsec` · `ci` · `deploy` · `docker` · `finops` · `k8s` · `owasp` ·
`tf` · `wrapper-tf` · `devops-github` (originally `github`) ·
`devops-github-actions` (originally `github-actions`)

The last two were renamed and had their frontmatter `name:` updated to match,
to avoid colliding with the unrelated `github`/`github-actions` skills
already in `skills/react-native/` (from a different upstream, React Native
CI/PR patterns specifically). No other content changes.

Also carries `specs/` — a reference-only folder (no `SKILL.md`, not an
installable skill) with cost/security reference docs for AWS/Azure/GCP/K8s
that the copied skills draw on.

Excluded from this repo: that source's `skill-creator` skill (a generic
meta-skill for authoring skills, not DevOps-specific — out of scope for this
category).

## From j4flmao's agent-skills, skills/devops/ (57 skills)

Every skill in that source's `skills/devops/` folder, except:

- `cicd`, `references` — empty placeholder entries in the source, not real skills
- `docker`, `kubernetes`, `terraform`, `finops`, `github-actions` — dropped as
  direct topic/name duplicates of the Anmol Nagpal skills above

Several of this source's skills had a `name:` frontmatter field that didn't
match their directory (some prefixed `devops-`, one used title case, one
contained a slash) — normalized to match the directory name, per this repo's
schema (`skills.schema.json`). No other content changes.
