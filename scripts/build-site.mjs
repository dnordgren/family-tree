#!/usr/bin/env node
/**
 * Builds the static website bundle into `dist/` for https://tree.nordg.ren.
 *
 * - Compiles `data/people/*.json`, `data/documents.json`, and `data/stories/*.md`
 *   into `dist/data/tree.json`.
 * - Enforces living-person redaction by default (`--public` default; pass `--private`
 *   only for local unredacted preview).
 * - Copies `site/` static frontend + `robots.txt` + optional local `evidence/` into `dist/`.
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const isPrivate = args.includes("--private");
const isPublic = !isPrivate;

import { biographies, captions } from "./public-copy.mjs";

const ROOT = process.cwd();
const PEOPLE_DIR = path.join(ROOT, "data", "people");
const DOCS_PATH = path.join(ROOT, "data", "documents.json");
const STORIES_DIR = path.join(ROOT, "data", "stories");
const EVIDENCE_DIR = path.join(ROOT, "evidence");
const SITE_DIR = path.join(ROOT, "site");
const DIST_DIR = path.join(ROOT, "dist");

function readJson(p, fallback) {
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : fallback;
}

// 1. Load canonical people
const rawPeople = fs.existsSync(PEOPLE_DIR)
  ? fs.readdirSync(PEOPLE_DIR)
      .filter((f) => f.endsWith(".json"))
      .map((f) => JSON.parse(fs.readFileSync(path.join(PEOPLE_DIR, f), "utf8")))
      .sort((a, b) => {
        const na = a.ahnentafel ?? 1e9;
        const nb = b.ahnentafel ?? 1e9;
        return na !== nb ? na - nb : String(a.id).localeCompare(String(b.id));
      })
  : [];

const livingIds = new Set(rawPeople.filter((p) => p.living || p.status === "living").map((p) => p.id));

// 2. Load documents + auto-discovered evidence scans
const rawDocs = readJson(DOCS_PATH, { documents: [] }).documents || [];
const seenFiles = new Set(rawDocs.map((d) => d.file));
const discoveredDocs = [];

if (fs.existsSync(EVIDENCE_DIR)) {
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === ".gitkeep" || ent.name === ".DS_Store" || ent.name === "MANIFEST.md") continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (/\.(jpe?g|png|webp|gif|pdf)$/i.test(ent.name)) {
        const rel = path.relative(ROOT, full).split(path.sep).join("/");
        if (seenFiles.has(rel)) continue;
        const cat = rel.split("/")[1] || "records";
        const matches = ent.name.match(/\b[AC]-\d+|\b[AC]\d+(?=-|_|\.)/g) || [];
        const personIds = [...new Set(matches.map((m) => (m.includes("-") ? m : `${m[0]}-${m.slice(1)}`)))];
        discoveredDocs.push({
          id: `AUTO-${discoveredDocs.length + 1}`,
          file: rel,
          category: cat,
          title: ent.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
          date: "",
          place: "",
          personIds,
          archive: "",
          citation: "",
          sourceUrl: "",
          transcription: "",
          translation: "",
          notes: "",
        });
      }
    }
  };
  walk(EVIDENCE_DIR);
}

const allDocs = [...rawDocs, ...discoveredDocs].filter((doc) => {
  if (!isPublic) return true;
  if (doc.public === false) return false;
  // Never expose documents attached exclusively to living people unless explicitly marked public: true
  const pids = doc.personIds || [];
  if (pids.length > 0 && pids.every((id) => livingIds.has(id)) && doc.public !== true) return false;
  return true;
});

// 3. Load stories (data/stories/*.md)
const stories = [];
if (fs.existsSync(STORIES_DIR)) {
  for (const f of fs.readdirSync(STORIES_DIR).filter((x) => x.endsWith(".md")).sort()) {
    const raw = fs.readFileSync(path.join(STORIES_DIR, f), "utf8").trim();
    if (!raw) continue;
    const lines = raw.split(/\r?\n/);
    let title = f.replace(/\.md$/, "").replace(/[-_]+/g, " ");
    let year = "";
    let personIds = [];
    let bodyStart = 0;
    if (lines[0]?.startsWith("# ")) {
      title = lines[0].slice(2).trim();
      bodyStart = 1;
    }
    const metaMatch = raw.match(/<!--\s*meta:\s*(\{[\s\S]*?\})\s*-->/);
    if (metaMatch) {
      try {
        const m = JSON.parse(metaMatch[1]);
        if (m.year) year = String(m.year);
        if (Array.isArray(m.personIds)) personIds = m.personIds;
        if (m.title) title = m.title;
      } catch {}
    }
    const body = lines.slice(bodyStart).join("\n").replace(/<!--\s*meta:[\s\S]*?-->/g, "").trim();
    stories.push({ id: f.replace(/\.md$/, ""), title, year, personIds, body });
  }
  stories.sort((a, b) => {
    const ya = Number((a.year || "").match(/\d{4}/)?.[0] || 9999);
    const yb = Number((b.year || "").match(/\d{4}/)?.[0] || 9999);
    return ya !== yb ? ya - yb : a.id.localeCompare(b.id);
  });
}

// 4. Redact living persons for public builds
function formatPublicName(p) {
  const cleanTitle = (p.title || p.id).replace(/\s*\([^)]*\d{4}[^)]*\)\s*$/, "").trim();
  if (cleanTitle) return cleanTitle;
  const given = [p.name?.given, p.name?.middle].filter(Boolean).join(" ").trim();
  const sur = p.name?.surname || "";
  const maiden = p.name?.maidenName ? ` (née ${p.name.maidenName})` : "";
  return `${given} ${sur}${maiden}`.trim() || p.id;
}

const people = rawPeople.map((p) => {
  const isLiving = Boolean(p.living || p.status === "living");
  const docIds = allDocs.filter((d) => (d.personIds || []).includes(p.id)).map((d) => d.id);

  if (isPublic && isLiving) {
    return {
      id: p.id,
      kind: p.kind || "ancestor",
      ahnentafel: p.ahnentafel ?? null,
      generation: p.generation ?? null,
      relation: p.relation || "",
      title: formatPublicName(p),
      name: {
        given: p.name?.given || "",
        middle: p.name?.middle || "",
        surname: p.name?.surname || "",
        maidenName: p.name?.maidenName || null,
        variants: [],
      },
      sex: p.sex || "U",
      living: true,
      status: "living",
      confidence: "high",
      claimGrade: "Established",
      parents: p.parents || { fatherId: null, motherId: null },
      marriages: (p.marriages || []).map((m) => ({
        spouseId: m.spouseId || null,
        spouseName: m.spouseName || "",
      })),
      children: (p.children || []).map((c) => ({
        name: c.name || "",
        personId: c.personId || null,
        note: c.note || "",
      })),
      documentIds: docIds,
    };
  }

  return {
    id: p.id,
    kind: p.kind || "ancestor",
    ahnentafel: p.ahnentafel ?? null,
    generation: p.generation ?? null,
    relation: p.relation || "",
    title: p.title || p.id,
    name: p.name || { given: "", middle: "", surname: "", maidenName: null, variants: [] },
    sex: p.sex || "U",
    living: isLiving,
    status: p.status || "open",
    confidence: p.confidence || "unverified",
    claimGrade: p.claimGrade || "Lead",
    birth: p.birth || { date: "", dateDisplay: "", place: "", grade: "Lead", sourceIds: [] },
    death: p.death || { date: "", dateDisplay: "", place: "", grade: "Lead", sourceIds: [] },
    burial: p.burial || { cemetery: "", place: "", plot: "", findAGraveId: "", grade: "Lead", sourceIds: [] },
    occupations: p.occupations || [],
    events: p.events || [],
    marriages: p.marriages || [],
    children: p.children || [],
    parents: p.parents || { fatherId: null, motherId: null },
    summary: (isPublic && p.id === `A-${p.ahnentafel}` && biographies[p.ahnentafel]) || p.summary || "",
    sources: p.sources || [],
    conflicts: p.conflicts || [],
    warmWith: p.warmWith || "",
    documentIds: docIds,
    updatedAt: p.updatedAt || "",
  };
});

// 5. Compute stats
const byStatus = {};
const byGrade = {};
let maxGeneration = 0;
for (const p of people) {
  byStatus[p.status] = (byStatus[p.status] || 0) + 1;
  byGrade[p.claimGrade] = (byGrade[p.claimGrade] || 0) + 1;
  if (p.generation && p.generation > maxGeneration) maxGeneration = p.generation;
}

const payload = {
  meta: {
    title: "Nordgren Family Tree",
    subtitle: "Rooted in Evelyn Nordgren — Paternal (Nordgren · Brinkman) & Maternal (Peterson · Tussing · Harker)",
    domain: "tree.nordg.ren",
    publicBuild: isPublic,
    generatedAt: new Date().toISOString(),
  },
  stats: {
    totalPeople: people.length,
    ancestors: people.filter((p) => p.kind !== "collateral").length,
    collaterals: people.filter((p) => p.kind === "collateral").length,
    livingCount: people.filter((p) => p.living).length,
    documentCount: allDocs.length,
    storyCount: stories.length,
    maxGeneration,
    byStatus,
    byGrade,
  },
  people,
  documents: allDocs.map(doc => {
    const copy = isPublic && captions[doc.id];
    return copy ? { ...doc, title: `${copy[0]} in the 1950 census`, notes: copy[1] } : doc;
  }),
  stories,
};

// 6. Emit dist/
fs.rmSync(DIST_DIR, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST_DIR, "data"), { recursive: true });

if (fs.existsSync(SITE_DIR)) {
  fs.cpSync(SITE_DIR, DIST_DIR, { recursive: true });
}

fs.writeFileSync(path.join(DIST_DIR, "data", "tree.json"), JSON.stringify(payload, null, 2) + "\n");

// Anti-indexing robots.txt
fs.writeFileSync(path.join(DIST_DIR, "robots.txt"), "User-agent: *\nDisallow: /\n");

// Copy local evidence files if present (non-gitkeep)
if (fs.existsSync(EVIDENCE_DIR)) {
  const copyEvidence = (src, dest) => {
    for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
      if (ent.name === ".gitkeep" || ent.name === ".DS_Store") continue;
      const s = path.join(src, ent.name);
      const d = path.join(dest, ent.name);
      if (ent.isDirectory()) copyEvidence(s, d);
      else {
        fs.mkdirSync(path.dirname(d), { recursive: true });
        fs.copyFileSync(s, d);
      }
    }
  };
  copyEvidence(EVIDENCE_DIR, path.join(DIST_DIR, "evidence"));
}

// Copy public GEDCOM if generated
const publicGed = path.join(ROOT, "export", "family-public.ged");
if (fs.existsSync(publicGed)) {
  fs.copyFileSync(publicGed, path.join(DIST_DIR, "data", "family.ged"));
}

console.log(
  `Built dist/ (${people.length} people, ${allDocs.length} documents, ${stories.length} stories, public=${isPublic})`
);
