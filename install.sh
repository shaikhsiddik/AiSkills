#!/usr/bin/env bash
# Symlinks skills/* into every AI coding tool found on this machine, so the
# same skill definitions work in Claude Code, Codex CLI, Cursor, etc.
set -euo pipefail

SRC="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/skills"

# tool config dir -> its skills root (only installed if the config dir exists)
# plain array, not associative: macOS ships bash 3.2 (no declare -A)
TOOL_ROOTS=(
  ".claude:$HOME/.claude/skills"
  ".codex:$HOME/.codex/skills"
  ".cursor:$HOME/.cursor/skills"
  ".config/opencode:$HOME/.config/opencode/skills"
  ".factory:$HOME/.factory/skills"
  ".slate:$HOME/.slate/skills"
  ".kiro:$HOME/.kiro/skills"
  ".hermes:$HOME/.hermes/skills"
)

installed_any=false
for entry in "${TOOL_ROOTS[@]}"; do
  marker="${entry%%:*}"
  target_root="${entry#*:}"
  [ -d "$HOME/$marker" ] || continue
  mkdir -p "$target_root"
  while IFS= read -r skill_md; do
    skill_dir="$(dirname "$skill_md")"
    name="$(basename "$skill_dir")"
    ln -sfn "$skill_dir" "$target_root/$name"
  done < <(find "$SRC" -name SKILL.md)
  echo "installed -> $target_root"
  installed_any=true
done

if [ "$installed_any" = false ]; then
  echo "No known AI tool config dirs found under \$HOME."
  exit 1
fi

echo "Re-run this script any time you install a new tool or add a skill."
