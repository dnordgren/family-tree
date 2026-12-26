# Audit & Curated Lead-Tier Import Report — Daniel Nordgren Ancestry.com GEDCOM

[Independent year review and free archive crosswalk](reconciliation.md)
- **Source file:** `Nordgren Family Tree.ged` (unzipped from user-uploaded Ancestry.com GEDCOM 5.5.1 export, `_TREE Nordgren Family Tree`, RIN `21685629`, exported `25 Dec 2026`, 3,152,497 bytes)
- **Inventory:** 1,241 `INDI`, 292 `FAM`, 119 `SOUR`, 70 `OBJE` (metadata pointers only — no embedded media binaries), 2 `REPO`
- **Anchor & coverage:** Anchored at Derek Nordgren (`A-2`, `@I18631729754@`), Daniel Nordgren (`A-4`, `@I1119913727@`), and Barbara Brinkman (`A-5`, `@I18631728771@`). Covers **paternal (Nordgren / Brinkman) branches only** — 111 direct Ahnentafel ancestors across Generations 2–14 and ~1,130 collaterals / spouses / disconnected clusters (10 connected components; main component = 1,177).
- **In-flight check:** Zero open PRs on GitHub (`gh pr list --state open` empty); latest merged PR is `#48` (`5fc5e29`).
- **Charter compliance:** Per `AGENTS.md`, an Ancestry.com member tree is **`Lead` tier only**. No `Established` or `Provisional` primary-record findings were overwritten or downgraded; all SSNs (`\d{3}-\d{2}-\d{4}`) in SSDI citations and all living-person DOBs/addresses/marriage dates were stripped before writing canonical JSON.

---

## 1. Evidence Tier Separation

- **Direct evidence:** None newly inspected in this import (the GEDCOM contains text transcriptions and Ancestry `_APID` index pointers only; previously verified FamilySearch/Riksarkivet scans already linked on `A-47`/`A-94`/`A-95` and `A-65`/`A-130`/`A-131` remain cited at `direct` tier).
- **Secondary / indexed (`Lead` tier):** All new facts, dates, places, middle names, and Ancestry `_APID` record pointers extracted from `Nordgren Family Tree.ged`.
- **Interpretation / Conflict Quarantine:** Every GEDCOM claim that contradicts existing primary scans, mixes incompatible Ancestry hints, or traces through unsourced/chronologically broken Gen 9–14 user-tree chains was **quarantined in `conflicts[]`** and NOT promoted.

---

## 2. Summary of Canonical Changes Integrated (81 → 88 Person Records)

### A. New Records Created (`+7`)
1. **`C-3` Nicole Elizabeth Nordgren (1995–1995)** [`Lead`, collateral] — Deceased infant daughter of Daniel (`A-4`) & Barbara (`A-5`), b. `7 Mar 1995` Rapid City, Pennington Co., SD, d. `10 Apr 1995` Rapid City, SD (`@I18631760228@` / `@F2@`). Added to `A-4` & `A-5`'s `children[]` (living-person private data untouched).
2. **`A-78` Joachim Frederick Daniel Klussendorf (1811–1886)** [`Lead`, Gen 7] — Linked to `A-39` Caroline Wilde; b. `10 Feb 1811` Landsdorf (1819 Mecklenburg-Schwerin census `APID 1,1167::188161` gives `19 Feb 1810`), res. `1867` Eggerstorf (`APID 1,1066::960613`), d. `27 Jun 1886` Schwerin (`@I18712944077@`).
3. **`A-79` Hedwig Maria Klussendorf (née Bartels, 1822–1913)** [`Lead`, Gen 7] — Linked to `A-39`; b. `14 Apr 1822` Mecklenburg (1867 Eggerstorf census `APID 1,1066::960614` gives `1821`), d. `1913` (`@I18712944079@`).
4. **`A-94` Virgilius Joseph Muggli (1853–1944)** [`Lead`, Gen 7] — Linked to `A-47` Albina (Muggli) Fink; aligns with our previously verified 1854 *St Paul*, 1865/1875 Munson, 1892 Richmond marriage, 1895/1900 Luxemburg scans, and 1944 Marion Co., OR Death Index (`@I18721975860@`). Held `Lead` pending baptism/1911 marriage scan bridge.
5. **`A-95` Maria Bertha Muggli (née Fischer, 1872–1907)** [`Lead`, Gen 7] — Linked to `A-47`; b. `24 Aug 1872` Switzerland, d. `11 Dec 1907` MN (vs. `13 Dec 1907` FaG `#21740193` — conflict noted) (`@I18721975864@`).
6. **`A-130` [Given Name Unknown] "Smeden" Israelsson (fl. 1837)** [`Lead`, Gen 8] — Linked to `A-65` Johanna Israelsdotter; corroborates our 300-DPI Färlöv `C I:3` Bild 36 & `C I:4` Bild 40 scans (`@I312074012594@`, *Sweden Select Baptisms* `APID 1,60361::19284135`). Note `'Smeden'` = blacksmith (occupation, not given name).
7. **`A-131` Ingrid [Patronymic Unknown] (b. ~1801, fl. 1837)** [`Lead`, Gen 8] — Linked to `A-65`; age 36 at Johanna's 18 May 1837 Araslöv birth (`@I312074012596@`, `APID 1,60361::19284136`).

