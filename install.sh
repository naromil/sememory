#!/usr/bin/env bash
# Install sememory: the memory skeleton, the /dream skill, and the memory rules
# (AGENTS.md) appended to your agent's global instructions file.
# Never overwrites existing files.
#
# Usage: ./install.sh --memory DIR [--instructions FILE] [--skills DIR]
#   --memory        where the memory folder goes (required; e.g. ~/Documents/memory)
#   --instructions  global instructions file to append the rules to
#                   (default: ~/.claude/CLAUDE.md, Claude Code's)
#   --skills        skills folder for /dream (default: ~/.claude/skills)
set -euo pipefail

here="$(cd "$(dirname "$0")" && pwd)"
mem="" instr="$HOME/.claude/CLAUDE.md" skills="$HOME/.claude/skills"
while [ $# -gt 0 ]; do
  case "$1" in
    --memory) mem="$2"; shift 2 ;;
    --instructions) instr="$2"; shift 2 ;;
    --skills) skills="$2"; shift 2 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
done
[ -n "$mem" ] || { echo "Choose where the memory folder goes: ./install.sh --memory DIR" >&2; exit 2; }
mem="${mem%/}"
case "$instr" in "~"*) instr="$HOME${instr#\~}" ;; esac
case "$mem" in "~"*) mem="$HOME${mem#\~}" ;; esac
# the path as written into the instructions (~ for paths under $HOME)
mem_ref="$mem"; case "$mem" in "$HOME"/*) mem_ref="~${mem#"$HOME"}" ;; esac

instr_ref="$instr"; case "$instr" in "$HOME"/*) instr_ref="~${instr#"$HOME"}" ;; esac

# the repo's files use ~/Documents/memory and ~/.claude/CLAUDE.md as examples
subst() { sed -e "s|~/Documents/memory|$mem_ref|g" -e "s|~/.claude/CLAUDE.md|$instr_ref|g" "$1"; }

copy_new() { # copy src tree into dest, keeping any file that already exists
  local src="$1" dest="$2"
  (cd "$src" && find . -type f) | while read -r f; do
    f="${f#./}"
    if [ -e "$dest/$f" ]; then
      echo "keep   $dest/$f"
    else
      mkdir -p "$(dirname "$dest/$f")"
      subst "$src/$f" > "$dest/$f"
      echo "add    $dest/$f"
    fi
  done
}

copy_new "$here/memory" "$mem"
copy_new "$here/skills" "$skills"

mkdir -p "$(dirname "$instr")"
if [ -f "$instr" ] && grep -q '^# Global memory' "$instr"; then
  echo "keep   $instr (already has the memory rules)"
else
  { [ -s "$instr" ] && echo; subst "$here/AGENTS.md"; } >> "$instr"
  echo "append $instr"
fi

echo
echo "Done. Next: fill in the first lines of $mem/index.md,"
echo "then work as usual and run /dream every day or two."
