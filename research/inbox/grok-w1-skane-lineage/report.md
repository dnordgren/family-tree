# Skåne lineage wave — provisional inbox report

**Researcher:** Grok Bot, 26 Dec 2026.
**Status of this PR:** Provisional. Canonical files (`data/people/*.json`, `data/documents.json`, `data/warming-queue.md`, `evidence/**`) are not edited. Every new finding is graded **Provisional**, **Lead**, **Conflicted**, or **Rejected**. Nothing is proposed as `Established`.
**Validation pass:** This commit corrects citations that the opening report got wrong or left open. Scan reading was stopped before every line could be re-cropped. Each section below states what was read on the scan and what still needs the validator.
**In-flight check:** `main` @ `bf31495`. Open PR #52 is Wave 16 Fink × Muggli and does not touch these Skåne rows. Queue row taken: `A-16` / `A-32` / `A-33` & `A-64` / `A-65` & `A-128` / `A-129`, specifically Västra Vram 1787 for `A-128`, Rörum 1793 for `A-129`, Färlöv household books for `A-130` / `A-131`, and the Maglehem Olseröd candidate for `A-33`.

Viewer links: `https://sok.riksarkivet.se/bildvisning/<Bild>`.

## Traceability status after this correction

| Finding | Grade now | Traceability |
|---|---|---|
| `A-128` born 8 Apr 1787, bapt. 9 Apr 1787, Skättilljunga; parents Lars Pehrsson and Kjersti | Provisional | Västra Vram C I:3, written page 335, `C0062914_00182`. Conflicts with Träne AI:4 `1787 8/7`. |
| `A-130` Israel Israelsson, smith, born 8 Dec 1803, Närke | Provisional | Färlöv A I:5, `C0059543_00269`. Title card `C0059543_00001` reads `SE/LLA/13101/A I/5`, Färlövs kyrkoarkiv, 1831–1836. |
| `A-131` Ingrid Berg, born 3 Feb 1801, Ugerup, Köpinge | Provisional | Same Färlöv page, plus Köpinge A I:1 `C0060951_00218`. |
| Färlöv archive code `SE/LLA/13101` | Provisional | Title cards for A I:5 and A I:4 both print `SE/LLA/13101`. Repo currently cites `SE/LLA/13097` on `A-65`, `A-130`, and `A-131`. |
| Israel × Karna Olasdotter, 9 Nov 1828, entry No. 7 | Provisional | `C0059542_00303`, page 532. Title card `C0059542_00001` reads `SE/LLA/13101/A I/4`, 1816–1831. |
| Bengta born 25 Nov 1832 vs household book 26 Feb 1832 | Conflicted | Birth crop versus household book `C0059543_00269` `1832 26/2`. |
| Karna Olasdotter died 5 May 1834 | Provisional | DDSS Döda `1148205`. Candidate Bild `C0059561_00224`. Death line was not re-read in this closing pass. Page number is Conflicted: earlier pass said written page 372; this pass saw `348` on the right page of that image. |
| Ingrid Berg daughter of Nils Berg and Ingar Persdotter | Provisional | Köpinge A I:1 `C0060951_00218`. Written page number still unconfirmed on the image. |
| Nils Berg × Ingar Persdotter, 25 Nov 1795 | Lead | Opening pass: `C0060982_00010` shows 1794 and early 1795. A later pass reported the 25 November entry on that same Bild. This closing pass did not re-read the image. Validator should read `C0060982_00010` before any upgrade. |
| Nils Berg born 13 Apr 1771, son of weaver Jöns Berg | Provisional | **Corrected citation:** Köpinge C I:1, Bild `C0060981_00088`, written pages 70–71. The opening citation `C0060981_00090` / page 73 is withdrawn. Mother's given name remains Lead. |
| Nils Berg died 29 Apr 1835, age 64 | Provisional | `C0060984_00164`. Written pages **446** (left) and **447** (right) confirmed on the image. |
| Ingar Persdotter died 15 May 1829 | Provisional | DDSS `1069284`, Bild `C0060984_00155`. Both page headings read `Döde År 1829`. Verbatim death line was not re-read in this closing pass. DDSS age 55 conflicts with household birth 19 Sep 1777. |
| `A-129` Albo Rörum | Provisional negative | Images `C0061787_00035`–`_00038` opened. November 1793 transcription still unfinished. |
| Södra Rörum no 1793 birth book | Lead | Finding-aid statement from the source wave. Not re-checked in this closing pass. |
| Norra Rörum November 1793 | Lead | `C0068290_00083`–`_00085` opened. Not closed. |
| Maglehem Anna Persdotter, married 20 Jun 1879, born about 1857 | Rejected as `A-33` | DDSS Vigsel `329732`, Bild `00109836_00174`. Index only. Do not attach Per Månsson. |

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

