# Skåne lineage wave — provisional inbox report

**Researcher:** Grok Bot, 26 Dec 2026.
**Status of this PR:** Provisional. Derek asked for the pull request to be opened immediately so a second validator can start. Every new finding below is graded **Provisional**, **Lead**, **Conflicted**, or **Rejected**. Nothing in this report is proposed as `Established`. Canonical files (`data/people/*.json`, `data/documents.json`, `data/warming-queue.md`, `evidence/**`) are not edited.
**Validation:** Scan re-reads are still in progress on this same branch. Later commits will correct any reading that does not hold.
**In-flight check:** `main` @ `bf31495`. Open PR #52 is Wave 16 Fink × Muggli and does not touch these Skåne rows. Queue row taken: `A-16` / `A-32` / `A-33` & `A-64` / `A-65` & `A-128` / `A-129`, specifically Västra Vram 1787 for `A-128`, Rörum 1793 for `A-129`, Färlöv household books for `A-130` / `A-131`, and the Maglehem Olseröd candidate for `A-33`.

Viewer links: `https://sok.riksarkivet.se/bildvisning/<Bild>`.

## Traceability status at PR opening

| Finding | Grade now | Traceability |
|---|---|---|
| `A-128` born 8 Apr 1787, bapt. 9 Apr 1787, Skättilljunga; parents Lars Pehrsson and Kjersti | Provisional | Scan read this session: Västra Vram C I:3, written page 335, `C0062914_00182`. Conflicts with Träne AI:4 `1787 8/7`. |
| `A-130` given name Israel, born 8 Dec 1803, Närke; smith | Provisional | Scan read: Färlöv A I:5, `C0059543_00269`. |
| `A-131` Ingrid Berg, born 3 Feb 1801, Ugerup, Köpinge | Provisional | Same Färlöv page, plus Köpinge A I:1 `C0060951_00218`. |
| Färlöv archive code `SE/LLA/13101` (repo currently cites `SE/LLA/13097`) | Provisional | DDSS volume rows for the 1828 marriage and 1834 death use `SE/LLA/13101`. Finding-aid page not re-fetched in the opening commit. Bild IDs already in the repo remain the stable image citations. |
| Israel × Karna Olasdotter, 9 Nov 1828 | Provisional | Scan read: `C0059542_00303`, page 532, entry **No. 7** (DDSS `Arsnr` 7). DDSS labels the volume **A I:4**, which matches the finding-aid note in the source wave; the scan header still needs a validator check. |
| Bengta born 25 Nov 1832 vs household book 26 Feb 1832 | Conflicted | Birth scan `C0059562` crop read; household book `C0059543_00269` reads `1832 26/2`. |
| Karna Olasdotter died 5 May 1834, Araslöv | Provisional | DDSS Döda `1148205` only. **No Bild ID** in the DDSS row. Death scan not cited. |
| Ingrid Berg daughter of Nils Berg and Ingar Persdotter | Provisional | Köpinge A I:1 `C0060951_00218` household read. Written page number on that image is **not** confirmed as 218 in this opening pass. |
| Nils Berg × Ingar Persdotter, 25 Nov 1795 | Lead | Source wave gave no Bild ID. `C0060982_00010` is 1794 and early 1795, not 25 November. Correct Bild ID still open. |
| Nils Berg born 13 Apr 1771, son of weaver Jöns Berg | Provisional | Köpinge C I:1 page 73, `C0060981_00090`, entry 2: born 13, bapt. 14, child Nils, father väfvare Jöns Berg in Ugerup. Month column is the next line to re-crop. Mother's given name Lead. |
| Nils Berg died 29 Apr 1835, Ugerup, age 64 | Provisional | Scan read: `C0060984_00164`. DDSS Döda `1069530` agrees. |
| Ingar/Ingrid Persdotter died 15 May 1829 | Provisional | DDSS Döda `1069284`, Bild `C0060984_00155`. Scan line not cleanly re-read in the opening pass. DDSS age 55 conflicts with household birth 19 Sep 1777 (age about 51–52). |
| `A-129` Albo Rörum ruled out | Provisional negative | Images `C0061787_00035`–`_00038` opened. Image 38 right begins 1794, so late 1793 is on image 38 left. Entry-by-entry November transcription still in progress. |
| Södra Rörum has no 1793 birth book | Lead | Source-wave finding-aid statement. Not re-checked against the finding aid in this opening commit. |
| Norra Rörum November 1793 | Lead | Images `C0068290_00083`–`_00085` opened. Image 85 right begins **1798**, so image 85 left (20 Nov, 28 Nov) is **not** November 1793. Image 84 right ends at a birth on 2 November; year of that November still needs the page heading confirmed. No Karna daughter of Truls born 7 Nov 1793 has been accepted. |
| Maglehem Anna Persdotter, married 20 Jun 1879, born about 1857 | Rejected as `A-33` | DDSS Vigsel `329732`, Maglehem C I:5 page 171, Bild `00109836_00174`. Index only; scan not read. Birth year about 1857 does not match `A-33`'s 2 Oct 1861. Do not attach Per Månsson. |

