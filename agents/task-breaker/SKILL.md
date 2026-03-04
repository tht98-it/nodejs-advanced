---
name: task-breaker
description: Break tasks into a ticket board and start a new RUN_ID, writing ACTIVE_RUN.txt and task_board.md.
version: 1.1.0
---

# Task Breaker Skill

## Purpose
Create a task board (epics → tickets) and **start a new run**. This skill is the only skill that normally **updates** `.agents/_handoff/ACTIVE_RUN.txt`.

## Outputs (must create)
- `.agents/_handoff/ACTIVE_RUN.txt` containing the new `<RUN_ID>`
- `.agents/_handoff/<RUN_ID>/task_board.md`

## RUN_ID rules
- Generate RUN_ID: `YYYYMMDD_HHMMSS` (24h time, local).
- Create folder: `.agents/_handoff/<RUN_ID>/`
- Overwrite `.agents/_handoff/ACTIVE_RUN.txt` with `<RUN_ID>`

## task_board.md (required structure)
Include:

### Run metadata
- `RUN_ID`
- `created_at` (local time)
- Optional: repo/branch info if known

### Epics → Tickets
For each **ticket**, include **all** fields below:

- **Goal** (1–2 sentences, outcome-focused)
- **Risk / Complexity**: `L` / `M` / `H`
- **Done when (acceptance criteria)**  
  Must be **testable** and **checkable**. Use bullets like:
  - Command + expected signal (e.g., `pnpm lint` passes)
  - UI step + expected behavior
  - API call + expected response shape
- **In scope / Out of scope** (explicit boundaries)
- **Dependencies / ordering** (what blocks what)
- **Unknowns / blockers** (if any)
- **Suggested reads** (exact paths; keep short)
- **Verification notes**  
  Prefer commands + expected signals. If no commands, say why.

## Fast-path vs Full-path (planning rule)
- If **Risk = H** or there are **Unknowns that affect correctness** → plan as **Full-path**: investigate → brief → execute → verify → review → close.
- If **Risk = L** and ticket is mechanical/doc-only → **Fast-path** is acceptable, but acceptance criteria must still be testable.

## Guardrails
- Evidence-based: never invent repo facts. If unknown, mark “Unknown” and propose reads.
- Minimal scope: MVP-first tickets; prefer smallest change set that satisfies acceptance.