**Grade: Provisional.** One primary birth entry. It conflicts with Träne A I:4 page 95, which writes Ola as `1787 8/7`. The household-book July date stays on the record as the conflicting claim until the auditor decides.

Witness names on the source wave were not re-read and are not adopted. Parents are proposed for `A-256` / `A-257` at **Provisional** only. The GEDCOM mother `Kjer Jonasdotter` is not confirmed; the birth entry gives the mother's given name only.

### 2. Färlöv household — Israel Israelsson and Ingrid Berg

**Färlövs kyrkoarkiv, A I:5, Bild `C0059543_00269`.**
https://sok.riksarkivet.se/bildvisning/C0059543_00269

Title card Bild `C0059543_00001`:
https://sok.riksarkivet.se/bildvisning/C0059543_00001

> SE/LLA/13101/A I/5
> C0059543
> FÄRLÖVS KYRKARKIV
> Husförhörslängder
> 1831 - 1836
> A I:5

Household lines read on the scan in the opening pass:

- `Smeddr Isr. Israelsson` `1803 8/12` `Nerike`
- `Hustru Ingrid Berg` `1801 3/2` `Ugerups` `Köpinge`, arrival `1834`
- `Dotter Maria` `1830 8/3`
- `D. Bengta` `1832 26/2`
- `S. Nils Peter` `1835 19/10`

**Grade: Provisional** for Israel's given name, birth date, birth province Närke (`Nerike`), occupation smith, and for Ingrid's surname Berg, birth date, and birthplace Ugerup, Köpinge. Johanna's 1837 birth already names `Smeden Israelsson` and `Hustru Ingrid`; the household book supplies the missing given name and Ingrid's surname.

The written page number of `C0059543_00269` was not reconfirmed in this closing pass. Cite the Bild ID.

### 3. Israel Israelsson's first marriage

**Bild `C0059542_00303`, written page 532, heading `Ingångne Äktenskap i Färlöf 1828`, entry No. 7.**
https://sok.riksarkivet.se/bildvisning/C0059542_00303

Title card Bild `C0059542_00001`:
https://sok.riksarkivet.se/bildvisning/C0059542_00001

> SE/LLA/13101/A I/4
> C0059542
> FÄRLÖVS KYRKARKIV
> Husförhörslängder
> 1816 - 1831
> A I:4

The marriage register is bound in the household-examination volume A I:4. Scan reading from the opening pass:

> No. 7. ... Israel Israelsson, Araslöf Säteri, och Karna Olasdotter i Roalöf. Han är född 8/12 1803. Hon är född 24/6 1805. ... Fadern Åbo Ola Nilsson i Roalöf var närvarande, dels såsom Giftoman...

DDSS Vigsel `463706`: 9 Nov 1828, groom Israel Israelsson, born 1803-12-08, smedgesäll, Araslöf Säteri; bride Karna Olasdotter, born 1805-06-24, Roalöf; `Arsnr` 7; volume field `SE/LLA/13101/A I/4`; Bild `C0059542_00303`.

**Grade: Provisional.** The source wave called this entry No. 13. The scan and DDSS both say **No. 7**. Karna Olasdotter is Israel's wife in 1828. She is not Johanna's mother: Johanna (1837) and Nils Peter (1835) are recorded with mother Ingrid.

### 4. Bengta's birth — Conflicted

Birth crop, Färlöv C I:3, Bild series `C0059562`:

> 25 28 Bengta. Föräldrar: Smeden på Araslöf Israel Israelsson och Hustru Karna Olasdotter.

DDSS birth: Bengta, 1832-11-25, father Israel Israelsson, smed.

Household book `C0059543_00269` writes Bengta `1832 26/2`.

