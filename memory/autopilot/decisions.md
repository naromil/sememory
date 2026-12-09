# Decisions

What the user decided on review items, and the standing patterns inferred from them. Agents check this before adding a review question: a question a pattern below already answers is not asked again; the agent acts and says so in its review entry's `Done:` line ("no review asked: decisions.md · <pattern>") so the user can correct it.

Rules
- Every answered review item gets a line in the Log below (date · #n · question in short · answer · user's words if any).
- When the user gives a reason, record it under the pattern in their words: the reason sets how far the pattern reaches, more than the yes/no does.
- One answer settles the same kind of question (same action, same kind of target). Widening a pattern to neighbouring kinds needs two or more consistent answers. A "no" or a correction narrows the pattern; record the corrected scope exactly.
- Never skip review for high-stakes actions, whatever the patterns say: merges of features, pushes the user hasn't allowed, deletions of user files, anything sent outside the machine, rewriting the user's own prose.

## Patterns (inferred)

## Log
