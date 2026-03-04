---
name: closeout
description: "Close the active run: write closeout.md and clear ACTIVE_RUN.txt (only on PASS/PASS WITH NOTES)."
version: 1.1.0
---

# Closeout Skill

## RUN resolution
Use `.agents/_handoff/ACTIVE_RUN.txt` (non-empty) else latest run folder. If neither exists, write `questions.md` and STOP.

## Outputs
- `.agents/_handoff/<RUN_ID>/closeout.md`
- Clear `.agents/_handoff/ACTIVE_RUN.txt` (delete preferred; empty-file fallback) **ONLY IF** review verdict is PASS or PASS WITH NOTES.

## Review-gated close
- Read `.agents/_handoff/<RUN_ID>/review.md`.
- If verdict is PASS or PASS WITH NOTES -> proceed to close and clear ACTIVE_RUN.
- If verdict is NEEDS FIXES or review.md missing:
  - Write closeout.md with status `INCOMPLETE`
  - Do **not** clear ACTIVE_RUN
  - Point to `fixlist.md` or missing artifacts

## closeout.md must include
- RUN_ID
- Summary (what was delivered)
- Verification recap (what was run; what passed)
- Artifact paths:
  - task_board.md
  - investigation.md (if exists)
  - brief.md
  - exec_notes.md
  - review.md
  - fixlist.md (if exists)
  - questions.md (if exists)
- Final status + next steps
  - Include follow-up ticket stubs if there are known limitations

## Guardrails
- Evidence-based; do not invent results. Prefer explicit notes from exec/review.

