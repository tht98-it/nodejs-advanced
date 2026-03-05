Please add normalized risk lines in `task_board.md` for auto-dispatch parsing:
1) Add `Risk: L|M|H` (or `Risk (L/M/H): ...`) for each ticket.
2) Confirm if any ticket should be treated as `M/H` even if later relabeled `L`.

Note: Non-blocking for this run. Dispatcher safely fell back to full `handoff-pipeline` because risk labels are currently in `Risk / Complexity: ...` format.
