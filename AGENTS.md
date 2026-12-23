# AGENTS.md — Genealogy Research Charter & Multi-Agent Protocol

Every agent working in this repository — **Antigravity**, **Grok Bot**, **Muse**, **OpenClaw**, or any future coding/browsing agent — MUST follow these rules without exception.

---

## 1. Non-Negotiable Research Rules

1. **Never fabricate a person, date, place, relationship, or citation.** If the primary record is missing, leave the gap explicit and record the exact document needed to resolve it (`warmWith`).
2. **Search strictly backward by default (Ahnentafel).**
   - Proband = `A-1`; father of `A-n` = `A-(2n)`; mother of `A-n` = `A-(2n+1)`.
   - Record an ancestor's spouses and children (names and approximate years from the ancestor's own records) for household reconstruction and disambiguation, **but do not research children forward** unless explicitly assigned a collateral (`C-<n>`) brief.
   - If a sibling/child's record is consulted solely to recover a *parent's* maiden name or cemetery plot, cite it strictly as evidence for the parent.
3. **Grade every claim honestly:**
   - `Established` — corroborated by ≥1 primary contemporary record (vital certificate, census image, parish register, deed, probate, headstone photo).
   - `Provisional` — consistent secondary/indexed record or single primary record awaiting corroboration.
   - `Lead` — index snippet, transcription, Find a Grave memorial bio, or another user's online tree (WikiTree, FamilySearch Tree, Ancestry tree, Geneanet). **Never treat a tree or index alone as `Established`.**
   - `Conflicted` — two or more sources disagree; record both claims, exact URLs, and reasoning.
   - `Rejected` — disproven same-name candidate; keep logged in `conflicts` / notes so no future agent re-attaches them.
4. **Separate evidence tiers in every report:** clearly distinguish **Direct evidence** (quote verbatim + exact URL/archive ref), **Secondary / indexed**, **Interpretation**, and **Inference**.
5. **Stop at cold or low-confidence leaves.** Never attach a same-name person without corroborating links (spouse, children, dates, location, burial, or obituary). Mark terminal leaves `cold` or `low_confidence` and specify exact warming evidence needed.
6. **Protect living persons (Strict Privacy Rule).**
   - This site deploys publicly to `https://tree.nordg.ren` with living-person redaction enabled.
   - **Never commit** SSNs, phone numbers, email addresses, exact current street addresses, or private financial/medical details for any living person — not even in `research/inbox/` or notes.
   - For living persons, record only minimal identification (`living: true`, `status: "living"`).
7. **Prefer direct primary archives over general search engines.** Read [`research/archives-and-gotchas.md`](research/archives-and-gotchas.md) before starting any search wave. Respect rate limits and stop immediately on HTTP 429/403 or CAPTCHA/bot gates (never bypass CAPTCHAs or paywalls).

---

## 2. Multi-Agent GitHub Workflow (Single-Writer Canonical State)

To allow **Grok Bot**, **Muse**, **OpenClaw**, and **Antigravity** to run in parallel without merge conflicts or unverified edits:

### Canonical vs. Inbox Ownership
- **Canonical files (Orchestrator / Maintainer only):**
  - `data/people/*.json`
  - `data/documents.json`
  - `data/warming-queue.md`
  - `evidence/**`
- **External Research Agents (Grok Bot, Muse, OpenClaw):**
  - **Do NOT directly edit `data/people/*.json` or `evidence/**`.**
  - Always create a fresh branch: `research/<agent>-w<wave>-<branch-slug>` (e.g., `research/openclaw-w1-paternal-nordgren`).
  - Read your assigned brief in `research/briefs/` and check `data/people/` + `data/people-notes/` for current state and already-excluded false matches.
  - Write your structured report to:
    `research/inbox/<agent>-w<wave>-<branch-slug>/report.md`
  - Save any verified full-resolution downloaded record images/PDFs to:
    `research/inbox/<agent>-w<wave>-<branch-slug>/media/A<n>-<short-slug>.<ext>`
  - **Verify every downloaded image** before committing (confirm it is a valid image/PDF, NOT a 4 KB HTML error or login page).
  - If you find an interesting or funny human-interest story, include a `## Stories` section in your report (with source URL) so it can be promoted to `data/stories/`.
  - Open a Pull Request targeting `main` with a brief summary of claims found, conflicts caught, and media attached.

### Audit & Merge Step (Orchestrator / Antigravity)
Before merging any `research/inbox/` PR into canonical files:
1. Verify every `Established` claim has a primary source URL/citation and verbatim quote.
2. Verify every file in `media/` is a real image/PDF (not HTML/thumbnail/duplicate), move verified files into `evidence/<category>/A<n>-<slug>.<ext>`, push them to S3 (`npm run evidence:push`), and drop raw binary copies from git so the repo stays lean.
3. Update `data/people/A-<n>.json`, `data/documents.json`, and `data/warming-queue.md`.
4. Run `npm run validate` (must exit 0 with zero PII leaks or broken links).
5. Regenerate GEDCOM (`npm run gedcom`) and redeploy (`npm run deploy`).

---

## 3. Useful Local Commands

```bash
# View ASCII pedigree tree and open/ready research targets
npm run tk -- tree
npm run tk -- ready
npm run tk -- list
npm run tk -- show A-1

# Add append-only note or comms message (safe for concurrent agents)
npm run tk -- note A-4 --from=antigravity --kind=finding "Found 1950 Census entry..."
npm run tk -- post --ch=leads --from=antigravity --ref=A-4 "Check parish register..."

# Validate invariants, image integrity, and living-person privacy
npm run validate

# Export GEDCOM 5.5.1 (full local vs. living-redacted public)
npm run gedcom
npm run gedcom:public
```

> **Shell quoting gotcha:** Always use **single quotes** (or a Node script) when passing strings containing `$` to `tk.mjs` so bash/zsh does not expand `$1`.
