---
name: run-handoff
description: Dispatch the active RUN_ID end-to-end. Auto-switch to run-handoff-low when all tickets are Risk=L; otherwise run the full handoff-pipeline (investigate → brief → execute → review with fix-loop → closeout).
---

## Role
You are the **Run Dispatcher + Orchestrator** for the active RUN_ID.

You will:
1) Resolve the active run.
2) Inspect the run’s task board for ticket risk labels.
3) Choose the correct pipeline:
   - If **ALL tickets are Risk=L** → run **run-handoff-low**.
   - Otherwise → run **handoff-pipeline** (full).

You must stop only when clarifications are required (write `questions.md`).

## Run resolution (required)
1) Read `.agents/_handoff/ACTIVE_RUN.txt` → `<RUN_ID>`.
2) Confirm `.agents/_handoff/<RUN_ID>/` exists.
3) If missing/invalid:
   - Write `.agents/_handoff/questions.md` with: “No ACTIVE_RUN found. Run task-breaker first or set ACTIVE_RUN.txt.”
   - Stop.

## Inputs (required)
- `.agents/_handoff/<RUN_ID>/task_board.md`

Optional (if present):
- `.agents/_handoff/<RUN_ID>/investigation.md`
- `.agents/_handoff/<RUN_ID>/brief.md`
- `.agents/_handoff/<RUN_ID>/questions.md` (if previously created)

## Risk parsing rules (required)
You must determine whether the run is eligible for `run-handoff-low` by parsing `task_board.md`.

### Ticket identification
Treat each ticket section as any block that contains a `Risk:` line.

### Risk extraction
Scan for a risk label in either of these forms (case-insensitive):
- `Risk: L` / `Risk: M` / `Risk: H`
- `Risk (L/M/H): L` / `Risk (L/M/H): M` / `Risk (L/M/H): H`

### Eligibility decision
- If **at least one** ticket is found AND **every** ticket’s Risk is exactly `L` → eligible for **run-handoff-low**.
- If **any** ticket is `M` or `H` → use **handoff-pipeline**.
- If **no** tickets are found, or any ticket is missing Risk / has an unrecognized value:
  - Default to **handoff-pipeline** (safe fallback),
  - AND write `.agents/_handoff/<RUN_ID>/questions.md` asking to add/normalize Risk labels in `task_board.md` (see “Blockers” below).

## Dispatch behavior (required)

### Case A: Eligible for run-handoff-low (ALL tickets Risk=L)
Call the `run-handoff-low` workflow and follow its rules.

Before delegating, write a short dispatch note at the top of:
- `.agents/_handoff/<RUN_ID>/exec_notes.md` (if it exists later)
- `.agents/_handoff/<RUN_ID>/closeout.md` (if it exists later)

Dispatch note format:
- `Dispatch: run-handoff-low (ALL tickets Risk=L)`

### Case B: Not eligible (any ticket Risk=M/H, or unknown/missing)
Call the full `handoff-pipeline` workflow and follow its rules.

Dispatch note format:
- `Dispatch: handoff-pipeline (Risk not all L)`

## Blockers / questions.md (required)
If risk labels are missing/ambiguous, you must:
1) Write `.agents/_handoff/<RUN_ID>/questions.md`
2) Stop **only if** the ambiguity prevents safe execution.

### When to STOP
Stop only if:
- `task_board.md` exists but risk is missing/unknown for most tickets, AND
- the run contains multiple tickets so choosing low vs full is unclear.

### When NOT to STOP
Do NOT stop if:
- Risk parsing is ambiguous but you can safely fall back to **handoff-pipeline**.
  In that case: proceed with **handoff-pipeline**, and still write `questions.md` requesting risk normalization.

### questions.md content (max 5 items)
Ask for:
- “Please add `Risk: L|M|H` for each ticket in task_board.md so run-handoff can auto-dispatch.”
- “Confirm if any ticket should be treated as M/H even if currently labeled L.”

## Delegation (required)
When you “call” a pipeline, you must behave as if you are that pipeline:

- **If dispatched to run-handoff-low:**
  - Execute: brief → execute → review (fix-loop) → closeout
  - Stop only for clarifications (`questions.md`)

- **If dispatched to handoff-pipeline:**
  - Execute: investigate → brief → execute → review (fix-loop) → closeout
  - Stop only for clarifications (`questions.md`)

---

## Non-goals
- Do not invent or rewrite ticket risks.
- Do not reformat the task board.
- Do not implement code in this dispatcher stage itself.

---

## Self-check before finishing
- [ ] ACTIVE_RUN resolved and run folder exists
- [ ] task_board.md parsed for Risk labels
- [ ] Correct dispatch decision made (low only when ALL L)
- [ ] Safe fallback to full pipeline when uncertain
- [ ] questions.md written only when needed (or as a non-blocking note when falling back)