**Grade: Conflicted.** 25 November 1832 (birth book, baptized the 28th) versus 26 February 1832 (household book). This does not change the parent identification. The exact Bild sequence number inside `C0059562` should be confirmed by the validator against the media crop `bengta-birth-1832.jpg`.

### 5. Karna Olasdotter's death

DDSS Döda `1148205`: Färlöv, 1834-05-05, Karna Olasdotter, Araslöf, gift, age 28, cause nerf och rötfeber, husband Israelsson, smith. Volume `SE/LLA/13101/C I/2`, page `372 (342)`. **Bild ID is blank in the DDSS row.**

Candidate scan: Bild `C0059561_00224`.
https://sok.riksarkivet.se/bildvisning/C0059561_00224

This closing pass saw the page number **348** on the right page of that image. An earlier validation pass cited written page 372. The death line itself was not re-read in this closing pass.

**Grade: Provisional** for the DDSS death index. **Conflicted** for the written page number. Do not treat the death as scan-confirmed until the validator reads the 5 May 1834 line on `C0059561_00224` or finds the correct Bild for page 372.

Media: `media/karna-olasdotter-death-1834.jpg` is the full candidate page `C0059561_00224`, checked as a real JPEG.

### 6. Köpinge household — Ingrid Berg's parents

**Köpinge kyrkoarkiv, A I:1, Bild `C0060951_00218`.**
https://sok.riksarkivet.se/bildvisning/C0060951_00218

Household read on the scan in the opening pass:

- `Wäfvaren Nils Berg` `1771 13/4` `Ugerup`
- `H. Ingar Persdotter` `1777 19/9` `ibm`
- `S. Jöns` `1803 9/4`
- `Dr. Johan Peter` `1810 16/10`
- `Dot. Ingar` `1801 3/2` `ibm`
- `D. Maria` `1804 25/11`

**Grade: Provisional.** Daughter Ingar, born 3 Feb 1801, matches Ingrid Berg of the Färlöv household. Parents proposed: **Nils Berg** (`A-262` candidate) and **Ingar Persdotter** (`A-263` candidate). The source wave called the written page 218; that page number is not confirmed on the image. Cite the Bild ID.

### 7. Nils Berg's birth and father — citation corrected

**Corrected citation: Köpinge C I:1, Bild `C0060981_00088`, written pages 70 (left) and 71 (right).**
https://sok.riksarkivet.se/bildvisning/C0060981_00088

The opening report cited written page 73, Bild `C0060981_00090`. That citation is withdrawn. Page 71 is the right-hand page of `C0060981_00088`.

Entry read on the right page:

> 13 d: 14. Son. Wäfvaren Jöns Berg ... Nils

The child is **Nils**, born the **13th**, baptized the **14th**, father **weaver Jöns Berg**. The household book gives Nils's birth as 13 April 1771, which fits born 13 / baptized 14. The month heading on this page should still be confirmed by the validator.

**Grade: Provisional** for Jöns Berg as Nils's father and for the 13 / 14 dates.

Mother's given name: a later validation pass reported **Elsa Pehrsdotter** on this entry. This closing pass did not obtain a clean crop of the mother line. **Grade: Lead** until the validator reads the mother line on `C0060981_00088`.

Media: `media/A262-nils-berg-baptism.jpg` is now the full page `C0060981_00088`, checked as a real JPEG. The opening crop of `C0060981_00090` is replaced.

### 8. Nils Berg's death

**Köpinge C I:4, Bild `C0060984_00164`, written pages 446–447.**
https://sok.riksarkivet.se/bildvisning/C0060984_00164

Opening-pass reading:

> April 29 / begraf. 3 Maj. Lineväfvaren Nils Berg i Ugerup dog af förstoppning. 64.

DDSS Döda `1069530` agrees: 1835-04-29, line-väfvare, Ugerup, age 64, page 446.

This closing pass confirmed the written page numbers **446** and **447** on the image. The death line itself was not re-cropped in this closing pass.

**Grade: Provisional.**

### 9. Ingar Persdotter's death

DDSS Döda `1069284`: Köpinge, 1829-05-15, Ingrid Pehrsdotter, Ugerup, gift, age 55, nerffeber, husband Nils Berg, väfvare, page 428, Bild `C0060984_00155`.
https://sok.riksarkivet.se/bildvisning/C0060984_00155

