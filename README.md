# sememory

A memory system for coding agents that is nothing but a folder of markdown files, a page of instructions, and one skill. No database, no embeddings, no server. The agent keeps its memory the way it keeps a codebase: with `ls`, `grep`, read and write.

It was built for Claude Code, where it replaces the built-in auto-memory, but the rules are a plain `AGENTS.md` that any agent with a global instructions file can follow. It learns *how you work*, not just facts.

## See it work

**[Watch a recorded week](https://naromil.github.io/sememory/demo/)**: four short sessions, then `/dream`. The same page is in [`demo/`](demo), with nothing to install. The user in it is made up, the replies and the notes are the agent's own.

![The last step: /dream has written two inferred habits, and a line ties the first to the four dated quotes it rests on](demo/screenshot.png)

## What's special about it

**Plain tools, good instructions.** It grew out of experiments with hand-built retrieval (clustering, summary trees, custom tool sets). The finding was the Bitter Lesson: models already search and edit files well, so the leverage is in the instructions, not the machinery. Memory is a directory the agent organizes itself, with nested folders and an `index.md` at every level.

**Two stages, like waking and sleep.**
- *In session*, the agent jots down quickly and without being asked: corrections, preferences, project constraints, machine quirks, in your own words and dated. It does not reorganize.
- *`/dream`* reads the transcripts of recent sessions, checks the notes against what was really said, files the inbox, and does what no single session can: finds patterns that recur across sessions and weeks and writes them up as inferences.

`/dream` was inspired by Anthropic's essay [The components of agent memory](https://www.anthropic.com/research/components-of-agent-memory), but it doesn't strictly follow it.

**Levels of detail.** Specifics live in subject files, summaries on top of each file and in each directory's index, the broadest picture in a short root index that loads into every session. An agent starts wide and drills down.

**Inferences sit above their evidence.** Every generalization is marked **inferred** and cites its dated occurrences ("3×: Jan 7 app-a, Jan 13 app-b …"). The original observations stay below it, never deleted, only marked superseded. So a wrong inference can always be traced and corrected, and new evidence strengthens, narrows or retracts it.

**It learns who you are, not only what you said.** The agent records what is particular to you: how you phrase requests, what you push back on, what you pick when offered options. If you keep a notes vault or essays, `/dream` distills your values and way of reasoning into `character.md`, so agents making judgment calls for you lean the way you would.

**Taste, guessed boldly.** The colours, shapes, sounds and wording you like go in `aesthetics.md`. One remark is enough for a broad rule: a wrong guess costs you one correction, the generic AI look costs you every time.

**It trims what it reads up front.** Instructions loaded into every session cost tokens every time. `/dream` counts which skills and notes are really used and moves the rest out of the way, but never a safety rule.

**High stakes stay in your words.** Agents may infer low-stakes habits on their own, but rules like where they may commit, push or delete need your own words, quoted and dated.

## What's in the repo

```
AGENTS.md               the memory rules, appended to your agent's global instructions
skills/dream/SKILL.md   /dream: consolidate recent sessions into memory
demo/                   a recorded week, open index.html in a browser
memory/                 empty skeleton for the memory folder
  index.md  inbox.md  about.md  character.md  aesthetics.md  working-style.md
  projects/index.md  system/index.md
install.sh              installs all of the above without overwriting anything
LICENSE                 MIT
```

**About the path `~/Documents/memory`:** it is only an example. The files in this repo use it as a placeholder; put your memory folder wherever you like, and the installer (or your agent) writes your path into the rules and the skill.

## Install

```bash
git clone https://github.com/naromil/sememory.git
cd sememory
./install.sh --memory ~/path/of/your/choice
```

Options: `--instructions FILE` for your agent's global instructions file (default `~/.claude/CLAUDE.md`), `--skills DIR` for its skills folder (default `~/.claude/skills`). Then write two lines about yourself at the top of the memory folder's `index.md`, work as usual, and run `/dream` every day or two. `/dream` reads Claude Code transcripts from `~/.claude/projects` and needs `jq`; with another agent, point it at that agent's session logs.

## Or let your agent set it up

Paste this into Claude Code (or any coding agent with a global instructions file):

```text
Set up the sememory memory system for me from https://github.com/naromil/sememory.

1. Clone it to a temporary folder and read README.md, AGENTS.md and
   skills/dream/SKILL.md before changing anything on my machine.
2. Ask me where the memory folder should live, unless I already told you in this
   message. Don't pick a location yourself: ~/Documents/memory in the repo is
   only an example.
3. Check what I already have: my global instructions file (for Claude Code,
   ~/.claude/CLAUDE.md), my skills folder, any existing memory folder or notes,
   and any built-in memory feature. Tell me what would be added and what
   conflicts, and ask before replacing anything.
4. Run install.sh --memory <my folder> (it never overwrites files and writes my
   path into the rules and the skill). If I use a different agent, pass
   --instructions and --skills for it, or do the same by hand.
5. Interview me briefly and fill in the first notes: two lines about me at the
   top of index.md; about.md; working-style.md with my rules for commits,
   branches, pushes and what you may do without asking (in my own words, dated);
   one file under projects/ per active project; anything non-obvious about my
   machine under system/. If I keep a notes vault or essays, name its path in
   index.md so /dream can learn from it.
6. Show me what you wrote, then explain in a few lines how to use it: notes are
   saved as we work, and /dream consolidates them every day or two.
```

## How it feels in use

- You correct an agent once ("small fixes go straight to main"); it's written down with your words and the date, and every later agent follows it.
- After a few sessions, `/dream` notices you keep asking for the same thing in different projects and writes it up as an inferred habit, with the evidence.
- A month in, a new agent in a new repo already knows your commit rules, your machine's quirks and how you like answers phrased.

## Privacy

Your memory folder holds personal notes. This repo ships only the instructions and an empty skeleton; keep your own memory folder out of public repos. The rules tell agents never to store passwords, keys or financial details.

## License

MIT © naromil
