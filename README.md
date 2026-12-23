# Nordgren Family Tree (`tree.nordg.ren`)

A rigorously sourced, git-backed family history repository and static website deployed to AWS S3 + CloudFront at **`https://tree.nordg.ren`**.

## Quick Start

1. **Bootstrap your known family info:** Fill out [`SEED.md`](SEED.md) (and drop any old photos, notes, or documents into `inbox/seed-docs/`).
2. **Read the agent rules:** See [`AGENTS.md`](AGENTS.md) for the research charter, claim grading rubric, living-person privacy policy, and GitHub PR workflow for external agents (Grok Bot, Muse, OpenClaw).
3. **Track & validate locally:**
   ```bash
   npm run tk -- tree
   npm run tk -- ready
   npm run validate
   npm run gedcom
   ```
4. **Provision & deploy `tree.nordg.ren` (AWS CLI, account `354450307824`):**
   ```bash
   npm run provision   # One-time S3 + CloudFront + ACM setup (prints Cloudflare CNAMEs)
   npm run deploy      # Validates, builds (--public), syncs to S3, invalidates CloudFront
   ```

## Directory Layout

| Path | Purpose |
| :--- | :--- |
| `AGENTS.md` | Non-negotiable research rules, claim grading, and multi-agent GitHub PR protocol |
| `SEED.md` | Starting family knowledge entered by the maintainer |
| `data/people/` | Canonical person records (`A-<n>.json` Ahnentafel ancestors + optional `C-<n>.json` collaterals) |
| `data/people-notes/` | Append-only research notes per person (conflict-free across agents) |
| `data/documents.json` | Document metadata, archival citations, transcriptions & English translations |
| `data/stories/` | Narrative vignettes and interesting/funny family stories |
| `data/warming-queue.md` | Prioritized brick walls and the exact records needed to solve them |
| `evidence/` | Verified full-res primary record scans, named with `A<n>-` prefixes |
| `research/briefs/` | Scoped research assignments for Antigravity, Grok Bot, Muse, and OpenClaw |
| `research/inbox/` | Raw PR submissions and downloaded scans awaiting audit & merge |
| `research/archives-and-gotchas.md` | Direct archive APIs and hard-won regional search gotchas |
| `scripts/` | Local tracker (`tk.mjs`), Playwright fetcher (`web.mjs`), validator, GEDCOM exporter, AWS scripts |
| `export/` | Generated GEDCOM (`family.ged`) and compiled data exports |
| `site/` | Static web viewer (Vite + React + TypeScript, Phase 2) |