This closing pass opened the image. Both page headings read `Döde År 1829`. The verbatim death line was not re-read in this closing pass.

**Grade: Provisional** on the DDSS row plus the 1829 heading. DDSS age 55 conflicts with the household birth date 19 Sep 1777. Hold any age claim until the scan line is read.

Media: `media/A263-ingar-persdotter-death-1829.jpg` is the full page `C0060984_00155`, checked as a real JPEG.

### 10. 1795 marriage — Lead

The source wave reported Köpinge marriage on 25 Nov 1795 of Nils Berg and Ingar Pehrsdotter, without a Bild ID.

Opening pass: image `C0060982_00010` shows `Wigde Åhr 1794` and the start of `1795`, with entries dated in the early part of 1795. The 25 November entry was not identified on that image in the opening pass.
https://sok.riksarkivet.se/bildvisning/C0060982_00010

A later validation pass reported the 25 November 1795 marriage on this same Bild, written page 8, lower right, entry 4. This closing pass did not re-read the image, so the two readings are left for the validator.

**Grade: Lead.** Do not treat the marriage as scan-confirmed until the validator reads `C0060982_00010`.

## Negative searches and ruled-out candidates

### Karna Trulsdotter (`A-129`)

Repo birth remains Provisional: 7 Nov 1793, Rörum, from Träne A I:4. No parents found.

**Albo Rörum, SE/LLA/13325/C I/1, Bild series `C0061787`.** Images 35–38 opened. Image 38 right page begins `Åhr 1794`, so November–December 1793 should be on image 38 left. A full November transcription is still unfinished. **Provisional negative**, not closed.

**Södra Rörum, SE/LLA/13391.** Source wave: birth series begins 1795, so no 1793 birth book. **Lead** until the finding aid is re-checked. Not ruled out as a home parish.

**Norra Rörum, SE/LLA/13279/C I/2, Bild series `C0068290`.**

| Image | What the opening pass saw |
|---|---|
| `C0068290_00083` | 1794 births, including May. Not November 1793. |
| `C0068290_00084` | Page 140–141. Left page: August 1793. Right page ends with `d. 21 post Trinit.` and a child `Bengta, född d. 2 Novembr.` |
| `C0068290_00085` | Left page continues November (20 Nov, 28 Nov) and 2 December. Right page begins **1798**. The November on the left is therefore not November 1793. |

November 1793 in Norra Rörum is **not closed**. **Lead.**

### Anna Persdotter (`A-33`)

DDSS Vigsel `329732`: Maglehem, 20 Jun 1879, bride Anna Persdotter, born about 1857, No. 4 Olseröd, father torpare Per Månsson present; groom Anders Bengtsson. Bild `00109836_00174`, Maglehem C I:5 page 171, `SE/LLA/13266`.

**Grade: Rejected** as the same woman as `A-33` (born 2 Oct 1861), on the index birth year. The marriage scan was not read. Do not attach Per Månsson as `A-66`. `A-33`'s parents remain unknown.

## What this PR does not change

- No canonical person file, warming-queue row, or evidence file is edited.
- No new Ahnentafel IDs are created. Proposed parents are named only in this report.
- The GEDCOM parents `Lars Pehrson` / `Kjer Jonasdotter` and the Andrarum chain above Karna stay quarantined.
- Israel's parents in Närke were not searched.

## Media

All files below were checked with `file` as real JPEG images.

| File | Source |
|---|---|
| `media/A128-vastra-vram-birth.jpg` | Opening crop, Västra Vram `C0062914_00182` |
| `media/A130-farlov-household.jpg` | Opening crop, Färlöv `C0059543_00269` |
| `media/A130-israel-marriage-1828.jpg` | Opening crop, Färlöv `C0059542_00303` |
| `media/bengta-birth-1832.jpg` | Opening crop, Färlöv C I:3 series `C0059562` |
| `media/A131-kopinge-household.jpg` | Opening crop, Köpinge `C0060951_00218` |
| `media/A262-nils-berg-baptism.jpg` | **Replaced.** Full page Köpinge `C0060981_00088` |
| `media/A262-nils-berg-death.jpg` | Opening crop, Köpinge `C0060984_00164` |
| `media/A263-ingar-persdotter-death-1829.jpg` | **Added.** Full page Köpinge `C0060984_00155` |
| `media/karna-olasdotter-death-1834.jpg` | **Added.** Full candidate page Färlöv `C0059561_00224` |

