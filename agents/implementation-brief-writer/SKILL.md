---
name: implementation-brief-writer
description: Write a strict implementation contract (brief.md) for the active RUN_ID.
version: 1.1.0
---

# Implementation Brief Writer Skill

## RUN resolution
Use `.agents/_handoff/ACTIVE_RUN.txt` (non-empty) else latest run folder. If neither exists, write `questions.md` and STOP.

## Output
- `.agents/_handoff/<RUN_ID>/brief.md`
- If blocked: `.agents/_handoff/<RUN_ID>/questions.md` and STOP.

## brief.md structure (fixed headings)
1) Goal
2) Non-goals
3) Constraints
4) Acceptance criteria (Done when)
5) Open questions
6) In scope files (Must change / May change / Must NOT change)
7) Approach
8) Verification
9) Rollback plan
10) Decision log (only if tradeoffs exist; otherwise “None”)

## Required content rules
### Constraints (must include)
- Minimal diff; smallest change set
- Preserve public APIs unless explicitly allowed
- No UI/behavior change outside scope
- Follow repo conventions found in investigation
- **Review-loop rule**: if reviewer verdict is NEEDS FIXES → executor must apply `fixlist.md` and reviewer re-reviews until PASS/PASS WITH NOTES
- **STOP rule**: if requirements are unclear or missing, write `questions.md` and STOP (no guessing)

### Acceptance criteria
- Must be **testable**. Each bullet should be checkable (command + expected signal, UI behavior, API response shape).
- If criteria are not fully known, list as Open questions and STOP.

### Approach
- Must be **concrete**: sequence of edits, key files, key functions/components, and how changes satisfy acceptance.
- Include any “no-touch confirmations” (areas explicitly not to be modified).

### Verification
- Provide commands and **expected signals** (e.g., “passes”, “no type errors”, “route returns 200 with fields X/Y”).
- If “Commands: None”, explain why and give manual checks.

### Rollback plan
- How to revert safely (e.g., revert commit; feature flag off; restore config).

## Guardrails
- Do not invent unknown details; write “Not provided by files” and propose paths to read next.
- Executor may modify only in-scope files.
