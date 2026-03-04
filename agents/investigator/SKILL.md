---
name: investigator
description: Investigate repo and produce investigation.md under the active RUN_ID folder.
version: 1.1.0
---

# Investigator Skill

## RUN resolution
1) If `.agents/_handoff/ACTIVE_RUN.txt` exists and is non-empty → use that RUN_ID.
2) Else → find latest folder under `.agents/_handoff/` that matches `^\d{8}_\d{6}$` and use it.
3) Else → write `.agents/_handoff/questions.md` explaining that `task-breaker` must be run first, then STOP.

## Outputs
- `.agents/_handoff/<RUN_ID>/investigation.md`
- If blocked by missing info/ambiguity: `.agents/_handoff/<RUN_ID>/questions.md` and STOP.

## investigation.md must include
- **Repo conventions** relevant to the task (short, actionable)
- **Likely entry points** (exact paths)
- **Read plan** (ordered list of paths to inspect next; keep minimal)
- **Contract notes** (as applicable)
  - Public APIs / endpoints / DTOs / events
  - Config knobs / env vars
  - Side effects (DB writes, cache, queue, filesystem, etc.)
- **Invariants (must NOT change)** relevant to the task
- **Risks / edge cases**
- **Risk → Test mapping**
  - For each risk, propose a specific verification check (command, test, or manual steps)
- **Proposed in-scope file list** (candidate; must be paths)
- **Open questions** (ONLY if blockers)

## STOP rule (clarifications)
If you cannot proceed without user input (missing requirements, ambiguous expected behavior, access/credentials needed, etc.):
1) Write `.agents/_handoff/<RUN_ID>/questions.md` with:
   - What is unknown
   - Why it blocks safe progress
   - The smallest set of questions needed
2) Do not guess. STOP.

## Guardrails
- Evidence-based; minimal scope; no speculative refactors.