## Direct evidence

### 1. Ola Larsson (`A-128`) — birth book

**Västra Vrams kyrkoarkiv, C I:3, written page 335, Bild `C0062914_00182`.**
https://sok.riksarkivet.se/bildvisning/C0062914_00182

Left page heading `1787. Födde.` Entry read on the scan:

> Den 9. April döptes Lars Pehrs och Hustrun Kjersti i Sketteljunga Son Ola. Född d. 8 ejusdem. moderen 31 åhr gammal.

- Born **8 April 1787**, baptized **9 April 1787**.
- Father **Lars Pehrsson** (written `Lars Pehrs`).
- Mother **Kjersti** (the scan reads `Kjersti` / `Kjerstin`; the exact final letters should be confirmed by the validator).
- Mother's age **31**, so born about **1756**.
- Place **Sketteljunga** (Skättilljunga).

**Grade: Provisional.** One primary birth entry. It conflicts with Träne A I:4 page 95, which writes Ola as `1787 8/7`. The household-book July date stays on the record as the conflicting claim until the auditor decides. The paternal GEDCOM date 8 Jul 1787 matches the household book, not this birth entry.

Witness names on the source wave (Nils Eskelsson and others) were **not** re-read on this crop and are not adopted here.

Parents are proposed for `A-256` / `A-257` at **Provisional** only. No earlier generation is attached. The GEDCOM mother `Kjer Jonasdotter` is **not** confirmed; the birth entry gives the mother's given name only.

### 2. Färlöv household — Israel Israelsson and Ingrid Berg

**Färlövs kyrkoarkiv, A I:5, Bild `C0059543_00269`.**
https://sok.riksarkivet.se/bildvisning/C0059543_00269

Household lines read on the scan:

- `Smeddr Isr. Israelsson` `1803 8/12` `Nerike`
- `Hustru Ingrid Berg` `1801 3/2` `Ugerups` `Köpinge`, arrival `1834`
- `Dotter Maria` `1830 8/3`
- `D. Bengta` `1832 26/2`
- `S. Nils Peter` `1835 19/10`

**Grade: Provisional** for Israel's given name, birth date, birth province Närke (`Nerike`), occupation smith, and for Ingrid's surname Berg, birth date, and birthplace Ugerup, Köpinge. This is one household book. Johanna's 1837 birth already names `Smeden Israelsson` and `Hustru Ingrid`; the household book supplies the missing given name and Ingrid's surname.

Repo citations on `A-65`, `A-130`, and `A-131` currently say Färlöv is `SE/LLA/13097`. DDSS rows for this parish use **`SE/LLA/13101`**. Proposed correction: **Provisional**, pending the validator's finding-aid check. The Bild IDs `C0059562_00036` and `A0025484_00040` are unchanged.

### 3. Israel Israelsson's first marriage

**Bild `C0059542_00303`, written page 532, heading `Ingångne Äktenskap i Färlöf 1828`, entry No. 7.**
https://sok.riksarkivet.se/bildvisning/C0059542_00303

Scan reading:

> No. 7. ... Israel Israelsson, Araslöf Säteri, och Karna Olasdotter i Roalöf. Han är född 8/12 1803. Hon är född 24/6 1805. ... Fadern Åbo Ola Nilsson i Roalöf var närvarande, dels såsom Giftoman...

DDSS Vigsel `463706`: 9 Nov 1828, groom Israel Israelsson, born 1803-12-08, smedgesäll, Araslöf Säteri; bride Karna Olasdotter, born 1805-06-24, Roalöf; `Arsnr` 7; volume field `SE/LLA/13101/A I/4`; Bild `C0059542_00303`.

**Grade: Provisional.** The source wave called this entry No. 13. The scan and DDSS both say **No. 7**. Karna Olasdotter is Israel's wife in 1828. She is not Johanna's mother: Johanna (1837) and Nils Peter (1835) are recorded with mother Ingrid.

### 4. Bengta's birth — Conflicted

Birth crop, Färlöv C I:3, Bild series `C0059562`:

> 25 28 Bengta. Föräldrar: Smeden på Araslöf Israel Israelsson och Hustru Karna Olasdotter.