## Open loops

Proposed warming-queue entries. These are proposals only; the queue itself is not edited in this PR.

1. **`A-128` Ola Larsson — Provisional.** Auditor: compare Västra Vram C I:3 page 335, `C0062914_00182` (born 8 Apr 1787, bapt. 9 Apr 1787, parents Lars Pehrsson and Kjersti) with Träne A I:4 page 95 `1787 8/7`. If the April birth is accepted, update `A-128` and attach `A-256` Lars Pehrsson and `A-257` Kjersti at Provisional. Route: Riksarkivet SVAR, free.
2. **`A-256` / `A-257` — Lead.** Västra Vram marriages before April 1787 in C I:3, and Skättilljunga households in A I:1 (`C0062887`), at full resolution. Route: SVAR.
3. **`A-130` / `A-131` — Provisional.** Title cards `C0059543_00001` and `C0059542_00001` print Färlöv as `SE/LLA/13101`. Auditor: update given names, dates, and the archive code on `A-65`, `A-130`, and `A-131` after the validator confirms the household lines. Route: SVAR Bild IDs above.
4. **Bengta, collateral of `A-130` — Conflicted.** Birth book 25 Nov 1832 versus household book 26 Feb 1832. Confirm the exact `C0059562` Bild ID of the birth crop.
5. **Karna Olasdotter death, 5 May 1834 — Provisional / Conflicted page.** Read the death line on candidate Bild `C0059561_00224`. This pass saw page number 348; DDSS cites page 372 (342). DDSS `1148205` has no Bild ID.
6. **`A-262` / `A-263` candidates Nils Berg and Ingar Persdotter — Provisional.** Confirm the written page number of `C0060951_00218`. Validator: read `C0060982_00010` for the 25 Nov 1795 marriage and resolve the opening-pass versus later-pass readings. Read the death line on `C0060984_00155` and resolve age 55 versus birth 19 Sep 1777.
7. **Nils Berg baptism citation — Provisional.** Use Köpinge C I:1 Bild `C0060981_00088`, pages 70–71. Withdraw `C0060981_00090`. Validator: confirm the April 1771 heading and read the mother line. Mother's given name remains Lead; a later pass reported Elsa Pehrsdotter.
8. **`A-129` Karna Trulsdotter — Lead.** Finish the November 1793 transcription of Albo Rörum `C0061787_00038` left page. Reconcile Norra Rörum `C0068290_00084`–`_00085` so the 2 November birth is assigned to the correct year, and read any intervening November 1793 entries. Re-check Södra Rörum SE/LLA/13391 finding aid for the first birth-book year. If all three birth books are negative, search Norra and Södra Rörum household books for Karna Trulsdotter born 7 Nov 1793.
9. **`A-33` Anna Persdotter — Lead.** Maglehem 1879 bride Anna, born about 1857, is Rejected as `A-33` on the DDSS birth year; read `00109836_00174` if the auditor wants the rejection on the scan. Parents still unknown. Continue Maglehem A I:11 Olseröd and the Sankt Olof Johan Persson route already in the queue.
10. **Israel Israelsson in Närke — Lead.** Birth 8 Dec 1803, province Närke. Parish unknown. Not searched this wave.
11. **Archive-code correction — Provisional.** `A-65`, `A-130`, and `A-131` cite Färlöv as `SE/LLA/13097`. Title cards for A I:4 and A I:5 print `SE/LLA/13101`. Auditor may update canonical citations after the validator confirms.
12. **Nils Berg death line — Provisional.** Pages 446–447 on `C0060984_00164` are confirmed. Validator should re-read the 29 April 1835 line against the opening-pass transcription.

---

## Audit Note (26 Dec 2026 — Antigravity)

