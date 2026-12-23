# Genealogy Archives, APIs & Hard-Won Gotchas

Adapted from Steve Ruiz's `genealogy-research` skill and Bobby Mays's free-first resource notes, extended with Nordic/Scandinavian free archives. Read this before starting any research wave so agents hit direct primary archives first instead of burning turns on rate-limited search engines.

## 1. General Search & Environment Gotchas
- **Prefer direct archives over general search engines:** Running parallel agents against Ecosia/Startpage/DDG trips shared-IP rate limits quickly. Direct APIs (NARA 1950, Find a Grave, Archive.org, state & national archives) are vastly faster and cleaner.
- **Avoid heavy quotes & `OR` on Ecosia/DDG:** They frequently return 0 results or bot blocks. Use clean plain-word queries and pass a single `--engine=ecosia` or `--engine=startpage`.
- **Never trust Bing alone:** Flagged IPs receive spoofed single-word results.
- **Verify every downloaded image with `file`:** Failed or blocked requests can return small (~4 KB) HTML error pages disguised as `.jpg`. Always verify `content-type: image/*` or `file` before committing.
- **Name images with `A<n>` prefixes:** e.g. `A4-A5-1950-census.jpg`, `A8-headstone.jpg` so the site auto-links them cleanly.
- **Shell quoting with `$`:** When calling `scripts/tk.mjs` with dollar amounts (e.g. `$1,900/yr`), use **single quotes** or Node — double quotes silently expand `$1` to empty.
- **Don't blindly trust seed clues:** Families frequently conflate adjacent generations or swap grandmothers. Verify Generations 1–3 first via obituaries, censuses, and vital records.
- **Watch for census age understatement:** Adults routinely shaved 2–4 years off their age in federal censuses. Do not discard a matching candidate over a 2–3 year gap; verify spouse, children, and address instead.
- **Watch for date-format swaps:** `MM/DD` vs `DD/MM` and 1-month/1-day offsets are common across markers, obituaries, and online trees. Prefer contemporary primary records over online tree stubs.
- **Online trees are LEADS only:** WikiTree, FamilySearch Family Tree, Ancestry trees, Geneanet, WeRelate, and Find a Grave narrative bios must always be graded `Lead` until an original primary record confirms them.

---

## 2. United States (Free Primary Archives)
- **FamilySearch (`familysearch.org` & `ancestors.familysearch.org`):**
  - #1 highest-volume free archive (free account unlocks digitized censuses, vital records, immigration manifests, and parish books).
  - Public logged-out ancestor URL is `https://ancestors.familysearch.org/en/<ID>/<slug>` (`--wait=5000 --no-cache`). Do **NOT** use `/en/tree/person/<ID>`, which redirects to login.
  - Watch for auto-standardization artifacts (wrong hamlet/state mapped onto a place name) and bogus military records attached to the wrong century.
- **NARA 1950 U.S. Census JSON API (free, works with `curl`!):**
  - Search: `https://1950census.archives.gov/api/search?state=IL&county=Cook&name=Smith&page=1`
  - Large cities are often indexed as `county=City, County` (e.g. `county=Chicago, Cook`). Space-separated `name` tokens use OR logic — filter in code.
  - High-res IIIF crops: `https://1950census.archives.gov/iiif/2/<encoded_path>/<x>,<y>,<w>,<h>/full/0/default.jpg` — inspect visually!
  - **Always read Sample Lines** (bottom of the sheet) when an ancestor falls on a sample line — yields parents' birthplaces, 1949 residence, education, weeks worked, and income.
  - Handwriting OCR misses short surnames/cursive names: find the street address (1940 census, draft card, city directory, obit) to look up the Enumeration District directly.
- **Find a Grave (`findagrave.com`):**
  - Plain `location=` text is **ignored**! Always use `locationId=` (e.g. `county_705`, `state_16`) or cemetery search `/cemetery/<id>/memorial-search?lastName=...`.
  - Valid `birthyearfilter` / `deathyearfilter` (`--fuzz`) values are **ONLY `1, 3, 5, 10, 25`**.
  - Bare `curl` image downloads may 403; use `npm run web -- fg-image "<memorial>/photo" "<image-url>" --out=...`.
  - Always inspect uploaded **"Other"** photos — contributors often attach full-res death certificates, newspaper clippings, and church scans. Always verify headstone inscription vs. typed bio.
- **Internet Archive (`archive.org`):**
  - Free searchable 19th-century county histories ("mugbooks"), city directories, published genealogies, and old newspapers. Always cross-check mugbook dates against primary records (they often slip 1–5 years).
- **Newspapers & Obituaries (Free):**
  - **Chronicling America** (Library of Congress, `chroniclingamerica.loc.gov`)
  - State newspaper portals (e.g., Minnesota Digital Newspaper Hub, Illinois Digital Newspaper Collections, Portal to Texas History, Fultonhistory, NYS Historic Newspapers, etc.)
  - Funeral home & obituary sites (Dignity Memorial, Legacy.com) + Wayback Machine (`web.archive.org`) for vanished local obits.
