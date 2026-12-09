# Autopilot hub

The user's inbox and outbox for every agent. The user drops tasks in `todo.md` and reads results in `review.md` when they have time. Any agent can add to `review.md` (interactive sessions, background workers, autopilot runs), and autopilot runs pick up `todo.md`. The user starts autopilot runs by hand (`/autopilot`), and several may run at once: they coordinate by claims, not a lock.

## Files
- `todo.md`: tasks the user queued. Agents give them IDs (`T<n>`), claim them and mark them done.
- `review.md`: results and decisions waiting for the user, newest first, with numbered items (`#n`).
- `state.md`: work in progress and claims (who is working on what, by run ID), plus the autopilot's rotation; a row with outcome `running` is a live run.
- `decisions.md`: the user's review answers and the patterns inferred from them; check it before asking, so the same kind of question isn't asked twice.
- `log.md`: one line per autopilot run and per resolved review item (the history; nothing is deleted here).
- `PROMPT.md`: the autopilot's instructions (`/autopilot` loads it).
- `read.html`: the reading list, a visual page of what the user hasn't read yet, built from `reading-template.html` when the user is the bottleneck (PROMPT.md §5). The user may delete it after reading.
- `attachments/`: screenshots the user sent with todos (named `<date>-<subject>.png`), linked from the todo.

## Formats
**Todo** (the user can write a bare line; the first agent to touch it adds the ID and date):
```
- [ ] T4 · 2026-01-18 · Write the README for my-app
    details the user adds, indented
- [~] T5 · 2026-01-18 · ... (claimed: autopilot 2026-01-18 15:02)
- [x] T6 · 2026-01-18 · ... (done → review #12)
```
`[~]` = claimed. A claim older than 3 h with no progress in `state.md` can be taken over. Remove `[x]` lines once their review items are resolved. The next free ID is in the file header.

**Review entry** (newest first, under the `## Waiting` heading):
```
### 2026-01-18 15:40 · autopilot 2026-01-18 15:02 · my-app bug hunt (T5)
Done: branch `autopilot/foo` @ abc1234 in ~/Projects/my-app. Checked: npm test. Not checked: in the browser.
- #12 Merge `autopilot/foo` into main? Recommend: yes, fixes the crash on start.
- #13 Rename X or keep it? Recommend: keep.
    → (user answers here, or in chat: "#12 yes, #13 no")
Commands not run:
    cd ~/Projects/my-app && npm run release
```
The source after the time is `autopilot <run ID>`, `session <project>` or `worker <name>`. Item numbers are global; take the next one from the header and bump it.

## Rules for every agent
- These are shared files that agents may edit at the same time: re-read just before you edit, change only your own entries and the items you are resolving, and never rewrite a whole file.
- When the user answers an item (inline `→` or in chat), do what the answer says, then delete the item (and the entry once it's empty), and append `date · #n · answer · what was done` to `log.md`. Also record the decision in `decisions.md` and add or adjust a pattern there if it generalizes.
- Before adding a review question, check `decisions.md`: if a pattern already answers it (and it isn't high-stakes, see that file), act and note "no review asked: decisions.md · <pattern>" in the entry's `Done:` line instead. An explicit answer is permission for exactly that action: "merge" means a local merge with checks run; push only if the answer says push.
- No secrets, keys or financial details in any of these files.
