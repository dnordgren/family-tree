# Canonical Data Schema

## 1. Person Record (`data/people/<ID>.json`)

IDs follow two prefixes:
- **`A-<n>`** — Direct ancestors using Ahnentafel numbering (`A-1` = proband, `A-2n` = father, `A-2n+1` = mother).
- **`C-<n>`** — Optional close collateral relatives (siblings, spouses, children, aunts/uncles, notable cousins) displayed in the viewer without expanding automated backward research sideways.

```json
{
  "id": "A-4",
  "kind": "ancestor",
  "ahnentafel": 4,
  "generation": 3,
  "relation": "Paternal Grandfather",
  "title": "Example Ancestor (1920–1998)",
  "name": {
    "given": "Example",
    "middle": "A.",
    "surname": "Nordgren",
    "maidenName": null,
    "variants": ["Nordgreen"]
  },
  "sex": "M",
  "living": false,
  "status": "partial",
  "confidence": "high",
  "claimGrade": "Established",
  "dependsOn": ["A-2"],
  "blocks": ["A-8", "A-9"],
  "assignee": null,
  "birth": {
    "date": "1920-04-12",
    "dateDisplay": "12 Apr 1920",
    "place": "Town, County, State, USA",
    "grade": "Established",
    "sourceIds": ["S-1"]
  },
  "death": {
    "date": "1998-11-03",
    "dateDisplay": "3 Nov 1998",
    "place": "Town, County, State, USA",
    "grade": "Established",
    "sourceIds": ["S-2"]
  },
  "burial": {
    "cemetery": "Oak Hill Cemetery",
    "place": "Town, State, USA",
    "plot": "",
    "findAGraveId": "",
    "grade": "Provisional",
    "sourceIds": []
  },
  "occupations": ["Machinist (1950 Census)"],
  "events": [
    {
      "type": "residence",
      "date": "1950",
      "place": "City, State, USA",
      "description": "Enumerated in 1950 U.S. Federal Census with spouse and 2 children.",
      "grade": "Established",
      "sourceIds": ["S-3"]
    }
  ],
  "marriages": [
    {
      "spouseId": "A-5",
      "spouseName": "Jane Example",
      "date": "1945-06-15",
      "place": "Town, State, USA",
      "grade": "Provisional",
      "sourceIds": []
    }
  ],
  "children": [
    {
      "name": "Child Name",
      "approxBirth": "1947",
      "personId": "A-2",
      "note": "Direct line"
    }
  ],
  "parents": {
    "fatherId": "A-8",
    "motherId": "A-9"
  },
  "summary": "Concise narrative biography synthesized strictly from cited evidence.",
  "sources": [
    {
      "id": "S-1",
      "title": "1950 U.S. Federal Census, ED 12-34, Sheet 5",
      "url": "https://1950census.archives.gov/...",
      "tier": "direct",
      "quote": "Verbatim transcription snippet",
      "accessedAt": "2026-12-23"
    }
  ],
  "conflicts": [
    "1930 census lists birth year as 1921; birth record and headstone agree on 1920."
  ],
  "warmWith": "Obtain county marriage certificate (1945) to confirm mother's maiden name.",
  "createdAt": "2026-12-23T00:00:00.000Z",
  "updatedAt": "2026-12-23T00:00:00.000Z"
}
```

### Allowed Enum Values
- `status`: `living` | `open` | `in_progress` | `partial` | `complete` | `cold` | `low_confidence`
- `confidence`: `high` | `medium` | `low` | `unverified`
- `claimGrade`: `Established` | `Provisional` | `Lead` | `Conflicted` | `Rejected`
- `sources[].tier`: `direct` | `secondary` | `interpretation` | `inference`

---

## 2. Documents Index (`data/documents.json`)

Maps every file in `evidence/` to structured citations, linked people, and optional transcriptions/translations displayed in the website's Document Lightbox.

```json
{
  "documents": [
    {
      "id": "DOC-001",
      "file": "evidence/census/A4-1950-census-sheet5.jpg",
      "category": "census",
      "title": "1950 U.S. Federal Census — Example Nordgren Household",
      "date": "1950-04-10",
      "place": "City, County, State, USA",
      "personIds": ["A-4", "A-5", "A-2"],
      "archive": "National Archives and Records Administration (NARA)",
      "citation": "1950 U.S. Census, State, County, ED xx-xx, Sheet 5, Line 12.",
      "sourceUrl": "https://1950census.archives.gov/...",
      "transcription": "Verbatim text from the document...",
      "translation": "Optional English translation if original is Swedish/German/etc.",
      "notes": "Reading notes or handwriting clarifications."
    }
  ]
}
```
