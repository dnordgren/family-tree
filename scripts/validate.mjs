#!/usr/bin/env node
/**
 * Validates canonical genealogy data invariants:
 * - JSON structure, enum values, and non-broken parent/child/document links
 * - Evidence image integrity (catches disguised HTML error pages)
 * - Living-person privacy guardrails (zero SSNs, emails, or phone numbers)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PEOPLE_DIR = path.join(ROOT, "data", "people");
const DOCS_PATH = path.join(ROOT, "data", "documents.json");
const EVIDENCE_DIR = path.join(ROOT, "evidence");

const VALID_STATUS = new Set(["living", "open", "in_progress", "partial", "complete", "cold", "low_confidence"]);
const VALID_CONF = new Set(["high", "medium", "low", "unverified"]);
const VALID_GRADE = new Set(["Established", "Provisional", "Lead", "Conflicted", "Rejected"]);

const SSN_RE = /\b\d{3}-\d{2}-\d{4}\b/;
const EMAIL_RE = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
const PHONE_RE = /(?:\+1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/;

const errors = [];
const warnings = [];

// 1. Load & validate people
const people = new Map();
if (fs.existsSync(PEOPLE_DIR)) {
  for (const f of fs.readdirSync(PEOPLE_DIR).filter((x) => x.endsWith(".json")).sort()) {
    const full = path.join(PEOPLE_DIR, f);
    let p;
    try {
      p = JSON.parse(fs.readFileSync(full, "utf8"));
    } catch (e) {
      errors.push(`Invalid JSON in data/people/${f}: ${e.message}`);
      continue;
    }
    const expectedId = f.replace(/\.json$/, "");
    if (p.id !== expectedId) errors.push(`${f}: id "${p.id}" does not match filename "${expectedId}"`);
    if (!VALID_STATUS.has(p.status)) errors.push(`${p.id}: invalid status "${p.status}"`);
    if (!VALID_CONF.has(p.confidence)) errors.push(`${p.id}: invalid confidence "${p.confidence}"`);
    if (p.claimGrade && !VALID_GRADE.has(p.claimGrade)) errors.push(`${p.id}: invalid claimGrade "${p.claimGrade}"`);

    const serialized = JSON.stringify(p);
    if (SSN_RE.test(serialized)) errors.push(`${p.id}: POSSIBLE SSN DETECTED — remove immediately!`);
    if (p.living || p.status === "living") {
      if (EMAIL_RE.test(serialized)) errors.push(`${p.id}: email address found in living person record!`);
      if (PHONE_RE.test(serialized)) errors.push(`${p.id}: phone number found in living person record!`);
    }
    people.set(p.id, p);
  }
}

// 2. Check referential integrity
for (const [id, p] of people) {
  for (const d of p.dependsOn || []) {
    if (!people.has(d)) errors.push(`${id}: dependsOn references missing person "${d}"`);
  }
  for (const b of p.blocks || []) {
    if (!people.has(b)) errors.push(`${id}: blocks references missing person "${b}"`);
  }
  for (const pid of [p.parents?.fatherId, p.parents?.motherId].filter(Boolean)) {
    if (!people.has(pid)) errors.push(`${id}: parents references missing person "${pid}"`);
  }
  if (p.claimGrade === "Established" && !p.living && (!p.sources || p.sources.length === 0)) {
    warnings.push(`${id}: marked Established but has 0 cited sources`);
  }
}

// 3. Validate documents.json
if (fs.existsSync(DOCS_PATH)) {
  try {
    const docData = JSON.parse(fs.readFileSync(DOCS_PATH, "utf8"));
    for (const doc of docData.documents || []) {
      const fp = path.join(ROOT, doc.file || "");
      if (!doc.file || !fs.existsSync(fp)) errors.push(`Document ${doc.id}: missing file "${doc.file}"`);
      for (const pid of doc.personIds || []) {
        if (!people.has(pid)) warnings.push(`Document ${doc.id}: references unknown person "${pid}"`);
      }
    }
  } catch (e) {
    errors.push(`Invalid JSON in data/documents.json: ${e.message}`);
  }
}

// 4. Verify evidence/ files aren't disguised HTML error pages
function checkMagic(filePath) {
  const fd = fs.openSync(filePath, "r");
  const buf = Buffer.alloc(16);
  const n = fs.readSync(fd, buf, 0, 16, 0);
  fs.closeSync(fd);
  const head = buf.subarray(0, n);
  const ascii = head.toString("utf8").trimStart().toLowerCase();
  if (ascii.startsWith("<!doctype") || ascii.startsWith("<html") || ascii.startsWith("<?xml")) {
    return "HTML/XML error page disguised as binary";
  }
  if (n < 8) return "File too small / empty";
  return null;
}

if (fs.existsSync(EVIDENCE_DIR)) {
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (ent.name === ".gitkeep" || ent.name === ".DS_Store") continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (/\.(jpe?g|png|webp|gif|pdf)$/i.test(ent.name)) {
        const problem = checkMagic(full);
        if (problem) errors.push(`${path.relative(ROOT, full)}: ${problem}`);
      }
    }
  };
  walk(EVIDENCE_DIR);
}

console.log(`Validated ${people.size} person record(s).`);
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  WARN: ${w}`);
}
if (errors.length) {
  console.error(`\nErrors (${errors.length}):`);
  for (const e of errors) console.error(`  ERR:  ${e}`);
  process.exit(1);
}
console.log("OK — all invariants and privacy checks passed.");
