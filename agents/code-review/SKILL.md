---
name: code-review
description: Evidence-based code review workflow for diffs/PRs with severity rules, dependency checks, and a CLI-friendly response template.
---

# Code Review Skill (Executable)

## Goal
Produce an evidence-based review of a diff/PR with:
- Clear severity labels and merge guidance.
- Concrete, minimal fixes and questions when context is missing.
- Dependency and supply-chain checks (not just code style).
- Output formatted for a terminal/CLI workflow with clickable file references like `src/foo.ts:42`.

## Storage layout (required)
This skill keeps its own run state under `.agents/_handoff/code-review/` and must NOT modify `.agents/_handoff/ACTIVE_RUN.txt`.

- `.agents/_handoff/code-review/ACTIVE_RUN.txt`
- `.agents/_handoff/code-review/<RUN_ID>/output.md` (required)
- `.agents/_handoff/code-review/<RUN_ID>/questions.md` (only when blocked)

`<RUN_ID>` format: `YYYYMMDD_HHMMSS` (local time).

## Run resolution & creation (required)
1) Ensure `.agents/_handoff/code-review/` exists.
2) If `.agents/_handoff/code-review/ACTIVE_RUN.txt` exists and contains a valid `<RUN_ID>` folder under `.agents/_handoff/code-review/<RUN_ID>/`, use it.
3) Otherwise create a new `<RUN_ID>` using local time:
   - Create folder: `.agents/_handoff/code-review/<RUN_ID>/`
   - Write `.agents/_handoff/code-review/ACTIVE_RUN.txt` with `<RUN_ID>`

### Optional override
If the user includes `NEW_RUN: true`, always create a fresh `<RUN_ID>` and overwrite `.agents/_handoff/code-review/ACTIVE_RUN.txt`.

## Evidence Rules
- Do not invent context or behavior not shown in the diff/PR description; ask questions instead.
- Prefer pointing to concrete locations using `path/to/file.ts:line` (1-based) whenever possible.
- If line numbers are unavailable, reference `path/to/file.ts` plus the nearest symbol name (function/component).

## Required Inputs
Ask for these if not provided:
- The diff (preferred) or a list of changed files plus relevant snippets.
- The PR/ticket intent: expected behavior, user impact, rollout/rollback notes.
- Runtime context: language/framework, deployment target, constraints.

## STOP rule (required)
If required inputs are missing or the review would be guesswork:
1) Write `.agents/_handoff/code-review/<RUN_ID>/questions.md` with the smallest set of questions needed.
2) STOP (do not produce `output.md` as if it were complete).

## Workflow (Follow In Order)
### 1) Establish Intent (Context First)
- Restate intended behavior in 1-2 bullets based on the PR description.
- Identify user-boundary risks: auth, permissions, money, data writes, destructive ops.
- List missing context needed to avoid guessing.

### 2) Map the Change Surface
- List major areas touched: API, UI, state, data model, infra, build.
- Flag risk multipliers: cross-cutting refactors, migrations, auth changes, caching, concurrency.

### 3) Correctness and Robustness
Check for:
- Unsafe assumptions about inputs (null/undefined, empty lists, unexpected types).
- Error handling: do failures propagate, retry safely, and avoid silent success?
- Idempotency for mutations and safe rollback paths for partial failure.
- Concurrency: races, stale data, non-atomic updates, optimistic UI pitfalls.

### 4) Security (Threat-Model Lite)
Start from user-controlled inputs and follow the data flow:
- Injection: SQL/NoSQL/command/template injection.
- XSS: unsanitized HTML, unsafe markdown rendering, DOM sinks.
- AuthZ: checks at every sensitive operation; do not rely on client-only guards.
- Secrets: credentials, tokens, private keys, internal URLs, and logs leaking PII.
- Deserialization and file handling: unsafe parsing, path traversal, SSRF.

### 5) Dependencies and Supply Chain
When `package.json`/lockfiles change (or equivalents):
- Identify new direct deps and version bumps; note the reason and alternatives.
- Look for install-time execution risk: `postinstall`, `preinstall`, `prepare`, native builds, downloaded binaries.
- Look for typosquatting signals: new small packages, similar names, unmaintained forks.
- Confirm lockfile consistency: dependency changes should be reflected in the lockfile.
- Flag risky patterns: disabling integrity checks, vendored minified blobs without source, unpinned git deps.

### 6) Performance (Practical)
Check for:
- Algorithmic regressions (O(n^2) loops, unbounded retries, heavy work in render paths).
- React: unnecessary re-renders, unstable callbacks, expensive derived state in hot paths.
- Network: chatty request patterns, missing pagination, missing caching, duplicate requests.
- Bundling: accidental large imports, duplicated libraries, unneeded polyfills.

