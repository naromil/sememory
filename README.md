# sememory

A memory system for Claude Code that is nothing but a folder of markdown files, a few pages of instructions, and two skills. No database, no embeddings, no server. The agent keeps its memory the way it keeps a codebase: with `ls`, `grep`, read and write.

It replaces Claude Code's built-in auto-memory with something that learns *how you work*, not just facts, and gives every agent you run a shared inbox and outbox.

## What's special about it

**Plain tools, good instructions.** It grew out of experiments with hand-built retrieval (clustering, summary trees, custom tool sets). The finding was the Bitter Lesson: models already search and edit files well, so the leverage is in the instructions, not the machinery. Memory is a directory the agent organizes itself, with nested folders and an `index.md` at every level.

**Two stages, like waking and sleep.**
- *In session*, the agent jots down quickly and without being asked: corrections, preferences, project constraints, machine quirks, in your own words and dated. It does not reorganize.
- *`/dream`* reads the transcripts of recent sessions, checks the notes against what was really said, files the inbox, and does what no single session can: finds patterns that recur across sessions and weeks and writes them up as inferences.

**Levels of detail.** Specifics live in subject files, summaries on top of each file and in each directory's index, the broadest picture in a short root index that loads into every session. An agent starts wide and drills down.

**Inferences sit above their evidence.** Every generalization is marked **inferred** and cites its dated occurrences ("3×: Jan 7 app-a, Jan 13 app-b …"). The original observations stay below it, never deleted, only marked superseded. So a wrong inference can always be traced and corrected, and new evidence strengthens, narrows or retracts it.

**It learns who you are, not only what you said.** The agent records what is particular to you: how you phrase requests, what you push back on, what you pick when offered options. If you keep a notes vault or essays, `/dream` distills your values and way of reasoning into `character.md`, so agents making judgment calls for you lean the way you would.

**An inbox and outbox for every agent.** `autopilot/` is a hub shared by all your agents, interactive or background:
- `todo.md`: you queue tasks in a bare line; agents give them IDs, claim them, and mark them done.
- `review.md`: agents leave numbered results and questions with a recommendation. You answer when you have time, in chat to any agent: "#12 yes, #13 no".
- `decisions.md`: every answer is recorded, and answers become patterns, so the same kind of question is not asked twice. Agents only ask when they'd put your chance of accepting their recommendation below 80%; high-stakes actions (merges, deletions, anything leaving the machine) are always asked.
- `read.html`: when you're the bottleneck, an agent builds a one-page visual reading list of everything waiting on you, with answer buttons and a "Copy answers" line to paste back.

**Parallel autopilot runs.** `/autopilot` works the queue unattended: answered review items first, then your todos, then unfinished work, then (optionally) a dream, design audits against your recorded standards, consistency features, bug hunts on new features, and bold direction proposals written as plans for you to approve. Several runs can work at once; they coordinate by claims in `state.md`, not a lock, and group related tasks into one run.

## What's in the repo

```
CLAUDE.md                      memory rules, appended to ~/.claude/CLAUDE.md
skills/dream/SKILL.md          /dream: consolidate recent sessions into memory
skills/autopilot/SKILL.md      /autopilot: one unattended run over the queue
memory/                        skeleton copied to ~/Documents/memory
  index.md, inbox.md, about.md, character.md, working-style.md
  projects/, system/
  autopilot/PROMPT.md          the autopilot's instructions
  autopilot/index.md           hub file formats and shared-file rules
  autopilot/todo.md review.md state.md decisions.md log.md
  autopilot/reading-template.html
install.sh                     installs all of the above without overwriting anything
```

## Install

```bash
git clone https://github.com/naromil/sememory.git
cd sememory && ./install.sh
```

Then write two lines about yourself at the top of `~/Documents/memory/index.md` and work as usual. Run `/dream` every day or two, and `/autopilot` when you want the queue worked. `/dream` needs `jq`.

The memory lives at `~/Documents/memory`. To put it elsewhere, change that path in `CLAUDE.md`, both skills and `memory/autopilot/PROMPT.md` before installing (or use the setup prompt below and tell your agent where).

## Or let your agent set it up

Paste this into Claude Code (or any coding agent that reads a global instructions file):

```text
Set up the sememory memory system for me from https://github.com/naromil/sememory.

1. Clone it to a temporary folder and read README.md, CLAUDE.md, both skills and
   memory/autopilot/PROMPT.md before changing anything on my machine.
2. Check what I already have: ~/.claude/CLAUDE.md, ~/.claude/skills/, any existing
   memory folder or notes, and Claude Code's built-in auto-memory. Tell me what
   would be added and what conflicts, and ask before replacing anything.
3. Ask me where the memory folder should live (default ~/Documents/memory). If not
   the default, change the path in CLAUDE.md, the skills and PROMPT.md.
4. Run install.sh (it never overwrites files), or do the same by hand if I use a
   different agent: copy memory/ to the memory folder, the skills to my skills
   folder, and append CLAUDE.md to my global instructions file.
5. Interview me briefly and fill in the first notes: two lines about me at the top
   of index.md; about.md; working-style.md with my rules for commits, branches,
   pushes and what you may do without asking (in my own words, dated); one file
   under projects/ per active project; anything non-obvious about my machine
   under system/. If I keep a notes vault or essays, name its path in index.md so
   /dream can learn from it.
6. Adapt autopilot/PROMPT.md to me: remove the sections marked (optional) that
   don't apply (power and GPU, terminal-manager housekeeping, notes tidy) and fill
   in the ones that do, with my repos and their check commands.
7. Show me what you wrote, then explain in a few lines how to use it: notes are
   saved as we work, /dream consolidates them, todo.md and review.md are my
   inbox and outbox, and /autopilot works the queue.
```

## How it feels in use

- You correct an agent once ("small fixes go straight to main"); it's written down with your words and the date, and every later agent follows it.
- After a few sessions, `/dream` notices you keep asking for the same thing in different projects and writes it up as an inferred habit, with the evidence.
- Before bed you drop three lines in `todo.md` and start two `/autopilot` runs. In the morning `review.md` has what they did, what they checked, and two questions with recommendations. You answer "#14 yes, #15 2" in any chat, and the answer becomes a pattern.

## Privacy

Your memory folder holds personal notes. This repo ships only the instructions and an empty skeleton; keep your own memory folder out of public repos. The rules tell agents never to store passwords, keys or financial details.
