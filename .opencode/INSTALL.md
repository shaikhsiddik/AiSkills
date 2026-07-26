# Installing AiSkills for OpenCode

## Prerequisites

- [OpenCode](https://opencode.ai) installed
- This repo pushed to a git remote (OpenCode's plugin manager installs over
  git, not from a local path)

## Installation

Add `aiskills` to the `plugin` array in your `opencode.json`, either globally
or per-project:

```json
{
  "plugin": ["aiskills@git+https://github.com/shaikhsiddik/AiSkills.git"]
}
```

Restart OpenCode — the plugin registers this repo's `skills/` directory with
OpenCode's skill discovery.

## Verify

Use OpenCode's native `skill` tool to list discovered skills and confirm
these show up alongside any others you have installed.

## Updating

OpenCode resolves git-backed plugins and may cache the resolved commit. If a
restart doesn't pick up new changes, clear OpenCode's package cache or
reinstall the plugin. To pin a release tag instead of a branch:

```json
{
  "plugin": ["aiskills@git+https://github.com/shaikhsiddik/AiSkills.git#<tag>"]
}
```