DDSS birth: Bengta, 1832-11-25, father Israel Israelsson, smed.

Household book `C0059543_00269` writes Bengta `1832 26/2`.

**Grade: Conflicted.** 25 November 1832 (birth book, baptized the 28th) versus 26 February 1832 (household book). This does not change the parent identification.

### 5. Karna Olasdotter's death — index only

DDSS Döda `1148205`: Färlöv, 1834-05-05, Karna Olasdotter, Araslöf, gift, age 28, cause nerf och rötfeber, husband Israelsson, smith. Volume `SE/LLA/13101/C I/2`, page `372 (342)`. **Bild ID is blank in the DDSS row.**

**Grade: Provisional.** Index only. Do not treat the death as scan-read.

### 6. Köpinge household — Ingrid Berg's parents

**Köpinge kyrkoarkiv, A I:1, Bild `C0060951_00218`.**
https://sok.riksarkivet.se/bildvisning/C0060951_00218

Household read on the scan:

- `Wäfvaren Nils Berg` `1771 13/4` `Ugerup`
- `H. Ingar Persdotter` `1777 19/9` `ibm`
- `S. Jöns` `1803 9/4`
- `Dr. Johan Peter` `1810 16/10`
- `Dot. Ingar` `1801 3/2` `ibm`
- `D. Maria` `1804 25/11`

**Grade: Provisional.** Daughter Ingar, born 3 Feb 1801, matches Ingrid Berg of the Färlöv household. Parents proposed: weaver **Nils Berg** (`A-262` candidate) and **Ingar Persdotter** (`A-263` candidate). The source wave called the written page 218; that page number is not confirmed on the image in this opening pass. Cite the Bild ID.

### 7. Nils Berg's birth and father

**Köpinge C I:1, written page 73, Bild `C0060981_00090`, entry 2.**
https://sok.riksarkivet.se/bildvisning/C0060981_00090

> Född 13, döpt 14. Son Nils. Föräldrar: Wäfvaren Jöns Berg och dess hustru ... i Ugerup.

**Grade: Provisional** for Jöns Berg as Nils's father. The month is the column still to be re-cropped; the household book gives Nils's birth as 13 April 1771, which fits born 13 / baptized 14. Mother's given name is **Lead** (patronymic Pehrsdotter partly visible; given name not read).

### 8. Nils Berg's death

**Köpinge C I:4, Bild `C0060984_00164`.**
https://sok.riksarkivet.se/bildvisning/C0060984_00164

> April 29 / begraf. 3 Maj. Lineväfvaren Nils Berg i Ugerup dog af förstoppning. 64.

DDSS Döda `1069530` agrees: 1835-04-29, line-väfvare, Ugerup, age 64, page 446.

**Grade: Provisional.**

### 9. Ingar Persdotter's death — not yet clean on the scan

DDSS Döda `1069284`: Köpinge, 1829-05-15, Ingrid Pehrsdotter, Ugerup, gift, age 55, nerffeber, husband Nils Berg, väfvare, page 428, Bild `C0060984_00155`.

**Grade: Provisional.** The opening scan crop did not yield a clean verbatim line. DDSS age 55 conflicts with the household birth date 19 Sep 1777. Hold the death date until the scan line is read.

### 10. 1795 marriage — Lead, Bild ID missing

The source wave reported Köpinge marriage on 25 Nov 1795 of Nils Berg and Ingar Pehrsdotter, without a Bild ID. Image `C0060982_00010` was opened: it shows `Wigde Åhr 1794` and the start of `1795`, entries dated in the early part of 1795. The 25 November entry is **not** on that image.

**Grade: Lead.** Do not cite `C0060982_00010` as the marriage image.

## Negative searches and ruled-out candidates

### Karna Trulsdotter (`A-129`)

Repo birth remains Provisional: 7 Nov 1793, Rörum, from Träne A I:4. No parents found.

**Albo Rörum, SE/LLA/13325/C I/1, Bild series `C0061787`.** Images 35–38 opened. Image 38 right page begins `Åhr 1794`, so November–December 1793 should be on image 38 left. A full November transcription is still in progress. **Provisional negative**, not closed.

**Södra Rörum, SE/LLA/13391.** Source wave: birth series begins 1795, so no 1793 birth book. **Lead** until the finding aid is re-checked. Not ruled out as a home parish.

**Norra Rörum, SE/LLA/13279/C I/2, Bild series `C0068290`.**

