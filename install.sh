#!/usr/bin/env bash
# Install sememory: the memory skeleton, the /dream and /autopilot skills,
# and the memory rules in ~/.claude/CLAUDE.md. Never overwrites existing files.
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
mem="$HOME/Documents/memory"
skills="$HOME/.claude/skills"
claude_md="$HOME/.claude/CLAUDE.md"

copy_new() { # copy src tree into dest, keeping any file that already exists
  local src="$1" dest="$2"
  (cd "$src" && find . -type f) | while read -r f; do
    if [ -e "$dest/$f" ]; then
      echo "keep   $dest/${f#./}"
    else
      mkdir -p "$(dirname "$dest/$f")"
      cp "$src/$f" "$dest/$f"
      echo "add    $dest/${f#./}"
    fi
  done
}

copy_new "$here/memory" "$mem"
copy_new "$here/skills" "$skills"

mkdir -p "$(dirname "$claude_md")"
if [ -f "$claude_md" ] && grep -q '^# Global memory' "$claude_md"; then
  echo "keep   $claude_md (already has the memory rules)"
else
  { [ -s "$claude_md" ] && echo; cat "$here/CLAUDE.md"; } >> "$claude_md"
  echo "append $claude_md"
fi

echo
echo "Done. Next: fill in the first lines of $mem/index.md,"
echo "then work as usual; run /dream every day or two and /autopilot when you want a queue worked."
