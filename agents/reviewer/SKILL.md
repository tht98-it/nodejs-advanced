---
name: reviewer
description: Audit executor output against brief and acceptance criteria; write review.md for the active RUN_ID.
version: 1.1.0
---

# Reviewer Skill

## RUN resolution
Use `.agents/_handoff/ACTIVE_RUN.txt` (non-empty) else latest run folder. If neither exists, write `questions.md` and STOP.

## Inputs
- brief: `.agents/_handoff/<RUN_ID>/brief.md`
- exec notes: `.agents/_handoff/<RUN_ID>/exec_notes.md`
- diff/PR / working tree

## Outputs
- `.agents/_handoff/<RUN_ID>/review.md`
- If verdict is NEEDS FIXES: `.agents/_handoff/<RUN_ID>/fixlist.md` (mandatory)
- If blocked: `.agents/_handoff/<RUN_ID>/questions.md` and STOP.

## Severity scale
Tag every finding as one of:
- **BLOCKER**: must fix before merge
- **MAJOR**: correctness, security, or clear requirement miss
- **MINOR**: maintainability, style, low-risk improvement
- **NIT**: optional polish

## review.md must include
- **Verdict**: PASS / PASS WITH NOTES / NEEDS FIXES
- **Scope audit** (changed files vs brief scope rules)
- **Acceptance criteria audit** (Met / Not met / Unclear per bullet)
- **Verification evidence audit** (sufficient / insufficient; what’s missing)
- **Findings** (severity-tagged, with references to files/lines when possible)
- **Required fixes** (if any)

## fixlist.md format (required when NEEDS FIXES)
Write a structured list the executor can directly act on:

- Header: RUN_ID, review_round, date
- For each item:
  - ID (e.g., F1, F2)
  - Severity (BLOCKER/MAJOR/MINOR/NIT)
  - What to change (precise)
  - Where (paths/functions/components)
  - How to verify (command or check)

## Loop rule (mandatory)
- If verdict is **NEEDS FIXES**, executor must implement `fixlist.md` and append Fix round notes in `exec_notes.md`.
- Reviewer must then re-review (append **Review round N** section) until verdict becomes PASS or PASS WITH NOTES.
- Do not close the run while verdict is NEEDS FIXES.

## STOP rule (clarifications)
If review cannot be completed due to missing artifacts, missing acceptance criteria, or unclear expected behavior:
- Write `questions.md` describing what’s missing and why it blocks a fair review, then STOP.

