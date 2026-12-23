# Wave 1 Research Brief — Paternal Brinkman Line (Minnesota)

- **Suggested Agent:** `grokbot` (or `openclaw` / `antigravity`)
- **Git Branch:** `research/<agent>-w1-brinkman-mn`
- **Output Folder:** `research/inbox/<agent>-w1-brinkman-mn/`
- **Target IDs:** `A-10` (Tom Brinkman) → discover `A-20`, `A-21`

> **CRITICAL PRIVACY RULE:** `A-11` (**Ruth Brinkman**) and `A-5` (**Barbara Nordgren**) are **LIVING**. Do NOT search for or record private details (birthdate, current address, phone, email) for Ruth or Barbara. Mention Ruth strictly as Tom's spouse where cited in Tom's public obituary/records.

## Mandatory Pre-Read
1. Read [`AGENTS.md`](../../AGENTS.md) — all rules are non-negotiable.
2. Read [`research/archives-and-gotchas.md`](../archives-and-gotchas.md) and [`research/resources.md`](../resources.md).
3. Inspect `data/people/A-10.json`.

## Known Facts (Baseline)
- **`A-10` Tom Brinkman** (likely Thomas Brinkman; **deceased**).
- Spouse: **Ruth Brinkman** (`A-11`, living).
- Daughter: **Barbara Nordgren (née Brinkman)** (`A-5`, living; married Daniel Nordgren).
- Geographic anchor: **Minnesota**.

## Priority Research Tasks
1. **Minnesota Obituary & Find a Grave:** Search MN funeral homes, Legacy.com, **Minnesota Digital Newspaper Hub** (`newspapers.mnhs.org`), and **Find a Grave** (`locationId=state_25` for Minnesota) for **Tom / Thomas Brinkman** survived by wife **Ruth** and daughter **Barbara (Dan/Daniel) Nordgren**.
2. **Official Minnesota Indexes (Free):**
   - **MNHS People Records Search** (`people.mnhs.org`) — MN births (1900–1934), MN deaths (1904–2001, includes mother's maiden name!).
   - **MOMS** (`moms.mn.gov`) — Minnesota Official Marriage System (confirm marriage date/county without publishing Ruth's private birthdate).
3. **1950 U.S. Census & FamilySearch:** Locate Tom/Thomas Brinkman's childhood household in the **NARA 1950 Census API** (`1950census.archives.gov/api/search?state=MN&name=Brinkman`) and FamilySearch to establish his parents (**`A-20`**, **`A-21`**) and birth date/place.
4. **Save Verified Scans:** Save any verified primary scans (1950 census IIIF crop, headstone photo, historic newspaper clipping) into `media/A10-...`.

## Deliverable Checklist (Open PR to `main`)
- [ ] Do NOT directly edit `data/people/*.json` or `evidence/**`.
- [ ] Write full report to `research/inbox/<agent>-w1-brinkman-mn/report.md` with explicit Claim Grades, verbatim quotes + URLs, rejected false matches, and `warmWith` gaps.
- [ ] Strict living-person check: ZERO birthdates/addresses/contact info for `A-11` Ruth or `A-5` Barbara.
- [ ] Include a `## Stories` section for any interesting occupations, military service, or local history.
