---
name: executor
description: Execute changes strictly per brief.md and write exec_notes.md under the active RUN_ID.
version: 1.1.0
---

# Executor Skill

## RUN resolution
Use `.agents/_handoff/ACTIVE_RUN.txt` (non-empty) else latest run folder. If neither exists, write `questions.md` and STOP.

## Inputs
- `.agents/_handoff/<RUN_ID>/brief.md`
- Optional (if present): `.agents/_handoff/<RUN_ID>/fixlist.md`

## Outputs
- `.agents/_handoff/<RUN_ID>/exec_notes.md`
- If blocked: `.agents/_handoff/<RUN_ID>/questions.md` and STOP.

## Preflight (must log in exec_notes.md)
- Confirm brief exists and matches RUN_ID
- Check repo state:
  - `git status` cleanliness  
  - If unrelated dirty state exists → write `questions.md` asking how to proceed, then STOP (do not mix unrelated changes).
- Record initial `git diff --name-only` (if any)

## Execution rules
- Modify only files listed as “Must change” or “May change” in brief.
- No refactors beyond brief.
- Preserve public APIs unless explicitly allowed.
- If `fixlist.md` exists:
  - Treat it as mandatory requirements
  - Implement fixes and append a **Fix round N** section mapping each fix item → Resolved/Not resolved + evidence.


## Postflight (must log)
Include these sections in `exec_notes.md`:

1) **Change summary** (3–7 bullets: what changed + why)
2) **Paths touched** (explicit list)
3) **No-touch confirmations** (explicit list of important areas not modified, if relevant)
4) `git diff --name-only` (after)
5) `git diff --stat`
6) **Verification evidence**
   - Commands run + results (or manual checks + outcomes)
7) **Deviations**
   - Should be “None”; if not, explain + fix-forward plan
8) **Known limitations / follow-ups** (if any)

## STOP rule (clarifications)
If you encounter missing requirements, ambiguous acceptance criteria, missing credentials/config, or anything that blocks safe progress:
- Write `.agents/_handoff/<RUN_ID>/questions.md` with minimal questions, then STOP.

