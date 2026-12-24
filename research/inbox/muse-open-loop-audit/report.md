# Open-loop audit — Waves 1–2 / Sessions 1–10 (24 Dec 2026)

Owner-commissioned audit of every Muse family-tree session (14 chats, incl. archived),
cross-checked against `main` @ ca5268e after PRs #29 and #30 were integrated.

## Method
Four parallel readers inventoried every open loop in the session chats (unresolved
conflicts, unopened records/images, documented negatives, leads, skipped checks,
auditor calls, family-only questions, unplaced orders). Each item was then checked
against current canonical state: `data/people/*.json`, `data/warming-queue.md`,
`research/inbox/audit-21-28.md`, and open PRs.

## Findings
- At audit time the warming queue had not been reconciled since the Sessions 1–6
  integration; PRs #29/#30 have since integrated Sessions 7–10 and refreshed most rows.
- After that integration, the items in this PR's warming-queue addendum remained
  uncaptured, including one line with **no queue row at all** (A-8/A-9, Daniel's
  siblings / Ode, PR #22) and several items that existed only in chat summaries or
  browser-task handoffs (Bush marriage-date conflict, Wilzue × Lizzie marriage route,
  Helen Mattson decision, unopened SHSND marriage records, DOC-005 flag).
- Items in flight in PRs #31, #32, #33, Session 11, and the Sweden follow-on digs
  were deliberately NOT re-proposed.

## This PR
1. `data/warming-queue.md` — new A-8/A-9 row; addendum of residual open loops grouped
   by existing row; new "Questions for family" section; housekeeping note.
2. `AGENTS.md` — Open-Loop Capture Rule, In-Flight Check, and Auditor's Queue
   Reconciliation, codifying the process whose absence caused the stranding.

No canonical people files or evidence were edited. Grades in the addendum are the
reporting sessions' grades, unchanged.

---

## Auditor Verification & Corrections (24 Dec 2026)

Reviewed PR #34 against `main` @ `ae27d10` (after PRs #31, #32, and #33 were integrated):

1. **`AGENTS.md` additions accepted as written:** Open-Loop Capture Rule, In-Flight Check, and Auditor's Queue Reconciliation cleanly codify queue ownership and reconciliation.
2. **Reconciled `data/warming-queue.md` against PRs #30 & #32:**
   - **`A-8`/`A-9` row:** Updated wording to reflect that `data/people/A-9.json` already carries the PR #30 stepchild distinction for Linda & Mark Ode (relationship classes remain Provisional pending primary birth/marriage records).
   - **Padgett addendum:** Struck two items superseded by PR #32 (`A-71` Louisa Martin is already attached, 1900 Salem scan read, and `Melburn Martin` queued in the Padgett row; 1860 Bush × Gates marriage-date conflict was resolved on scan `939Z-YR9Y-QQ` to `18 Jun 1860`, signing line `18 Jan 1863`). Kept Beaver Dam, Dodge Co., WI check.
   - **Housekeeping (`DOC-001`–`DOC-008`):** Verified all 8 evidence binaries exist in `s3://tree-nordg-ren/evidence/` (`npm run evidence:pull` restores them on fresh clones; `.gitignore` intentionally excludes `evidence/**/*` from git). Clarified the housekeeping note accordingly.
3. **Remaining addendum items & Questions for family:** Verified against `main` — all remaining residual open loops (Spoden/Fink/Muggli, Ahlschwede/Whitson, Mattson, Nordgren, Tussing, Brinkman, Peterson) and the 6 `[family: Daniel]` questions are accurately captured.
