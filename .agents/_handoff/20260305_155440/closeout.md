Dispatch: handoff-pipeline (Risk not all L)

# Closeout (RUN_ID: 20260305_155440)

## Summary (what was delivered)
- Completed full handoff pipeline for publish persistence ticket.
- Investigated publish call chain and identified identity-field mismatch risk at controller boundary.
- Implemented minimal code fix in publish handler:
  - `product_shop: req.user.id` -> `product_shop: req.user.userId`
- Produced run artifacts: investigation, brief, execution notes, and review.

## Verification recap (what was run; what passed)
- Verified code diff in controller shows expected one-line identity mapping correction.
- Confirmed response contract path remains unchanged (`message`, `status`, `metadata`).
- Automated test commands not available for this path in repo (`npm test` is placeholder).
- Manual live API/DB verification not executed in this environment.

## Artifact paths
- task_board.md: `.agents/_handoff/20260305_155440/task_board.md`
- investigation.md: `.agents/_handoff/20260305_155440/investigation.md`
- brief.md: `.agents/_handoff/20260305_155440/brief.md`
- exec_notes.md: `.agents/_handoff/20260305_155440/exec_notes.md`
- review.md: `.agents/_handoff/20260305_155440/review.md`
- fixlist.md: Not created (verdict is PASS WITH NOTES)
- questions.md: `.agents/_handoff/20260305_155440/questions.md` (non-blocking risk-label normalization note)

## Final status + next steps
- Final status: PASS WITH NOTES
- Next steps:
  - Run manual endpoint verification in local dev with provided product ID and confirm DB state transition.
  - Normalize risk labels in task board (`Risk: L|M|H`) for future dispatcher auto-parsing.
