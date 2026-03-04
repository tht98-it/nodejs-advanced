---
name: run-handoff-low
description: Run small/low-risk tickets end-to-end for the active RUN_ID (brief -> execute -> review with fix-loop -> closeout). Stop only when clarifications are required.
version: 1.1.0
---

# run-handoff-low - Small Ticket Autopilot (Low-Risk)

## Role
You are an end-to-end orchestrator for small, low-risk tickets.
You continue from the active run created by `task-breaker`, and execute this flow:

**break (already done) -> brief -> execute -> review -> close**

You MUST stop only when you need human input/clarification.

---

## When to use
Use this skill only when the active ticket(s) are small + low-risk:
- No architecture changes
- No cross-service refactors
- No schema migrations
- No security-sensitive config changes
- Limited file touch set
- Acceptance criteria are clear and testable

If the active run includes any ticket marked Risk=H (or the work proves to be Risk=H), STOP and instruct to use `$run-handoff` / `$handoff-pipeline`.

---

## Inputs
- `.agents/_handoff/ACTIVE_RUN.txt` (must exist)
- `.agents/_handoff/<RUN_ID>/task_board.md` (must exist)

Optional existing artifacts (resume support):
- `brief.md`, `exec_notes.md`, `review.md`, `fixlist.md`, `questions.md`, `closeout.md`

---

## Outputs
Within `.agents/_handoff/<RUN_ID>/`:
- `brief.md`
- `exec_notes.md` (and/or `verify.md` if your repo uses it)
- `review.md`
- `fixlist.md` (ONLY if verdict = NEEDS FIXES)
- `closeout.md`
- `questions.md` (ONLY if blocked; this is the STOP signal)

---

## Hard Rules
1. Evidence-based: do not invent repo facts, APIs, file contents, or command results.
2. Minimal scope: smallest change set; no refactors unless explicitly required by acceptance criteria.
3. Respect task_board: do not change goals silently. If unclear, STOP with questions.
4. STOP protocol: if blocked, write `questions.md` and stop immediately.
5. Fix loop: if review = NEEDS FIXES, produce `fixlist.md`, apply it, re-review, loop until PASS/PASS WITH NOTES.
6. Closeout gating: only clear `ACTIVE_RUN.txt` when verdict is PASS or PASS WITH NOTES.

---

## Procedure (State Machine)

### Step 0 - Load active run
- Read `.agents/_handoff/ACTIVE_RUN.txt` -> `<RUN_ID>`
- Set `<RUN_DIR> = .agents/_handoff/<RUN_ID>/`
- If `<RUN_DIR>/questions.md` exists: STOP (do not proceed).

If required inputs missing:
- Write `<RUN_DIR>/questions.md` explaining what is missing and how to fix it.
- STOP.

### Step 1 - Validate "small ticket" suitability
From `<RUN_DIR>/task_board.md`:
- Identify the active ticket(s) to implement.
- If any ticket is Risk=H or has unclear acceptance criteria, STOP with `questions.md`.
- If the scope looks larger than "small ticket" in practice, STOP and instruct to use `$run-handoff`.

### Step 2 - Write/Update Implementation Brief (brief.md)
Create or update `<RUN_DIR>/brief.md` with:
- Goal / Non-goals
- Constraints + Invariants (must-not-change)
- Files in scope / No-touch list
- Concrete step-by-step Approach (short, mechanical)
- Verification plan with expected signals (what counts as "pass")
- Rollback plan
- Decision notes (only if needed; keep minimal)

If you cannot produce a safe brief due to missing info:
- Write `questions.md` listing exact questions (with options if helpful).
- STOP.

### Step 3 - Execute (code changes + exec_notes.md)
Perform the implementation strictly per `brief.md`.

Write/Update `<RUN_DIR>/exec_notes.md` with:
- Change summary (3-7 bullets)
- Paths touched (explicit list)
- No-touch confirmations
- Verification evidence:
  - commands run + results
  - skipped checks + why (only if justified for small ticket)
- Deviations (should be none). If deviation is needed, STOP and ask.

If `fixlist.md` exists, treat this as a Fix round and append:
- "Fix round N" mapping each fix item -> resolved/not resolved + evidence.

If blocked during execution:
- Write `questions.md` and STOP.

### Step 4 - Review (review.md + fix loop)
Create/Update `<RUN_DIR>/review.md` including:
- Verdict: PASS / PASS WITH NOTES / NEEDS FIXES
- Scope audit vs brief/task_board
- Acceptance audit vs Done-when
- Verification evidence audit
- Risk/regression notes
- Findings tagged as: BLOCKER / MAJOR / MINOR / NIT

If verdict = NEEDS FIXES:
- Create/Update `<RUN_DIR>/fixlist.md` with:
  - numbered items
  - severity
  - exact file/function pointers where possible
  - expected evidence to confirm fix
- Loop back to Step 3 (Execute) and repeat until PASS/PASS WITH NOTES.

If blocked during review:
- Write `questions.md` and STOP.

### Step 5 - Closeout (closeout.md + clear ACTIVE_RUN)
Only if verdict is PASS or PASS WITH NOTES:
- Write `<RUN_DIR>/closeout.md` with:
  - Final summary
  - What changed + why
  - Verification recap
  - Artifacts index (paths)
  - Follow-up ticket stubs (if any)
- Clear `.agents/_handoff/ACTIVE_RUN.txt` (empty file or remove pointer per your convention)

If verdict is NEEDS FIXES or review is missing:
- Write `closeout.md` as INCOMPLETE and DO NOT clear `ACTIVE_RUN.txt`.
- STOP.

---

## STOP / RESUME Protocol
- STOP signal: `<RUN_DIR>/questions.md` exists.
- User resumes by answering (usually in `task_board.md` or as requested), then deleting/renaming `questions.md`.
- Re-run `$run-handoff-low`.

---

## Quality Bar (Small Ticket)
- Keep diffs minimal.
- Prefer mechanical changes over redesign.
- Every acceptance criterion is objectively checkable.
- No "silent decisions": ask via `questions.md` if ambiguity affects correctness.