### 7) Maintainability and DX
Check for:
- Clear boundaries and responsibilities; avoid "god" functions/modules.
- Types: unsafe casts, `any`, missing narrowing, missing runtime validation at boundaries.
- Config drift: env vars, feature flags, defaults, backward compatibility.
- Logging/telemetry: useful and not noisy; never log secrets/PII.

### 8) Tests and Verification
If tests exist:
- Ensure new behavior is covered and assertions test outcomes.
- Call out missing edge cases and suggest test names/locations.
If tests do not exist:
- Provide a manual verification checklist and high-risk scenarios to click through.

## Severity Rules (Use These Labels)
Choose the highest applicable severity per issue.
- Critical (must fix before merge): exploitable security issue, auth bypass, data loss/corruption, hardcoded secret, unsafe migration without rollback, breaks core flows.
- High (must fix before merge): likely production bug, crash, broken error handling, significant perf regression, privacy risk, unsafe dependency change (install-time exec, suspicious package).
- Medium (should fix): plausible bug in edge cases, correctness risk under unusual inputs, maintainability risk likely to cause future bugs, missing validation.
- Low (consider): minor perf/dx issue, minor inconsistency, small refactor suggestion.
- Nit (optional): formatting, naming, small style issues that do not affect behavior.

## Output Template (CLI-Friendly)
Use this exact structure; keep bullets single-level (no nested bullets).

Write the review to: `.agents/_handoff/code-review/<RUN_ID>/output.md`

`output.md` must include the full review AND a paste-ready task prompt section (see "Paste into $task-breaker" below).

```markdown
**Summary**
- Intent: <what this change is trying to do>
- Risk: <low/medium/high> based on change surface and blast radius

**Must Fix**
- Critical: `path/to/file.ts:123` <issue>; why: <impact>; fix: <minimal concrete change>
- High: `path/to/file.ts:123` <issue>; why: <impact>; fix: <minimal concrete change>

**Should Fix**
- Medium: `path/to/file.ts:123` <issue>; why: <impact>; fix: <minimal concrete change>

**Consider**
- Low: `path/to/file.ts:123` <issue>; why: <impact>; fix: <minimal concrete change>

**Nits**
- Nit: `path/to/file.ts:123` <nit>

**Good**
- `path/to/file.ts:123` <what is good and why it helps>

**Questions**
- Q: <missing context needed to confirm correctness/safety>

**Verification**
- Manual: <3-6 concrete steps to validate>
- Automated: `npm test` / `npm run build` / `pytest` / <project-specific commands>
```

## Paste into $task-breaker (required in output.md)
At the end of `output.md`, include a section exactly titled `## Paste into $task-breaker` containing a single fenced block in `txt` format.

This block must be:
- Evidence-based from the PR/diff and your review findings (no guessing).
- Suitable to paste directly as a `$task-breaker` input prompt.
- Explicit about Unknowns (use `UNKNOWN`).

Template (fill in as much as you can; keep concise):

```txt
Title: <short, specific>

Goal
- <1-2 sentences outcome-focused>

Context
- PR/branch: <id or UNKNOWN>
- Area(s) touched: <paths/modules or UNKNOWN>
- Review summary: <1-3 bullets>

Scope
- In-scope:
  - <what must change to address findings>
- Out-of-scope:
  - <what should not be changed>
- Constraints:
  - Minimal diff
  - No behavior changes outside scope

Risk
- Proposed: L/M/H
- Rationale: <why>

Done when
- [ ] <acceptance criteria that are testable/checkable>
- [ ] Verification evidence captured (commands or manual steps)

Suggested reads
- <paths or UNKNOWN>

Verification notes
- Commands:
  - <cmd> -> <expected signal>
- Manual checks:
  - <step> -> <expected behavior>
```

## Quick Checklist (Last Pass)
- No new secrets; logs do not expose PII/tokens.
- AuthZ enforced server-side for sensitive actions.
- Input validation present at boundaries (API handlers, form submits).
- Error paths are correct; no swallowed exceptions.
- Lockfile matches dependency changes; no suspicious install scripts.
- No obvious perf pitfalls in hot paths (render loops, large transforms).
- Types are sound; runtime validation added where needed.
- Verification steps included for high-risk changes.

## Success criteria
This skill is done when:
- `.agents/_handoff/code-review/<RUN_ID>/output.md` exists and contains the completed review.
- If blocked, `.agents/_handoff/code-review/<RUN_ID>/questions.md` exists instead and clearly describes what is needed to proceed.