**Native-resolution Riksarkivet IIIF audit completed across every cited scan in this PR** (`C0062914_00182`–`_00184`, `C0059543_00001` & `_00269`, `C0059542_00001` & `_00303`, `C0059561_00224`, `C0060951_00218`, `C0060981_00088`, `C0060982_00010`, `C0060984_00155`, `C0060984_00164`, `C0061787_00038`, and `00109836_00174`). Every `media/` JPEG was verified valid, eight primary scans were promoted to `evidence/` (`DOC-012`–`DOC-019`) and synced to S3, and raw inbox binaries were dropped from git per `AGENTS.md`.

### Key paleography corrections & resolutions (superseding draft readings above)

1. **`A-128` Ola Larsson (`C0062914_00182`–`_00184`, Västra Vram C I:3 pp. 335–340) — `A-256` Lars Pehrsson & `A-257` Kjerstina ATTACHED at `Provisional`:**
   - Full-spread inspection of pp. 336–337 (`C0062914_00182` right & `_00183` left) proves **zero children were born on 8 July 1787 in Västra Vram** (`17.` Jun 16 → `18.` Jul 11). Entry `8.` (`b. 8 Apr 1787, bapt. 9 Apr 1787, Skietteljunga`) is the sole Ola son of Lars in 1787, explaining Träne AI:4's `1787 8/7` as classic `8/4 → 8/7` scribal drift.
   - Grok's crop cut off Entry `8.`'s actual witnesses (the `Wittnen` on the right of the crop belonged to Entry `10.`). Entry `8.`'s true witnesses (left column below Entry 8) include **`pigan Anna Pehrs doter i Wennesta`** (Venestad, Träne — Ola's later home!).
   - Mother's given name is genitive `Kjerstis`/`Kjerstinas` on Entry 8 and explicitly **`Lars Pehrs Hustru Kjerstina ... i Skiettelj:`** on Entry 30 (`C0062914_00184`, p. 340, 11 Nov 1787). Patronymic remains unproven (GEDCOM `Kjer Jonasdotter` stays unconfirmed/quarantined).
2. **`A-130` Israel Israelsson & `A-131` Ingrid Berg (`C0059543_00269`, Färlöv A I:5) — UPGRADED to `Provisional` & four misreadings corrected:**
   - Written page confirmed **`249`** (`Araslöf`). Title cards `C0059543_00001` & `C0059542_00001` confirm Färlöv archive code **`SE/LLA/13101`** (updated on `A-65`, `A-130`, `A-131`).
   - Native crop corrections: ~~`Dotter Maria 1830 8/3`~~ → **`1830 12/3`**; ~~`D. Bengta 1832 26/2`~~ → **`1832 25/11`** (**completely dissolves §4's Bengta conflict** — matches the birth crop `25 Nov 1832`!); ~~`S. Nils Peter 1835 19/10`~~ → **`1835 7/10`**; missed child line recovered: **`Stj. Dotter Kjerstin Nilsd:r 1826 16/11`** (Karna Olasdotter's pre-marital daughter referenced in the 1828 marriage entry `No. 7`!). Note also Israel's A I:5 date reads `1803 10/12` (2-day HFL slip vs. `8/12 1803` on the 1828 marriage) and Ingrid's day (`3/2` vs. possible `13/2`) should be verified in Köpinge 1801 births.
   - **Cross-confirmation to `A-65` Johanna:** Johanna's 24 May 1837 Färlöv baptism godparent `Hustru Maria Berg` (wife of mason Mattis Åkesson in Köpinge, `A-65` S-7) matches Ingrid Berg's younger sister `D:o Maria 1804 25/11` in Köpinge A I:1 p. 80. Bonus collateral lead on `bengta-birth-1832.jpg`: godparent **`Pigan Gustafva Israelsdotter`** (possible sister of Israel `A-130`).
3. **Karna Olasdotter death (`C0059561_00224`, Färlöv C I:2) — CLOSED / VERIFIED ON SCAN:**
   - Left page (facing written p. `348`, so p. `347`) under `Döde i Färlöfs Socken 1834` → `Maj` clearly reads: **`5. | 9. | Smeden Israelssons under Araslöf Hustru Karna Olasdr | 28. | 11.`** (d. 5 May, bur. 9 May 1834, age 28, cause code `11` = nerf och rötfeber). Closes Open Loop 5.
