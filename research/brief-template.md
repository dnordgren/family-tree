# Research Brief Template (GitHub PR Handoff)

Copy this template into `research/briefs/wave-<N>-<branch-slug>.md` when assigning a branch to **Grok Bot**, **Muse**, **OpenClaw**, or an **Antigravity** subagent.

---

```markdown
# Wave <N> Research Brief — <Branch / Surname / Region>

- **Assigned Agent:** <grokbot | muse | openclaw | antigravity>
- **Git Branch:** `research/<agent>-w<N>-<branch-slug>`
- **Output Folder:** `research/inbox/<agent>-w<N>-<branch-slug>/`
- **Target IDs:** `<A-4, A-5, A-8, A-9>`

## Mandatory Pre-Read
1. Read [`AGENTS.md`](../../AGENTS.md) (all rules are non-negotiable).
2. Read [`research/archives-and-gotchas.md`](../archives-and-gotchas.md).
3. Inspect existing records in `data/people/<ID>.json` and `data/people-notes/<ID>/`.

## Known Facts (Current Baseline)
- `<A-4>`: <Name, approx dates, known spouse/children, locations>
- `<A-5>`: <Name, maiden name if known, approx dates, locations>

## Do NOT Conflate With (Already Excluded Candidates)
- <List any same-name false matches already ruled out, or "None yet">

## Priority Research Tasks
1. <Direct primary archive task #1 — e.g., NARA 1950 Census / FamilySearch / State Archive>
2. <Direct primary archive task #2 — e.g., Find a Grave memorial + "Other" photos / Obituary>
3. <Push 1 generation backward if high-confidence parent names emerge>

## Deliverable Checklist (Open a PR to `main`)
- [ ] **Do NOT edit** canonical `data/people/*.json` or `evidence/**` directly.
- [ ] Write full sourced report to `research/inbox/<agent>-w<N>-<branch-slug>/report.md` covering:
  - Structured ancestor fields (full name & variants, birth, death, burial, occupations, residences/events, marriages, children listed only, parents, conflicts caught).
  - Explicit **Claim Grade** (`Established`, `Provisional`, `Lead`, `Conflicted`, `Rejected`) for every fact.
  - **Direct evidence** (verbatim quotes + exact URLs) separated from **Secondary/Indexed** and **Inference**.
  - Exact **Warming Evidence Needed** for any unresolved gap or terminal leaf.
  - Optional `## Stories` section for interesting/funny anecdotes with source citations.
- [ ] Save verified full-res images/PDFs to `research/inbox/<agent>-w<N>-<branch-slug>/media/A<n>-<short-slug>.<ext>` (confirm every file is a valid image/PDF, NOT an HTML block page).
- [ ] Zero PII for living persons (no SSNs, phones, emails, or exact current street addresses).
- [ ] Open PR targeting `main` summarizing findings, conflicts, and attached media.
```
