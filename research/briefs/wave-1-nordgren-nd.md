# Wave 1 Research Brief — Paternal Nordgren Line (North Dakota)

- **Suggested Agent:** `openclaw` (or `grokbot` / `antigravity`)
- **Git Branch:** `research/<agent>-w1-nordgren-nd`
- **Output Folder:** `research/inbox/<agent>-w1-nordgren-nd/`
- **Target IDs:** `A-8` (Donald Nordgren), `A-9` (Bernadine Nordgren) → discover `A-16..A-19`

## Mandatory Pre-Read
1. Read [`AGENTS.md`](../../AGENTS.md) — all rules are non-negotiable.
2. Read [`research/archives-and-gotchas.md`](../archives-and-gotchas.md) and [`research/resources.md`](../resources.md).
3. Inspect `data/people/A-8.json` and `data/people/A-9.json`.

## Known Facts (Baseline)
- **`A-8` Donald Nordgren** (deceased) & **`A-9` Bernadine Nordgren** (deceased, maiden name unknown).
- Geographic anchor: **North Dakota**.
- Known child: **Daniel Nordgren** (`A-4`, living — do NOT record private living details for Daniel or his children).

## Do NOT Conflate With
- Any Donald Nordgren whose spouse is NOT named Bernadine (or whose timeline/state contradicts North Dakota + son Daniel). Log rejected candidates in your report so future waves skip them.

## Priority Research Tasks
1. **Obituaries & ND Death Index:** Search the free **ND Dept. of Health Public Death Index** (`apps.nd.gov/doh/certificates/deathCertSearch.htm`), funeral home/Legacy obituaries, and **Find a Grave** (`locationId=state_36` for North Dakota) for **Donald Nordgren** and **Bernadine Nordgren** (verify son Daniel as corroboration).
2. **Recover Bernadine's Maiden Name (`A-9`):** Extract maiden name, birth date/place, death date/place, marriage date/place, burial cemetery, and parents' names (`A-18`, `A-19`) from obituaries, headstones, or FamilySearch records.
3. **1950 U.S. Census & Pre-1950 Censuses:** Query the free **NARA 1950 Census API** (`1950census.archives.gov/api/search?state=ND&name=Nordgren`) and FamilySearch for Donald Nordgren and Bernadine's parents; save verified IIIF census crops or headstone/obit scans into `media/` with `A8-` / `A9-` prefixes.
4. **Push 1 Generation Backward (`A-16`..`A-19`):** Only if corroborated by primary records (census household, obit, vital index), record Donald's parents (`A-16`, `A-17`) and Bernadine's parents (`A-18`, `A-19`), noting any Scandinavian/Nordic immigration clues for Wave 2.

## Deliverable Checklist (Open PR to `main`)
- [ ] Do NOT directly edit `data/people/*.json` or `evidence/**`.
- [ ] Write full report to `research/inbox/<agent>-w1-nordgren-nd/report.md` with explicit Claim Grades (`Established`/`Provisional`/`Lead`/`Conflicted`/`Rejected`), Direct vs. Secondary vs. Inference sections, exact URLs + verbatim quotes, and `warmWith` items for any gaps.
- [ ] Save verified full-res images to `research/inbox/<agent>-w1-nordgren-nd/media/A8-...` / `A9-...` (confirm non-HTML via `file`).
- [ ] Zero living-person PII (keep `A-4` Daniel minimal).
- [ ] Include a `## Stories` section if any colorful biography/newspaper anecdotes surface.