### B. Existing Direct Ancestors Enriched at `Lead` Grade (`24` files updated)
| ID | Person | Key `Lead` Additions & Ancestry APIDs |
| :--- | :--- | :--- |
| `A-8` | Donald A. Nordgren | Middle-name variant `Donald Albion Nordgren` (`@I1119913730@`) |
| `A-9` | Berdina D. Nordgren | Variant `Berdina Rosella Deniece`; FaG `#119422071`; Elmer Harry Ode (1925–1959) m. `15 Nov 1950` Steele, Kidder Co., ND (`@F203@`); confirms Elmer's prior family `@F288@` with **Linda Ode (`12 Aug 1945 – 22 Jul 2000` Lincoln, NE, APID `1,3693::46069703`)** & Mark, separate from Gail, Beth, **Rock E. Ode (`12 Aug 1956 – 22 Dec 1982` Bowman, ND, APID `1,3693::46069729`)**; 1940 Saratoga, LaMoure Co. (`1,2442::101450174`) |
| `A-16` | Harrison E. Nordgren | **Marriage Lead `29 Aug 1936`, Belle Fourche, Butte Co., SD (`APID 1,8561::537452`)**; 1915 Twp. 129 Bowman (`1,1078::3200327`); SSA Claims (`1,60901::615611931`); birthplace variant `"Balleton, MN"` (Balaton, Lyon Co.) |
| `A-17` | Leona E. Padgett | **Andrew Mattson m. `10 May 1919`, Harding Co., SD (`1,8561::387620`)**; **Harry Nordgren m. `29 Aug 1936`, Butte Co., SD (`1,8561::537453`)**; 1925 Ladd & 1930 Calmar, Harding Co., SD; **confirms Helen Dorothy Mattson (`9 Jun 1919 – 25 Sep 2007`) as eldest Mattson child** (`@F195@`) |
| `A-19` | Lena E. Wilde | Variant `Lena Elizabeth Wilde`; 1925 Driscoll (`1,1078::2774796`), 1930 Christiania (`1,6224::108430695`), 1940 Saratoga (`1,2442::101450169`), SD Births (`1,6996::94173`) |
| `A-20` | Bernard J. Brinkman | Quarantined Thomas Brinkman / Catherine Janen conflation; first wife Thresia M. Egermann Lead dates (`11 Mar 1897 – 15 Dec 1931`) |
| `A-21` | Verena R. Kascht | MN Death Index (`1,7316::310633`) & SSDI (`1,3693::6886205`) both give `6 Jun 1905`; 1910 Zion & 1920/1930 Munson census pointers |
| `A-22` | Stephen M. Spoden | MN Death Index (`10 Dec 1908`, `1,7316::2508601`) vs. SSDI (`13 Dec 1908`, `1,3693::59198206`) & 1910–1930 census pointers |
| `A-32` | Ole L. Nordgren | **BREAKTHROUGH: `10 Apr 1890` Malmö departure (`Sweden Emigration Registers`, `APID 1,61637::1278253`)**; **`14 Jun 1895` Tracy Ward 1, Lyon Co., MN (`1,1058::805106`)**; `11 Jun 1905` Parkers Prairie (`1,1058::3257096`); 1915/1925/1930 Bowman & 1917 Bowman Land Map (`1,1127::7712173`) |
| `A-33` | Anna Persdotter | **BREAKTHROUGH: `19 May 1892` Liverpool/Londonderry → `4 Jun 1892` Quebec & Montreal (`Emigranten Populär` `1,1189::669359`/`760109` & `Canadian Passenger Lists` `1,1263::545019`)**; `1895` Tracy Ward 1 (`1,1058::805107`); `1915` Bowman (`1,1078::3200326`) |
| `A-34` | Franklin H. Padgett | Variant `Franklin Henry Padgett`; `1 May 1885` Moscow MN (`1,1058::135165`); ID County Birth/Death (`1,61443::3453`) & ID Death (`1,60566::244800`) |
| `A-35`/`A-71` | Fannie & Louisa Martin | Quarantined Thomas Padgett / Electa Bolin (+ Bolin/Dee/Bogue) conflation; 1910 Bowman & SSA Claims (`1,60901::765615481`) on `A-35` |
| `A-36` | Henry Bassen | 1930 Marion (`1,6224::108634763`); cross-family note on `Otillie Mathilda Auguste Froemke (1857–1914)` (`@I18718090384@`) linking Lauf–Bassen–Wilde kinship |
| `A-38` | Ernest Wilde | Variant `Ernst Johann Joachim Wilde`; `21 Mar 1855` Lübeck Lead + 1857/1862 Lübeck censuses (`1,1940::6607`, `1,1941::37852`); quarantined mixed 1860 Detroit / 1873 NY hints |
| `A-39` | Caroline Klussendorf | Linked `A-78`/`A-79` (`Lead`); b. `18 May 1861` Schwerin (`Lead`); **d. `21 Sep 1898` SD (same day as Lena's birth), Find a Grave `#116281016`**; quarantined mis-attached 1900 stepmother Maria entry |
| `A-40`/`A-41` | John T. & Josephine Brinkmann | Quarantined GEDCOM's `@F217@` `Thomas Brinkman` & `Catherine Janen` conflation |
| `A-42`/`A-43` | Christ & Margaretha Kascht | 1910 Zion (`1,7884::13480755`/`160194983`), 1920 Munson ED 201 (`1,6061::48081424`/`48081425`), 1930 Munson ED 42 (`1,6224::78301780`/`78301759`) census locators (all MN-born); Margaretha b. `24 Apr 1874` Richmond |
| `A-44` | Eberhard Spoden | **Origin Lead: `16 Apr 1850`, Schönfeld, Kreis Prüm, Trier, Rhineland, Germany** (`"Schounfeld Teier, Kreiv Prun"`) |
| `A-45` | Maria Salzl | **Origin Lead: `21 Nov 1867`, Wallern (im Burgenland), Hungary/Austria** — resolves Germany/Hungary/Austria census conflict! Quarantined `7 Jan 1952 Upper Austria` death swap/autocomplete error |
| `A-46` | Michael Fink | 1930 Cold Spring ED 74 p. 2B (`1,6224::78320998`) |
| `A-47` | Albina Muggli | Linked `A-94`/`A-95` (`Lead`); `Clara Albina Muggli`; b. `27 May 1893` (vs `1894` MN Death Index `1,7316::728603`), d. `14 Jan 1962`; 1895 Luxemburg & `5 Jun 1905` Eden Lake (`1,1058::3711201`); quarantined false `13 Sep 1914` NY arrival |
| `A-64` | Lars Olsson Nordgren | **Death Lead: `29 Oct 1900`, Träne** (`Sweden Indexed Death Records`, Genline `1472.60.900`, `APID 1,60492::5048937`); quarantined erroneous 1900 Renville & 1910 Kandiyohi MN hints |
| `A-65` | Johanna Israelsdotter | Linked `A-130`/`A-131` (`Lead`); **Death Lead: `19 Feb 1923`, Klårröd, Träne** (Genline `100011.159.46200`, `APID 1,60492::237187`); `1854–1855` Djurröd HFL (`1,2225::10845957`) |
| `A-68`/`A-69` | Charles & Josephine Padgett | **SD Death Leads:** Charles `6 Feb 1933` McCook Co. (`1,8659::144509`, FaG index `1,60525::110848100`), Josephine `20 Apr 1946` Grant Co., bur. Salem (`1,8659::205170`, FaG index `1,60525::110848102`); `1865` Moscow MN (`1,1058::1300126`), `1905` SD, `1910–1930` McCook Co. censuses |
| `A-128` | Ola Larsson | Birth Lead `8 Jul 1787` Västra Vram, death Lead `17 Feb 1866` Träne (`1,2225::34970087`), 18 Swedish HFL citations (`1,2225::...`); quarantined unsourced Gen 9 `Lars Pehrson` & `Kjer Jonasdotter` |
| `A-129` | Karna Paulsdotter | **MAJOR CONFLICT logged:** GEDCOM names Ola's wife `Karna Trulsdotter` (1793–1844, `1,60362::2784552`) in the same Träne HFLs (`1836–1845`) and builds Gen 9–13 Andrarum ancestry — quarantined pending `Träne AI:4`/`AI:6` scan check against our 300-DPI `Träne C I:3` Sida 11 (`Karna Pauls dotter`) |

---

## 3. Quarantined / Rejected Branches & Artifacts (NOT Imported)

1. **`A-40`/`A-41` Brinkman conflation (`@F217@`):** `Thomas Brinkman (1851)` & `Catherine Janen (1869–1947)` — **Rejected** (disproven by Barney's 1943 MN death record & 1895/1905 Farming censuses).
2. **`A-70`/`A-71` + Gen 8–10 Bolin/Dee/Bogue conflation:** `Thomas J. Padgett (1838–1900)` & `Electa S. Bolin (1851–1894)` + `A-142` William Bolin, `A-143` Rachel Ann Dee, `A-284`–`A-287`, `A-568` Patrick Bolin — **Rejected** (erroneously attached to Fannie *Martin* via her married name `Padgett`; disproven by 1900 Salem SD scan proving Fannie's mother is `A-71` Louisa Serles Martin).
3. **`A-33`/`A-66`/`A-67` Osby conflation:** `Hanna Persdotter` b. `2 Oct 1862 Osby` (`Per Nilsson` & `Elna Jonsdotter`, Swedish Death Index `1,2765::1913676`), plus 1880/1881 NY crossing & 1894 MI census — **Rejected** (disproven by Established `Träne E I:1` & `AI:15` scans: `Anna Persdotter`, b. `2 Oct 1861 Lövestad`).
4. **`A-129` + Gen 9–13 Andrarum Truls/Månsson line (`A-258`..`A-4137`):** Zero primary sources above `A-129`, and `Karna Trulsdotter` conflicts with `Träne C I:3` Sida 11 (`Karna Pauls dotter`) — **Quarantined** pending `Träne AI:4`/`AI:6` scans.
5. **Gen 8–14 Klussendorf/Siedenschnor/Bartels/Ehlers/Hasemann/Bock tree chains (`A-156`..`A-10187`):** Zero primary record citations (`Ancestry Family Trees` only) and severe corruptions (`A-626 HANS SIEDENSCHNOR` married to `A-627 HANS SIEDENSCHNOR`; Gen 12 `Hinrich Bartels b. 1790` placed 3 generations *above* Gen 10 `Johann Friedrich Bartels b. 1724`; Gen 13 `Claus Ehlers b. 1836 Hanover, Jamaica`) — **Rejected / Quarantined**.
6. **Single-record hint errors quarantined on canonical profiles:** `A-9` (`26 Oct 2014` typo & 1930 census of sister Marcella); `A-17` (`Milbred Berg d. 26 May 1954` in `@F195@`); `A-38` (`1860 Detroit` & `1873 NY` contradicting `1857/1862 Lübeck` & `1900 imm. 1883`); `A-39` (stepmother Maria's 1900 census attached to deceased Caroline); `A-45` (`7 Jan 1952 Wallern, Upper Austria` date-swap/autocomplete error); `A-47` (`13 Sep 1914` Liverpool → NY arrival); `A-64` (1900 Renville & 1910 Kandiyohi MN censuses of a different Lars b. 1843).
7. **~1,130 Collaterals & 9 disconnected clusters (1–18 people each):** Not imported per Ahnentafel backward-research rule (retained in scratch only if ever assigned a collateral brief).

---

## Open loops

Every unresolved verification task surfaced or updated by this GEDCOM audit (ready to verify via the signed-in Ancestry.com browser session, FamilySearch, Riksarkivet SVAR, or Matricula Online):

1. **`A-33` (Anna Persdotter — 1892 Quebec crossing) | `Lead` → `Established`:** Inspect Ancestry `Canadian Passenger Lists, 1865–1935` (`APID 1,1263::545019`, Liverpool/Londonderry → Quebec & Montreal, `4 Jun 1892`) and `Emigranten Populär` (`APID 1,1189::669359` & `760109`, `19 May 1892`), plus LAC Quebec 1892 manifest scan, to confirm ship name and accompanying children (Johanna, Esther, Nils) and close the 1892 Nordgren crossing gap.
2. **`A-32` (Ola Larsson Nordgren — 1890 Malmö departure & 1895/1905 MN censuses) | `Lead` → `Established`:** Inspect Ancestry `Sweden, Emigration Registers, 1869–1948` (`utvandrarlistor`, `APID 1,61637::1278253`, `10 Apr 1890 Malmö`) for ship/ticket/destination port, plus 1895 Tracy Ward 1 (`1,1058::805106`/`805107`) and 1905 Parkers Prairie (`1,1058::3257096`) MN State Census scans.
3. **`A-16` / `A-17` (Harry × Leona 1936 & Andrew × Leona 1919 marriages) | `Lead` → `Provisional`/`Established`:** Inspect Ancestry `South Dakota Marriages, 1905–1949` (`APID 1,8561::537452`/`537453` for `29 Aug 1936` Butte Co. & `1,8561::387620` for `10 May 1919` Harding Co.) and `SSA Claims Index` (`1,60901::615611931` & `15615481`) to close both marriage dates and test Harry's `"Balleton"` (Balaton, Lyon Co.) vs. Almora birthplace.
4. **`A-128` / `A-129` (Ola Larsson & Karna Paulsdotter vs. Karna Trulsdotter conflict) | `Conflicted`:** Inspect `Träne AI:4` (1824–1830, `APID 1,2225::10506523` / SVAR `C0062332`), `Träne AI:6` (1836–1840, `1,2225::10498234`), `Träne AI:7` (1841–1845, `1,2225::10501755`), `13 Jul 1844` Träne burial (`1,60362::2784552`), and `17 Feb 1866` Träne death (`1,2225::34970087`) on Riksarkivet SVAR / Ancestry to resolve `Karna Paulsdotter/Pålsdotter` (`Träne C I:3` Sida 11) vs. `Karna Trulsdotter` (`@I18812314265@`) before evaluating any Gen 9 parents.
5. **`A-64` / `A-65` / `A-130` / `A-131` (Träne deaths & Färlöv/Djurröd bridge) | `Lead` → `Established`:** Verify Lars's `29 Oct 1900` Träne death (Genline `1472.60.900`, `APID 1,60492::5048937`) & Johanna's `19 Feb 1923` Klårröd, Träne death (Genline `100011.159.46200`, `APID 1,60492::237187`) on Riksarkivet SVAR; read `1854–1855` Djurröd HFL (`APID 1,2225::10845957`) & Färlöv HFL (`Araslöv`, 1837–1855) to recover `A-130` Smeden Israelsson's given name & `A-131` Ingrid's patronymic and upgrade `A-130`/`A-131` from `Lead`.
6. **`A-44` / `A-45` (Spoden Schönfeld/Prüm & Salzl Wallern im Burgenland origin leads) | `Lead`:** Test Eberhard Spoden's `16 Apr 1850` birth in Schönfeld, Kreis Prüm, Trier, Rhineland (Catholic parish / civil register) and Maria Salzl's `21 Nov 1867` birth in Wallern im Burgenland (Moson Co., Hungary → Burgenland, Austria; Matricula Online) — which may also extend `A-90` Joseph Salzl & wife Maria (`A-91` candidate).
7. **`A-38` / `A-39` / `A-78` / `A-79` (Wilde & Klussendorf) | `Lead` / `Conflicted`:** Verify Caroline's Find a Grave `#116281016` headstone (`21 Sep 1898`), Mecklenburg-Schwerin 1867 Eggerstorf census scans (`APID 1,1066::960613`–`960614`), 1819 census (`1,1167::188161`), and Schwerin/Lübeck church records (testing `1857`/`1862` Lübeck censuses `1,1940::6607`, `1,1941::37852` for Ernest Wilde) to upgrade `A-78`/`A-79` from `Lead`.
8. **`A-47` / `A-94` / `A-95` (Muggli / Fischer upgrade & 1907 death day) | `Lead`:** Inspect original `2 May 1911` Fink–Muggli marriage scan (`Q2MP-G16D`), Luxemburg/Cold Spring baptismal register (`Clara Albina Muggli`), and MN Death Index (`APID 1,7316::728603` — settles `1893` vs `1894`) to upgrade `A-94`/`A-95` from `Lead`; settle Maria Bertha's `11` vs `13 Dec 1907` death day via Assumption Church (Eden Valley) burial register.
9. **`A-42` / `A-43` (Kascht 1910–1930 census scans) | `Lead` → `Provisional`:** Read scans for 1910 Zion (`1,7884::13480755`/`160194983`), 1920 Munson ED 201 (`1,6061::48081424`/`48081425`), and 1930 Munson ED 42 (`1,6224::78301780`/`78301759`) to confirm Minnesota birthplaces and close the deferred Kascht/Schlangen immigration question.
10. **`A-68` / `A-69` (Padgett / Bush SD death records & 1865 Moscow MN scan) | `Lead` → `Provisional`:** Verify SD Death Index (`1,8659::144509` & `205170`), Find a Grave Salem stones (`1,60525::110848100` & `110848102`), Frank's 1964 ID death cert (`1,60566::244800` / `1,61443::3453`), and `1865` Moscow MN census (`1,1058::1300126`).
11. **`A-9` / Elmer Ode family questions remaining `[family: Daniel]`:** Dad's GEDCOM closed Family Questions #1 (Linda Ode `12 Aug 1945 – 22 Jul 2000` Lincoln, NE — Lead; burial place still open), #4 (confirms GEDCOM covers Ode children and separates Elmer's prior family `@F288@`, mother unnamed), #5 (confirms Helen Dorothy Mattson `1919–2007` as Leona's eldest daughter — Lead), and #6 (GEDCOM now imported!). Still open `[family: Daniel]`: (a) Linda Ode's burial place; (b) Elmer Ode's first wife's identity (Lead: Betty Brislawn) & what ended that marriage; (c) whether "Rock" Ode was a legal name or nickname; (d) whether `Milbred Berg (d. 26 May 1954)` in `@F195@` is a known family member or an Ancestry GEDCOM artifact.
