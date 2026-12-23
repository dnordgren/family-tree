# Wave 1 Research Brief — Maternal Peterson Line (Nebraska Lead)

- **Suggested Agent:** `muse` (or `grokbot` / `openclaw`)
- **Git Branch:** `research/<agent>-w1-peterson-ne`
- **Output Folder:** `research/inbox/<agent>-w1-peterson-ne/`
- **Target IDs:** `A-12` (David Peterson), `A-13` (Hazel Peterson) → discover `A-24..A-27`

> **PRIVACY FIRST:** Living vs. deceased status for `A-12` David Peterson and `A-13` Hazel Peterson is **not yet confirmed**. Step 1 MUST verify whether either or both have public death records/obituaries. If either is still living, stop researching private details for that living individual and record only minimal safe facts.

## Mandatory Pre-Read
1. Read [`AGENTS.md`](../../AGENTS.md) — all rules are non-negotiable.
2. Read [`research/archives-and-gotchas.md`](../archives-and-gotchas.md) and [`research/resources.md`](../resources.md).
3. Inspect `data/people/A-12.json` and `data/people/A-13.json`.

## Known Facts (Baseline)
- **`A-12` David Peterson** & **`A-13` Hazel Peterson** (maiden name unknown).
- Son: **Doug (Douglas) Peterson** (`A-6`, living) — married **Kerin Tussing** (`A-7`, living) in **Nebraska**.
- Note: "David Peterson" is a common name! **Require corroborating links** (spouse **Hazel**, son **Doug/Douglas**, or Nebraska location) before attaching ANY candidate!

## Priority Research Tasks
1. **Verify Vital Status & Disambiguate:** Search Nebraska obituaries (Legacy, funeral homes, Omaha/Lincoln/greater NE papers) and **Find a Grave** (`locationId=state_29` for Nebraska) for **David Peterson** paired with **Hazel** (and/or son Doug/Douglas Peterson).
2. **Recover Hazel's Maiden Name (`A-13`):** If deceased, recover full dates, burial place, Hazel's maiden name, and parents' names from obituaries, marriage notices (e.g. `nebnewspapers.unl.edu`), or FamilySearch.
3. **1950 U.S. Census & FamilySearch:** Once exact Nebraska county/town and approximate birth years are anchored, query NARA 1950 Census API and FamilySearch to push backward to **`A-24..A-27`** (only if deceased & corroborated).
4. **Log Rejected Candidates:** Because "David Peterson" has many homonyms, explicitly list disproven candidates so future agents don't re-investigate them.

## Deliverable Checklist (Open PR to `main`)
- [ ] Do NOT directly edit `data/people/*.json` or `evidence/**`.
- [ ] Write full report to `research/inbox/<agent>-w1-peterson-ne/report.md` with Claim Grades, verbatim quotes + URLs, vital-status confirmation, and `warmWith` items.
- [ ] Save verified primary scans for confirmed-deceased individuals into `media/A12-...` / `A13-...`.
- [ ] Zero PII for any living person (`A-6`, `A-7`, or `A-12`/`A-13` if living).
