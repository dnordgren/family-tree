# Wave 1 Research Brief — Maternal Tussing / Harker Line (Nebraska Lead)

- **Suggested Agent:** `openclaw` (or `muse` / `grokbot`)
- **Git Branch:** `research/<agent>-w1-tussing-harker-ne`
- **Output Folder:** `research/inbox/<agent>-w1-tussing-harker-ne/`
- **Target IDs:** `A-14` (Gerald Tussing), `A-15` (Jean Tussing, née Harker) → discover `A-28..A-31`

> **PRIVACY FIRST:** Living vs. deceased status for `A-14` Gerald Tussing and `A-15` Jean Harker Tussing is **not yet confirmed**. Step 1 MUST verify whether either or both have public death records/obituaries. If either is still living, do NOT record private details for that living individual (you may still trace their deceased parents backward once confirmed via public historical records).

## Mandatory Pre-Read
1. Read [`AGENTS.md`](../../AGENTS.md) — all rules are non-negotiable.
2. Read [`research/archives-and-gotchas.md`](../archives-and-gotchas.md) and [`research/resources.md`](../resources.md).
3. Inspect `data/people/A-14.json` and `data/people/A-15.json`.

## Known Facts (Baseline)
- **`A-14` Gerald Tussing** & **`A-15` Jean Tussing (née Harker)**.
- Daughter: **Kerin Peterson (née Tussing)** (`A-7`, living) — married **Doug Peterson** (`A-6`, living) in **Nebraska**.
- Note: **Tussing + Harker** in Nebraska is a super distinctive surname pair — high signal for rapid disambiguation!

## Priority Research Tasks
1. **Verify Vital Status & Disambiguate:** Search Nebraska obituaries, funeral homes, **Nebraska Newspapers** (`nebnewspapers.unl.edu`), and **Find a Grave** (`locationId=state_29` for Nebraska) for **Gerald Tussing** and **Jean (Harker) Tussing** (corroborate via daughter Kerin / spouse pair).
2. **1950 U.S. Census & Earlier Censuses:** Query the free **NARA 1950 Census API** (`1950census.archives.gov/api/search?state=NE&name=Tussing` and `name=Harker`) and FamilySearch to identify Gerald's parents (**`A-28`**, **`A-29`**) and Jean Harker's parents (**`A-30`**, **`A-31`**).
3. **Newspaper Clippings & Engagement/Marriage Notices:** Check Nebraska historic newspapers and Internet Archive for Gerald Tussing & Jean Harker marriage notices or Tussing/Harker family histories.
4. **Save Verified Scans:** Save verified full-res images for confirmed-deceased ancestors into `media/A14-...` / `A15-...` / `A28-...` (confirm non-HTML via `file`).

## Deliverable Checklist (Open PR to `main`)
- [ ] Do NOT directly edit `data/people/*.json` or `evidence/**`.
- [ ] Write full report to `research/inbox/<agent>-w1-tussing-harker-ne/report.md` with Claim Grades, verbatim quotes + URLs, vital-status confirmation, and `warmWith` items.
- [ ] Zero PII for any living person (`A-6`, `A-7`, or `A-14`/`A-15` if living).
- [ ] Include a `## Stories` section for any interesting discoveries.
