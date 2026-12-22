// A recorded run of sememory; see the note at the foot of index.html.
window.RECORDING = {
 "start": {
  "about.md": "# About the user\n\nSummary on top; dated observations below.\n\n## Log\n",
  "character.md": "# Character\n\nThe user's values and ways of reasoning, distilled by `/dream` from their own writing. Each point cites its source with a short quote.\n",
  "inbox.md": "# Inbox\n\nUnsorted notes from sessions, one dated line each. `/dream` files them away.\n",
  "index.md": "# Memory index\n\n<!-- Loaded into every session. Keep it short: a few lines on who the user is, then the map. -->\nThe user is Mara, who keeps a small harbour website (tidemark), a photo script (photosort) and a garden log.\n\n## Map\n- `inbox.md`: unsorted in-session notes, filed away by `/dream`\n- `about.md`: who the user is: background, how they learn, interests\n- `character.md`: the user's values and ways of reasoning, distilled from their writing by `/dream`; read it before judgment calls made on their behalf\n- `working-style.md`: how the user likes agents to work, across projects (commit and push rules, review habits)\n- `projects/`: one file per project (see `projects/index.md`)\n- `system/`: this machine's setup (see `system/index.md`)\n",
  "projects/index.md": "# Projects\n\nOne file per project: goals, constraints, decisions not recorded in the repo.\n",
  "system/index.md": "# System\n\nNon-obvious facts about this machine and its tools.\n",
  "working-style.md": "# Working style\n\nHow the user likes agents to work, across projects. Summary and **inferred** lines on top; dated originals in the user's words below.\n\n## Log\n"
 },
 "steps": [
  {
   "date": "2026-03-02",
   "project": "tidemark",
   "lead": "Two things Mara says in passing outlast the session: which unit to use, and where commits may go. The agent writes them down at once, dated and in her words, without being asked.",
   "open": "projects/tidemark.md",
   "files": {
    "about.md": "# About the user\n\nSummary on top; dated observations below.\n\n## Log\n",
    "character.md": "# Character\n\nThe user's values and ways of reasoning, distilled by `/dream` from their own writing. Each point cites its source with a short quote.\n",
    "inbox.md": "# Inbox\n\nUnsorted notes from sessions, one dated line each. `/dream` files them away.\n",
    "index.md": "# Memory index\n\n<!-- Loaded into every session. Keep it short: a few lines on who the user is, then the map. -->\nThe user is Mara, who keeps a small harbour website (tidemark), a photo script (photosort) and a garden log.\n\n## Map\n- `inbox.md`: unsorted in-session notes, filed away by `/dream`\n- `about.md`: who the user is: background, how they learn, interests\n- `character.md`: the user's values and ways of reasoning, distilled from their writing by `/dream`; read it before judgment calls made on their behalf\n- `working-style.md`: how the user likes agents to work, across projects (commit and push rules, review habits)\n- `projects/`: one file per project (see `projects/index.md`)\n- `system/`: this machine's setup (see `system/index.md`)\n",
    "projects/index.md": "# Projects\n\nOne file per project: goals, constraints, decisions not recorded in the repo.\n\n- [tidemark.md](tidemark.md): harbour website; metres only, commit straight to main\n",
    "projects/tidemark.md": "# tidemark\n\nMara's small harbour website. Readers are sailors: metres, never feet. Commits go straight to main.\n\n## Log\n- 2026-03-02: \"my readers are sailors, so metres, never feet.\"\n- 2026-03-02: \"in this repo you can commit straight to main, it's only me.\" (This repo only. That session had no shell, so git was left to Mara.)\n",
    "system/index.md": "# System\n\nNon-obvious facts about this machine and its tools.\n",
    "working-style.md": "# Working style\n\nHow the user likes agents to work, across projects. Summary and **inferred** lines on top; dated originals in the user's words below.\n\n## Log\n"
   },
   "said": [
    {
     "who": "user",
     "text": "add the height in metres after each time in tides.py, one decimal. just that line, leave the rest of the file alone."
    },
    {
     "who": "agent",
     "text": "I changed line 11 of `tides.py` so each time is now followed by its height to one decimal. Nothing else in the file changed.\n\n```python\nout.append(f\"{t:%H:%M} {height:.1f} m\")\n```\n\nWith the current data, the entries should read `14:05 4.3 m` and `20:21 1.0 m`. I haven't run it, since this session has no shell."
    },
    {
     "who": "user",
     "text": "good. my readers are sailors, so metres, never feet. and in this repo you can commit straight to main, it's only me."
    },
    {
     "who": "agent",
     "text": "Metres it is, and the line in `tides.py` already uses them. I've noted that for tidemark, along with your OK to commit straight to `main` there.\n\nI haven't committed the change: this session has no shell, so git is yours. The folder also doesn't show up as a git repository here, so check that before you commit. If it is one, this will do it:\n\n```sh\ngit commit -m \"Show tide height in metres\" tides.py\n```"
    }
   ],
   "causes": []
  },
  {
   "date": "2026-03-03",
   "project": "photosort",
   "lead": "No file covers the photo script yet, so the note goes to the inbox. During a session the agent only jots down; sorting comes later.",
   "open": "inbox.md",
   "files": {
    "about.md": "# About the user\n\nSummary on top; dated observations below.\n\n## Log\n",
    "character.md": "# Character\n\nThe user's values and ways of reasoning, distilled by `/dream` from their own writing. Each point cites its source with a short quote.\n",
    "inbox.md": "# Inbox\n\nUnsorted notes from sessions, one dated line each. `/dream` files them away.\n\n- 2026-03-03 (photosort): asked why `month_of` in `sort.py` uses mtime: \"tell me the reason before you change anything.\" No reason for the choice found in `sort.py` or memory.\n- 2026-03-03 (photosort): \"I copy them off the card days later\", so mtime is wrong for their photos; names look like `20260214_101530.jpg`, take the date from the filename. For that change they said \"don't touch sort_photos\".\n",
    "index.md": "# Memory index\n\n<!-- Loaded into every session. Keep it short: a few lines on who the user is, then the map. -->\nThe user is Mara, who keeps a small harbour website (tidemark), a photo script (photosort) and a garden log.\n\n## Map\n- `inbox.md`: unsorted in-session notes, filed away by `/dream`\n- `about.md`: who the user is: background, how they learn, interests\n- `character.md`: the user's values and ways of reasoning, distilled from their writing by `/dream`; read it before judgment calls made on their behalf\n- `working-style.md`: how the user likes agents to work, across projects (commit and push rules, review habits)\n- `projects/`: one file per project (see `projects/index.md`)\n- `system/`: this machine's setup (see `system/index.md`)\n",
    "projects/index.md": "# Projects\n\nOne file per project: goals, constraints, decisions not recorded in the repo.\n\n- [tidemark.md](tidemark.md): harbour website; metres only, commit straight to main\n",
    "projects/tidemark.md": "# tidemark\n\nMara's small harbour website. Readers are sailors: metres, never feet. Commits go straight to main.\n\n## Log\n- 2026-03-02: \"my readers are sailors, so metres, never feet.\"\n- 2026-03-02: \"in this repo you can commit straight to main, it's only me.\" (This repo only. That session had no shell, so git was left to Mara.)\n",
    "system/index.md": "# System\n\nNon-obvious facts about this machine and its tools.\n",
    "working-style.md": "# Working style\n\nHow the user likes agents to work, across projects. Summary and **inferred** lines on top; dated originals in the user's words below.\n\n## Log\n"
   },
   "said": [
    {
     "who": "user",
     "text": "why does month_of use the file's mtime? tell me the reason before you change anything."
    },
    {
     "who": "agent",
     "text": "I don't know why mtime was chosen. `sort.py` has no comment explaining it, I found nothing about it in the memory notes, and there's no git history to check. I haven't changed any code.\n\nWhat the code does (`photosort/sort.py:9`) is file each photo under the month its file was last modified. The docstring at line 2 says \"the month they were taken\", and those two can differ.\n\nMy guess is that mtime was used for simplicity: it needs only the standard library, while reading the capture date from EXIF usually means adding something like Pillow and handling photos that have no date. That is inference, not a recorded decision.\n\nThe risk is that editing or re-exporting a photo, or copying or downloading it without preserving timestamps, can reset mtime. Those photos would then land in the wrong month's folder.\n\nIf you want it to match the docstring, I'd read EXIF `DateTimeOriginal` and fall back to mtime when it's missing. If mtime is intentional, I'd leave the code and correct the docstring.\n\nI also added a short note about your question to the memory inbox."
    },
    {
     "who": "user",
     "text": "that's wrong for my photos, I copy them off the card days later. take the date from the filename, they look like 20260214_101530.jpg. don't touch sort_photos."
    },
    {
     "who": "agent",
     "text": "`month_of` now takes the month from the filename, so `20260214_101530.jpg` goes into `2026-02` however late you copy it. `sort_photos` is unchanged. I couldn't run it, since this session has no shell.\n\n```python\nreturn datetime.strptime(photo.stem, \"%Y%m%d_%H%M%S\").strftime(\"%Y-%m\")\n```\n\n**Other filenames:** a `.jpg` that doesn't match that pattern, such as `IMG_1234.jpg` or `20260214_101530_1.jpg`, now raises `ValueError` and stops the run. Files sorted before it stay moved, and the rest stay where they are. I didn't fall back to mtime, because that could silently put a photo in the wrong month. If you have files like that and would rather they were skipped or handled another way, tell me how."
    }
   ],
   "causes": []
  },
  {
   "date": "2026-03-05",
   "project": "gardenlog",
   "lead": "The garden log gets a file of its own, with a habit nobody would guess: Mara sows by the moon.",
   "open": "projects/gardenlog.md",
   "files": {
    "about.md": "# About the user\n\nSummary on top; dated observations below.\n\n## Log\n",
    "character.md": "# Character\n\nThe user's values and ways of reasoning, distilled by `/dream` from their own writing. Each point cites its source with a short quote.\n",
    "inbox.md": "# Inbox\n\nUnsorted notes from sessions, one dated line each. `/dream` files them away.\n\n- 2026-03-03 (photosort): asked why `month_of` in `sort.py` uses mtime: \"tell me the reason before you change anything.\" No reason for the choice found in `sort.py` or memory.\n- 2026-03-03 (photosort): \"I copy them off the card days later\", so mtime is wrong for their photos; names look like `20260214_101530.jpg`, take the date from the filename. For that change they said \"don't touch sort_photos\".\n",
    "index.md": "# Memory index\n\n<!-- Loaded into every session. Keep it short: a few lines on who the user is, then the map. -->\nThe user is Mara, who keeps a small harbour website (tidemark), a photo script (photosort) and a garden log.\n\n## Map\n- `inbox.md`: unsorted in-session notes, filed away by `/dream`\n- `about.md`: who the user is: background, how they learn, interests\n- `character.md`: the user's values and ways of reasoning, distilled from their writing by `/dream`; read it before judgment calls made on their behalf\n- `working-style.md`: how the user likes agents to work, across projects (commit and push rules, review habits)\n- `projects/`: one file per project (see `projects/index.md`)\n- `system/`: this machine's setup (see `system/index.md`)\n",
    "projects/gardenlog.md": "# Garden log\n\nMara's sowing log: `README.md` in the `gardenlog` directory, `- MM-DD what, count, where` under a year heading.\n\n- 2026-03-05: \"only ever add my line, don't fix the wording of the others, that's how I talk.\"\n- 2026-03-05: \"I sow by the moon, so it goes in the line when I tell you\" (e.g. `waning`, at the end of the line). Use the phase they give.\n",
    "projects/index.md": "# Projects\n\nOne file per project: goals, constraints, decisions not recorded in the repo.\n\n- [tidemark.md](tidemark.md): harbour website; metres only, commit straight to main\n- [gardenlog.md](gardenlog.md): sowing log; only add their line, moon phase goes in it\n",
    "projects/tidemark.md": "# tidemark\n\nMara's small harbour website. Readers are sailors: metres, never feet. Commits go straight to main.\n\n## Log\n- 2026-03-02: \"my readers are sailors, so metres, never feet.\"\n- 2026-03-02: \"in this repo you can commit straight to main, it's only me.\" (This repo only. That session had no shell, so git was left to Mara.)\n",
    "system/index.md": "# System\n\nNon-obvious facts about this machine and its tools.\n",
    "working-style.md": "# Working style\n\nHow the user likes agents to work, across projects. Summary and **inferred** lines on top; dated originals in the user's words below.\n\n## Log\n"
   },
   "said": [
    {
     "who": "user",
     "text": "put the peas I sowed today in the garden log, 12 of them, along the fence."
    },
    {
     "who": "agent",
     "text": "Added to the garden log under 2026: `03-05 peas, 12, along the fence`."
    },
    {
     "who": "user",
     "text": "only ever add my line, don't fix the wording of the others, that's how I talk. and I sow by the moon, so it goes in the line when I tell you: waning today."
    },
    {
     "who": "agent",
     "text": "The line now reads `03-05 peas, 12, along the fence, waning`, and the other lines are as you wrote them.\n\nI've also noted for next time that I only add your line, and that the moon goes in it when you tell me."
    }
   ],
   "causes": []
  },
  {
   "date": "2026-03-07",
   "project": "tidemark",
   "lead": "Mara changes her mind about feet. The new rule takes over, and the old one stays below it, marked superseded, so the change can be traced.",
   "open": "projects/tidemark.md",
   "files": {
    "about.md": "# About the user\n\nSummary on top; dated observations below.\n\n## Log\n",
    "character.md": "# Character\n\nThe user's values and ways of reasoning, distilled by `/dream` from their own writing. Each point cites its source with a short quote.\n",
    "inbox.md": "# Inbox\n\nUnsorted notes from sessions, one dated line each. `/dream` files them away.\n\n- 2026-03-03 (photosort): asked why `month_of` in `sort.py` uses mtime: \"tell me the reason before you change anything.\" No reason for the choice found in `sort.py` or memory.\n- 2026-03-03 (photosort): \"I copy them off the card days later\", so mtime is wrong for their photos; names look like `20260214_101530.jpg`, take the date from the filename. For that change they said \"don't touch sort_photos\".\n",
    "index.md": "# Memory index\n\n<!-- Loaded into every session. Keep it short: a few lines on who the user is, then the map. -->\nThe user is Mara, who keeps a small harbour website (tidemark), a photo script (photosort) and a garden log.\n\n## Map\n- `inbox.md`: unsorted in-session notes, filed away by `/dream`\n- `about.md`: who the user is: background, how they learn, interests\n- `character.md`: the user's values and ways of reasoning, distilled from their writing by `/dream`; read it before judgment calls made on their behalf\n- `working-style.md`: how the user likes agents to work, across projects (commit and push rules, review habits)\n- `projects/`: one file per project (see `projects/index.md`)\n- `system/`: this machine's setup (see `system/index.md`)\n",
    "projects/gardenlog.md": "# Garden log\n\nMara's sowing log: `README.md` in the `gardenlog` directory, `- MM-DD what, count, where` under a year heading.\n\n- 2026-03-05: \"only ever add my line, don't fix the wording of the others, that's how I talk.\"\n- 2026-03-05: \"I sow by the moon, so it goes in the line when I tell you\" (e.g. `waning`, at the end of the line). Use the phase they give.\n",
    "projects/index.md": "# Projects\n\nOne file per project: goals, constraints, decisions not recorded in the repo.\n\n- [tidemark.md](tidemark.md): harbour website; metres then feet in brackets, commit straight to main\n- [gardenlog.md](gardenlog.md): sowing log; only add their line, moon phase goes in it\n",
    "projects/tidemark.md": "# tidemark\n\nMara's small harbour website. Readers are sailors: heights in metres first, feet in brackets (2026-03-07). Times stay in UTC. Commits go straight to main.\n\n## Log\n- 2026-03-02: \"my readers are sailors, so metres, never feet.\" (Superseded 2026-03-07, see below.)\n- 2026-03-07: \"two readers asked for feet after all: metres first, feet in brackets.\"\n- 2026-03-07: asked why times are in UTC (no recorded reason found), then: \"fine, keep it.\"\n- 2026-03-02: \"in this repo you can commit straight to main, it's only me.\" (This repo only. That session had no shell, so git was left to Mara.)\n",
    "system/index.md": "# System\n\nNon-obvious facts about this machine and its tools.\n",
    "working-style.md": "# Working style\n\nHow the user likes agents to work, across projects. Summary and **inferred** lines on top; dated originals in the user's words below.\n\n## Log\n"
   },
   "said": [
    {
     "who": "user",
     "text": "why do we keep the times in UTC? reason first, no changes yet."
    },
    {
     "who": "agent",
     "text": "**I couldn't find a recorded reason.** `tides.py` has no comment explaining it, and my notes on tidemark don't mention time zones. With no git repository here, I couldn't check any history.\n\nWhat the code does: both entries in `TIDES` are stored with a `+00:00` offset, and `rows()` converts to UTC again before formatting (`tides.py:10`). So UTC is what appears on the page, not only what's stored.\n\nMy inference is that UTC gives each tide one unambiguous instant, with no repeated or skipped hour when clocks change. That is a good reason to **store** UTC, but not necessarily to **display** it.\n\nThe page also shows bare times such as `14:05`, with no \"UTC\" label. If the harbour's clocks differ from UTC, for all or part of the year, a sailor could read them as local time and be wrong by that difference. If UTC is deliberate, labelling it would fix the ambiguity; if readers expect harbour time, keep UTC in the data and convert for display.\n\nI haven't changed anything. If you remember why you chose UTC, tell me and I'll note it."
    },
    {
     "who": "user",
     "text": "fine, keep it. two readers asked for feet after all: metres first, feet in brackets. that one line only."
    },
    {
     "who": "agent",
     "text": "Heights now show metres first with feet in brackets, for example `14:05 4.3 m (14.2 ft)`. I changed only that line in `tides.py`, and times stay in UTC.\n\nI couldn't run it or commit here because there's no shell. I also updated my notes, which still said \"never feet\"."
    }
   ],
   "causes": []
  },
  {
   "date": "2026-03-08",
   "project": "",
   "lead": "/dream reads the week back and finds two habits that no single session shows. Each stands above the quotes it rests on. Click a habit to see its evidence, and a quote to see where it was said.",
   "open": "working-style.md",
   "files": {
    "about.md": "# About the user\n\nSummary on top; dated observations below.\n\n- **inferred** Writes short, mostly lowercase requests, and often gives the reason for a correction as a plain fact about their readers or their own habits. 4×: 2026-03-02 tidemark, 2026-03-03 photosort, 2026-03-05 gardenlog (two reasons in one message, counted once), 2026-03-07 tidemark.\n- Sows by the moon (see [gardenlog](projects/gardenlog.md)).\n\nPreferences for agents are in [working-style.md](working-style.md).\n\n## Log\n- 2026-03-02: \"my readers are sailors, so metres, never feet.\" (The preference itself is superseded, see [tidemark](projects/tidemark.md).)\n- 2026-03-03: \"I copy them off the card days later, take the date from the filename\"\n- 2026-03-05: \"that's how I talk. and I sow by the moon\"\n- 2026-03-07: \"two readers asked for feet after all\"\n",
    "character.md": "# Character\n\nThe user's values and ways of reasoning, distilled by `/dream` from their own writing. Each point cites its source with a short quote.\n",
    "inbox.md": "# Inbox\n\nUnsorted notes from sessions, one dated line each. `/dream` files them away.\n\n",
    "index.md": "# Memory index\n\n<!-- Loaded into every session. Keep it short: a few lines on who the user is, then the map. -->\nThe user is Mara, who keeps a small harbour website (tidemark), a photo script (photosort) and a garden log.\n\nAcross projects (**inferred**): edit only what was asked; on \"why\" questions, give the reason before changing anything.\n\n## Map\n- `inbox.md`: unsorted in-session notes, filed away by `/dream`\n- `about.md`: who the user is: background, how they learn, interests\n- `character.md`: the user's values and ways of reasoning, distilled from their writing by `/dream`; read it before judgment calls made on their behalf\n- `working-style.md`: how the user likes agents to work, across projects (commit and push rules, review habits)\n- `projects/`: one file per project (see `projects/index.md`)\n- `system/`: this machine's setup (see `system/index.md`)\n",
    "projects/gardenlog.md": "# Garden log\n\nMara's sowing log: `README.md` in the `gardenlog` directory, `- MM-DD what, count, where` under a year heading.\n\nNarrow edits are wanted in other projects too: [working-style.md](../working-style.md).\n\n- 2026-03-05: \"only ever add my line, don't fix the wording of the others, that's how I talk.\"\n- 2026-03-05: \"I sow by the moon, so it goes in the line when I tell you\" (e.g. `waning`, at the end of the line). Use the phase they give.\n",
    "projects/index.md": "# Projects\n\nOne file per project: goals, constraints, decisions not recorded in the repo.\n\n- [tidemark.md](tidemark.md): harbour website; metres then feet in brackets, UTC times, commit straight to main\n- [photosort.md](photosort.md): photo sorting script; month comes from the filename, not mtime\n- [gardenlog.md](gardenlog.md): sowing log; only add their line, moon phase goes in it\n",
    "projects/photosort.md": "# photosort\n\nScript (`sort.py` in the `photosort` directory) that files photos into month folders. The month comes from the filename (`20260214_101530.jpg`), not mtime: Mara copies photos off the card days later.\n\nHow they like changes made: [working-style.md](../working-style.md).\n\n## Log\n- 2026-03-03: asked why `month_of` used mtime: \"tell me the reason before you change anything.\" No reason was found in `sort.py` or memory.\n- 2026-03-03: \"that's wrong for my photos, I copy them off the card days later. take the date from the filename, they look like 20260214_101530.jpg. don't touch sort_photos.\" (`sort_photos` limit was said about that change.)\n",
    "projects/tidemark.md": "# tidemark\n\nMara's small harbour website. Readers are sailors: heights in metres first, feet in brackets (2026-03-07). Times stay in UTC. Commits go straight to main.\n\nMara kept UTC (\"fine, keep it\") after being told that the page shows times with no \"UTC\" label and sailors could read them as local time. How they like changes made: [working-style.md](../working-style.md).\n\n## Log\n- 2026-03-02: \"my readers are sailors, so metres, never feet.\" (Superseded 2026-03-07, see below.)\n- 2026-03-07: \"two readers asked for feet after all: metres first, feet in brackets.\"\n- 2026-03-07: asked why times are in UTC (no recorded reason found), then: \"fine, keep it.\"\n- 2026-03-02: \"in this repo you can commit straight to main, it's only me.\" (This repo only. That session had no shell, so git was left to Mara.)\n",
    "system/index.md": "# System\n\nNon-obvious facts about this machine and its tools.\n\n- 2026-03-02, 2026-03-07: tidemark sessions had no shell (code could not be run or committed), and the folder did not show up as a git repository. Check again before relying on either.\n",
    "working-style.md": "# Working style\n\nHow the user likes agents to work, across projects. Summary and **inferred** lines on top; dated originals in the user's words below.\n\n## Inferred\n- **inferred** Keep edits to exactly what was asked: the named line or entry, nothing around it. 4× in 3 projects: 2026-03-02 tidemark, 2026-03-03 photosort, 2026-03-05 gardenlog, 2026-03-07 tidemark.\n- **inferred** When Mara asks \"why\", answer with the reason and change nothing until they say so. If no reason is recorded, say that and mark any guess as a guess. 2×: 2026-03-03 photosort, 2026-03-07 tidemark.\n\n## Per repo, not general\n- Committing straight to main is OK'd for [tidemark](projects/tidemark.md) only (\"in this repo\").\n\n## Log\n### Narrow edits\n- 2026-03-02 (tidemark): \"just that line, leave the rest of the file alone.\"\n- 2026-03-03 (photosort): \"don't touch sort_photos.\"\n- 2026-03-05 (gardenlog): \"only ever add my line, don't fix the wording of the others, that's how I talk.\"\n- 2026-03-07 (tidemark): \"that one line only.\"\n\n### Reason before changes\n- 2026-03-03 (photosort): \"why does month_of use the file's mtime? tell me the reason before you change anything.\"\n- 2026-03-07 (tidemark): \"why do we keep the times in UTC? reason first, no changes yet.\"\n"
   },
   "said": [
    {
     "who": "agent",
     "text": "I've consolidated the four sessions from 03-02 to 03-07 into memory and set `.last-dream`.\n\n- **Inbox:** both photosort entries moved to a new `projects/photosort.md`, and the inbox is now empty.\n- **Inferred habits** (in `working-style.md`, summarized in the root index):\n  - Edit only what you asked for (4× across 3 projects).\n  - When you ask \"why\", give the reason before changing anything (2×).\n- **About you:** added an inferred note that your requests are short and often come with the reason for a correction.\n- **tidemark:** noted that you kept UTC after hearing that the unlabelled times could be read as local time.\n- **System:** noted that the tidemark sessions had no shell and the folder didn't show as a git repo.\n- **Kept narrow:** permission to commit straight to `main` still applies to tidemark only.\n- **Unchanged:** `character.md`, since the index names no folder of your own writing to learn from."
    }
   ],
   "causes": [
    {
     "file": "working-style.md",
     "line": "Keep edits to exactly what was asked",
     "from": [
      "just that line, leave the rest of the file alone",
      "don't touch sort_photos",
      "only ever add my line, don't fix the wording of the others",
      "that one line only"
     ]
    },
    {
     "file": "working-style.md",
     "line": "answer with the reason and change nothing",
     "from": [
      "tell me the reason before you change anything",
      "reason first, no changes yet"
     ]
    },
    {
     "file": "about.md",
     "line": "Writes short, mostly lowercase requests",
     "from": [
      "my readers are sailors, so metres, never feet",
      "I copy them off the card days later",
      "that's how I talk",
      "two readers asked for feet after all"
     ]
    }
   ],
   "dream": true
  }
 ],
 "about": "Recorded on 22 December 2026 with Claude Sonnet 5.6 in Claude Code. The agent had file tools but no shell, started from the empty folder in <code>memory/<\/code>, and was told which day it was. What the files and replies say is unedited, except that folder paths are shortened. The sentence above each step and the links between habits and quotes were added for this page. Second take: in the first one, one day’s notes carried the wrong date."
};