- **USGenWeb & State Volunteer Archives:**
  - USGenWeb (`usgenweb.org`) + state/county GenWeb sites, Genealogy Trails, RootsWeb, Interment.net.
- **Government & Military (Free):**
  - **Public NUMIDENT cutoff:** NARA/FS public NUMIDENT (`1936–2007`) only covers deaths through **2007**.
  - **VA Nationwide Gravesite Locator** (`gravelocator.cem.va.gov/ngl/`): national/state cemeteries + private graves with VA markers from **1997 onward**.
  - **National Park Service Civil War Soldiers & Sailors** (`nps.gov/civilwar`), **National Archives Catalog** (`catalog.archives.gov`), **Bureau of Land Management GLO** (`glorecords.blm.gov`), **Ellis Island / Castle Garden / Immigrant Ships Transcribers Guild**.

---

## 3. Nordic / Scandinavian Archives (Free Primary Records!)
- **Sweden — Riksarkivet Digitala Forskarssalen (`sok.riksarkivet.se`):**
  - **100% free** high-resolution scans of Swedish Lutheran church books (*kyrkoarkiv*): births (*födelse- och dopböcker*), marriages (*lysning och vigsel*), deaths (*död- och begravningsböcker*), moving in/out (*inflyttnings-/utflyttningslängder*), and **household examination rolls (*husförhörslängder*)** — arguably the best continuous genealogical records on earth (tracking every resident, birth date/parish, literacy, and exact migration destination!).
  - Also includes free **Swedish Censuses (*Folkräkningar* 1860–1930)** and **EMIBAS / Emigrant registers** (police emigration lists from Gothenburg/Malmö/Stockholm).
  - *Tip:* Watch for patronymic surnames (`Andersson`, `Johansson`, `Persdotter`) transitioning to fixed family/soldier/nature surnames (like `Nordgren`, `Lindqvist`, `Bergström`) in the 1800s! Always track birth parish (*socken*) and exact birth date, not just surname.
- **Norway — Digitalarkivet (`digitalarkivet.no`):** 100% free national censuses (1801–1920), digitized parish registers (*kirkebøker*), and emigration protocols.
- **Denmark — Rigsarkivet / Arkivalieronline (`arkivalieronline.rigsarkivet.dk`):** Free parish books & censuses; Danish Family Search (`danishfamilysearch.com`) for free indexes.
- **Finland — Kansallisarkisto (`astia.narc.fi`) & HisKi (`hiski.genealogia.fi`):** Free parish indexes and scans.

---

## 4. United Kingdom & Ireland
- **FreeBMD (`freebmd.org.uk/cgi/search.pl`):** England & Wales civil registration 1837–1992 (supports Soundex).
- **UK Probate Search (`probatesearch.service.gov.uk`):** Free post-1996 digital & pre-1995 image calendar.
- **Census of Ireland (1901, 1911 & 1926):** Live public JSON APIs:
  - 1901/1911: `https://api-census.nationalarchives.ie/census/query`
  - 1926: `https://c26-api.nationalarchives.ie/api/census/query_c26a`
- **IrishGenealogy.ie (`irishgenealogy.ie/search/`):** Free civil & church records (use `curl` on older Python/LibreSSL).

---

## 5. Continental Europe
- **Germany & Prussia:** Civil registration (*Standesamt*) began 1 Oct 1874; earlier records are church books.
  - **Matricula Online (`data.matricula-online.eu`)** — free Catholic parish registers across Germany, Austria, Poland, Luxembourg.
  - **Meyers Gazetteer (`meyersgaz.org`)** — essential for resolving historical German/Prussian place names to modern parishes/archives.
  - **FamilySearch place-name gotcha:** Collection titles start with place names (e.g. `"Wedding."` = Berlin-Wedding district, not marriage records!).
- **Poland / Posen / West Prussia:** **Poznan Project** (`poznan-project.psnc.pl`), **BASIA** (`basia.famula.pl`), **PTG PomGenBaza** (`ptg.gda.pl`), **Genealogia w Archiwach** (`genealogiawarchiwach.pl`), **westpreussen.de**. (Caution: treat automated `geneteka` hits skeptically; verify manually or via state archive scans.)
- **France & Czechia:** French Departmental Archives (e.g., Alsace, etc. — usually 100% free online civil & parish scans); Czech regional archives (Zámrsk, Acta Publica, etc. — free).

---

## 6. Paid Archives (Log as Warming Leads First — Don't Paywall-Bypass!)
- **Ancestry.com**, **Newspapers.com**, **Fold3**, **ArkivDigital** (color Swedish scans), **Archion** (German Protestant church books).
- If a public search snippet reveals a paywalled record (e.g. a specific Newspapers.com issue/page or Ancestry index hit), **record the exact citation as a `Lead` in `data/warming-queue.md`** — never mark it `Established` until a human with a subscription or library access reads and saves the primary image.
