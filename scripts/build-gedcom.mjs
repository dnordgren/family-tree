#!/usr/bin/env node
/**
 * Compiles canonical `data/people/*.json` into a portable GEDCOM 5.5.1 file.
 *
 * Usage:
 *   node scripts/build-gedcom.mjs [--public] [--out=export/family.ged]
 */

import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const isPublic = args.includes("--public");
const outFlag = args.find((a) => a.startsWith("--out="));
const ROOT = process.cwd();
const PEOPLE_DIR = path.join(ROOT, "data", "people");
const OUT_FILE = path.resolve(
  ROOT,
  outFlag ? outFlag.slice(6) : isPublic ? "export/family-public.ged" : "export/family.ged"
);

const people = fs.existsSync(PEOPLE_DIR)
  ? fs.readdirSync(PEOPLE_DIR)
      .filter((f) => f.endsWith(".json"))
      .map((f) => JSON.parse(fs.readFileSync(path.join(PEOPLE_DIR, f), "utf8")))
      .sort((a, b) => (a.ahnentafel ?? 1e9) - (b.ahnentafel ?? 1e9))
  : [];

const gedId = (id) => `@I${id.replace(/[^A-Za-z0-9]/g, "")}@`;
const safeLine = (s) => String(s || "").replace(/\r?\n/g, " ").trim();

const lines = [
  "0 HEAD",
  "1 SOUR NORDGREN_FAMILY_TREE",
  "2 NAME Nordgren Family Tree Repo",
  "2 VERS 0.1.0",
  "1 GEDC",
  "2 VERS 5.5.1",
  "2 FORM LINEAGE-LINKED",
  "1 CHAR UTF-8",
];

// Build FAM records from parent pairs
const famKeyToId = new Map();
const families = [];
const childToFam = new Map();
const spouseToFams = new Map();

function ensureFam(fatherId, motherId) {
  const key = `${fatherId || ""}|${motherId || ""}`;
  if (!famKeyToId.has(key)) {
    const fid = `@F${families.length + 1}@`;
    famKeyToId.set(key, fid);
    families.push({ id: fid, husb: fatherId || null, wife: motherId || null, children: [] });
    if (fatherId) {
      if (!spouseToFams.has(fatherId)) spouseToFams.set(fatherId, new Set());
      spouseToFams.get(fatherId).add(fid);
    }
    if (motherId) {
      if (!spouseToFams.has(motherId)) spouseToFams.set(motherId, new Set());
      spouseToFams.get(motherId).add(fid);
    }
  }
  return families.find((f) => f.id === famKeyToId.get(key));
}

for (const p of people) {
  const f = p.parents?.fatherId || null;
  const m = p.parents?.motherId || null;
  if (f || m) {
    const fam = ensureFam(f, m);
    fam.children.push(p.id);
    childToFam.set(p.id, fam.id);
  }
}

// Emit INDI records
for (const p of people) {
  const redact = isPublic && (p.living || p.status === "living");
  lines.push(`0 ${gedId(p.id)} INDI`);
  if (redact) {
    lines.push("1 NAME Living //");
  } else {
    const given = [p.name?.given, p.name?.middle].filter(Boolean).join(" ").trim();
    const sur = p.name?.maidenName || p.name?.surname || "";
    const fullName = given || sur ? `${given} /${sur}/`.trim() : safeLine(p.title);
    lines.push(`1 NAME ${fullName}`);
  }
  if (p.sex === "M" || p.sex === "F") lines.push(`1 SEX ${p.sex}`);

  if (!redact) {
    if (p.birth?.dateDisplay || p.birth?.date || p.birth?.place) {
      lines.push("1 BIRT");
      if (p.birth.dateDisplay || p.birth.date) lines.push(`2 DATE ${safeLine(p.birth.dateDisplay || p.birth.date)}`);
      if (p.birth.place) lines.push(`2 PLAC ${safeLine(p.birth.place)}`);
    }
    if (p.death?.dateDisplay || p.death?.date || p.death?.place) {
      lines.push("1 DEAT");
      if (p.death.dateDisplay || p.death.date) lines.push(`2 DATE ${safeLine(p.death.dateDisplay || p.death.date)}`);
      if (p.death.place) lines.push(`2 PLAC ${safeLine(p.death.place)}`);
    }
    if (p.burial?.cemetery || p.burial?.place) {
      lines.push("1 BURI");
      const bPlace = [p.burial.cemetery, p.burial.place].filter(Boolean).join(", ");
      lines.push(`2 PLAC ${safeLine(bPlace)}`);
    }
    for (const occ of p.occupations || []) {
      lines.push(`1 OCCU ${safeLine(occ)}`);
    }
    if (p.summary) {
      lines.push(`1 NOTE [${p.claimGrade || p.confidence}] ${safeLine(p.summary)}`);
    }
    for (const s of p.sources || []) {
      lines.push(`1 NOTE Source (${s.tier || "cited"}): ${safeLine(s.title)}${s.url ? ` — ${s.url}` : ""}`);
    }
  }

  if (childToFam.has(p.id)) lines.push(`1 FAMC ${childToFam.get(p.id)}`);
  for (const fid of spouseToFams.get(p.id) || []) lines.push(`1 FAMS ${fid}`);
}

// Emit FAM records
for (const fam of families) {
  lines.push(`0 ${fam.id} FAM`);
  if (fam.husb) lines.push(`1 HUSB ${gedId(fam.husb)}`);
  if (fam.wife) lines.push(`1 WIFE ${gedId(fam.wife)}`);
  for (const cid of fam.children) lines.push(`1 CHIL ${gedId(cid)}`);
}

lines.push("0 TRLR");

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, lines.join("\n") + "\n");
console.log(`Wrote ${OUT_FILE} (${people.length} individuals, ${families.length} families, public=${isPublic})`);