| Image | What this pass saw |
|---|---|
| `C0068290_00083` | 1794 births, including May. Not November 1793. |
| `C0068290_00084` | Page 140–141. Left page: August 1793. Right page ends with `d. 21 post Trinit.` and a child `Bengta, född d. 2 Novembr.` |
| `C0068290_00085` | Left page continues November (20 Nov, 28 Nov) and 2 December. Right page begins **1798**. The November on the left is therefore **not** November 1793. |

November 1793 in Norra Rörum is **not closed**. The year of the 2 November birth at the end of image 84 still needs the page heading confirmed, and the images between that point and the 1798 heading on image 85 have to be reconciled. **Lead.**

### Anna Persdotter (`A-33`)

DDSS Vigsel `329732`: Maglehem, 20 Jun 1879, bride Anna Persdotter, born about 1857, No. 4 Olseröd, father torpare Per Månsson present; groom Anders Bengtsson. Bild `00109836_00174`, Maglehem C I:5 page 171, `SE/LLA/13266`.

**Grade: Rejected** as the same woman as `A-33` (born 2 Oct 1861), on the index birth year. The marriage scan was not read. Do not attach Per Månsson as `A-66`. `A-33`'s parents remain unknown.

## What this PR does not change

- No canonical person file, warming-queue row, or evidence file is edited.
- No new Ahnentafel IDs are created. Proposed parents are named only in this report.
- The GEDCOM parents `Lars Pehrson` / `Kjer Jonasdotter` and the Andrarum chain above Karna stay quarantined.
- Israel's parents in Närke were not searched.

## Open loops

Proposed warming-queue entries. These are proposals only; the queue itself is not edited in this PR.

1. **`A-128` Ola Larsson — Provisional.** Auditor: compare Västra Vram C I:3 page 335, `C0062914_00182` (born 8 Apr 1787, bapt. 9 Apr 1787, parents Lars Pehrsson and Kjersti) with Träne A I:4 page 95 `1787 8/7`. If the April birth is accepted, update `A-128` and attach `A-256` Lars Pehrsson and `A-257` Kjersti at Provisional. Route: Riksarkivet SVAR, free.
2. **`A-256` / `A-257` — Lead.** Västra Vram marriages before April 1787 in C I:3, and Skättilljunga households in A I:1 (`C0062887`), at full resolution. Route: SVAR.
3. **`A-130` / `A-131` — Provisional.** Auditor: confirm Färlöv archive code `SE/LLA/13101` against the finding aid, and confirm the volume label of `C0059542_00303` (DDSS says A I:4). Then update given names, dates, and the archive code. Route: SVAR finding aid plus the Bild IDs above.
4. **Bengta, collateral of `A-130` — Conflicted.** Birth book 25 Nov 1832 versus household book 26 Feb 1832. Both citations are in this report.
5. **Karna Olasdotter death, 5 May 1834 — Provisional.** Find the Bild ID for Färlöv C I:2 page 372 (342) and read the death entry. DDSS `1148205` has no Bild ID.
6. **`A-262` / `A-263` candidates Nils Berg and Ingar Persdotter — Provisional.** Confirm the written page number of `C0060951_00218`. Find the Bild ID for the 25 Nov 1795 Köpinge marriage; `C0060982_00010` is not that page. Re-read `C0060984_00155` for the 15 May 1829 death and resolve age 55 versus birth 19 Sep 1777.
7. **Jöns Berg's wife — Lead.** Re-crop Köpinge C I:1 page 73, `C0060981_00090`, entry 2, for the month and the mother's given name.
8. **`A-129` Karna Trulsdotter — Lead.** Finish the November 1793 transcription of Albo Rörum `C0061787_00038` left page. Reconcile Norra Rörum `C0068290_00084`–`_00085` so the 2 November birth is assigned to the correct year, and read any intervening November 1793 entries. Re-check Södra Rörum SE/LLA/13391 finding aid for the first birth-book year. If all three birth books are negative, search Norra and Södra Rörum household books for Karna Trulsdotter born 7 Nov 1793.
9. **`A-33` Anna Persdotter — Lead.** Maglehem 1879 bride Anna, born about 1857, is Rejected as `A-33` on the DDSS birth year; read `00109836_00174` if the auditor wants the rejection on the scan. Parents still unknown. Continue Maglehem A I:11 Olseröd and the Sankt Olof Johan Persson route already in the queue.
10. **Israel Israelsson in Närke — Lead.** Birth 8 Dec 1803, province Närke. Parish unknown. Not searched this wave.
11. **Archive-code correction — Provisional.** `A-65`, `A-130`, and `A-131` cite Färlöv as `SE/LLA/13097`. Proposed replacement `SE/LLA/13101`. Validator should confirm on the Riksarkivet finding aid before the auditor edits canonical files.