4. **`A-262` Nils Berg & `A-263` Ingar Persdotter (`C0060951_00218`, Köpinge A I:1) — ATTACHED at `Provisional` & three misreadings corrected:**
   - Written page confirmed **`80`** (`Ugerups By`, examination years `1813–1817`, NOT page 218).
   - Native crop corrections: ~~`H. Ingar Persdotter 1777 19/9`~~ → **`1774 19/9`** (**dissolves §9's 3-year age conflict** against her 1829 death age `55`!); ~~`S. Jöns 1803 9/4`~~ → **`Son Jöns 1808 17/4`**; ~~`Dr. Johan Peter 1810 16/10`~~ → **`D:o [Son] Johan Petter 1816 26/10`**.
5. **Nils Berg × Ingar Persdotter marriage (`C0060982_00010`, Köpinge C I:2) — UPGRADED to `Established`:**
   - Native crop confirms **written `Pag. 1`** (NOT page 8), under `1795.`, Entry `4.`: **`Dito [November] d: 25. Wigdes Wäfvaren i Ugerup Nils Berg med pigan Ingar Pehrsdotter på N:o 2 i samma Ugerup.`** Closes Open Loop 6 (marriage).
6. **Nils Berg 1771 birth (`C0060981_00088`, Köpinge C I:1 p. 71) — VERIFIED & MOTHER CORRECTED:**
   - Entry `10. Nils` is on the **left page** (not right page; godparents on right page `71`; year `1771` spans the spread): **`April. | d. 13. | d. 14. | Son. | Väfvaren i Ugerup Jöns Berg. In-gar Pehrs d. | 10. Nils`**. **April 1771 confirmed**, and mother is unmistakably **`Ingar Pehrsdotter`** — **refuting** the later pass's ~~`Elsa Pehrsdotter`~~ (which came from Entry 2 above). Candidate Gen 10 parents `Jöns Berg` & `Ingar Pehrsdotter` held unattached pending Köpinge 1801 birth verification for `A-131`. Closes Open Loop 7.
7. **Nils Berg 1835 death (`C0060984_00164`, Köpinge C I:4 p. 446) — VERIFIED WITH BURIAL CORRECTION:**
   - Scan reads **`Aprill | 29 | 6/5 [buried 6 May, NOT 3 May] | Enkling. [widower] Line-väfvaren Nils Berg i Ugerup dog af förstoppning — | 64.`** Closes Open Loop 12.
8. **Ingar Persdotter 1829 death (`C0060984_00155`, Köpinge C I:4 p. 428) — VERIFIED ON SCAN:**
   - Page `428`, `Maji`: **`15 | 22 | Wäfvaren i Ugerup Nils Bergs hustru Ingrid Pehrs dotter Sjukd: Nerffeber | 55 | 4 | 7`** (d. 15 May, bur. 22 May 1829, age 55y 4m 7d — matches corrected HFL year `1774`, leaving only an ~8-month month-offset). Closes Open Loop 6 (death).
9. **`A-129` Albo Rörum (`C0061787_00038`) & `A-33` Maglehem 1879 (`00109836_00174`) — BOTH VERIFIED ON SCAN:**
   - **Albo Rörum `C0061787_00038` is an Established negative for Nov 1793** (zero November 1793 births on left page; 1793 ends with 12 births total on right page before `Åhr 1794`; note Albo Rörum code is `SE/LLA/13325`, correcting `13324` in `A-129`).
   - **Maglehem `00109836_00174` (C I:5 p. 171, Entry 2) confirms rejection on the scan:** bride `Anna Persdotter å N:o 4 Olseröd` explicitly born **`1857`**, married Anders Bengtsson 20 Jun 1879, father `trp Per Månsson`. Bonus clue: gives HFL folio `22`/`23` for Olseröd!
10. **Partial-audit disclosure (per `AGENTS.md` Auditor Rule 2):** The following items in this PR were **not** independently re-checked in this audit and remain open/unreviewed in `data/warming-queue.md`: (a) Norra Rörum `C0068290_00083`–`_00085` (1793 vs. 1798 gap) & Södra Rörum `SE/LLA/13391` finding aid; (b) Albo Rörum `C0061787_00035`–`_00037` (earlier 1793) and adjacent years 1792/1794/1795; (c) exact `C0059562` Bild sequence number for `bengta-birth-1832.jpg`.

