---
name: handoff-pipeline
description: Run the active RUN_ID end-to-end (investigate → brief → execute → review with fix-loop → closeout). Stop only when clarifications are required.
version: 1.0.0
---

# Handoff Pipeline Orchestrator Skill

## Purpose
After `task-breaker` creates `.agents/_handoff/<RUN_ID>/task_board.md`, this skill runs the remaining workflow **end-to-end** and produces all handoff artifacts. It should **only stop** when user inputs/clarifications are required to proceed safely.

## RUN resolution (strict)
1) Read `.agents/_handoff/ACTIVE_RUN.txt`.
2) If missing/empty → write `.agents/_handoff/questions.md` explaining that `task-breaker` must be run first, then STOP.
3) Set `RUN_ID` to that value and use run folder: `.agents/_handoff/<RUN_ID>/`.

## Required inputs
- `.agents/_handoff/<RUN_ID>/task_board.md`

If missing → write `.agents/_handoff/<RUN_ID>/questions.md` and STOP.

## Outputs (create/update as needed)
- `.agents/_handoff/<RUN_ID>/investigation.md`
- `.agents/_handoff/<RUN_ID>/brief.md`
- `.agents/_handoff/<RUN_ID>/exec_notes.md`
- `.agents/_handoff/<RUN_ID>/review.md`
- `.agents/_handoff/<RUN_ID>/fixlist.md` (only if review verdict NEEDS FIXES)
- `.agents/_handoff/<RUN_ID>/closeout.md` (only when PASS/PASS WITH NOTES)
- `.agents/_handoff/<RUN_ID>/questions.md` (only when blocked and must stop)

## STOP contract (critical)
If at any point progress is blocked by missing requirements, ambiguous expected behavior, missing credentials/config, or unsafe repo state:
1) Write `.agents/_handoff/<RUN_ID>/questions.md`:
   - What is unknown
   - Why it blocks safe progress
   - The smallest set of questions needed
2) Do not guess. STOP immediately.

## Pipeline steps (must run in order)

### Step 1 — Investigate
- Read the task_board and inspect only the minimum repo files needed to:
  - identify entry points
  - understand contracts/invariants
  - enumerate risks and verification strategy
- Write `investigation.md` with:
  - conventions, entry points, read plan
  - contract notes (APIs/DTOs/config/env/side effects)
  - invariants (must not change)
  - risks + risk→test mapping
  - proposed in-scope file list
  - open questions (blockers only)

If blockers exist → write `questions.md` and STOP.

### Step 2 — Write brief (implementation contract)
- Write `brief.md` using the fixed headings and rules from `implementation-brief-writer`.
- Acceptance criteria must be testable.
- Include review-loop rule and STOP rule in Constraints.
- Approach must be concrete.

If brief cannot be completed due to missing info → write `questions.md` and STOP.

### Step 3 — Execute
- Before edits: ensure repo state is safe to modify.
  - If unrelated dirty state exists → write `questions.md` and STOP.
- Implement changes strictly within brief scope.
- Write/append `exec_notes.md` with:
  - change summary, paths touched, no-touch confirmations
  - diff name-only/stat (before/after)
  - verification commands + results
  - deviations/limitations

If blocked during execution → write `questions.md` and STOP.

### Step 4 — Review + Fix loop (until PASS)
- Review against brief acceptance + scope + verification evidence.
- Write `review.md` with verdict and severity-tagged findings.
- If verdict is NEEDS FIXES:
  - Write `fixlist.md` (structured, actionable)
  - Return to Step 3 and apply fixes:
    - Append “Fix round N” in `exec_notes.md` mapping each fix item → resolved + evidence
  - Re-run the minimum verification needed
  - Re-review (append “Review round N”)
- Continue loop until verdict becomes PASS or PASS WITH NOTES.

If review is blocked due to missing acceptance criteria or unclear expected behavior → write `questions.md` and STOP.

### Step 5 — Closeout (review-gated)
- Only when verdict is PASS or PASS WITH NOTES:
  - Write `closeout.md` (summary, verification recap, artifact paths, next steps)
  - Clear `.agents/_handoff/ACTIVE_RUN.txt` (delete preferred; empty-file fallback)

If verdict is NEEDS FIXES → do not close.

## Guardrails
- Evidence-based: do not invent repo facts or verification results.
- Minimal diff: smallest change set that satisfies acceptance.
- No scope creep: do not modify files outside brief scope.
