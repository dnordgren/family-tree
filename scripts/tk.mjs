#!/usr/bin/env node
/**
 * Concurrency-safe local Ahnentafel person/ticket tracker (with dependencies)
 * and agent-to-agent message bus for backward-first genealogy research.
 *
 * Adapted from Steve Ruiz's genealogy-research skill to operate directly on
 * canonical `data/people/<ID>.json`, append-only `data/people-notes/<ID>/`,
 * and append-only `research/comms/<channel>/`.
 */

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

function parseArgs(argv) {
  const pos = [];
  const flags = {};
  for (const a of argv) {
    if (a.startsWith("--")) {
      const eq = a.indexOf("=");
      if (eq === -1) flags[a.slice(2)] = true;
      else flags[a.slice(2, eq)] = a.slice(eq + 1);
    } else {
      pos.push(a);
    }
  }
  return { pos, flags };
}

const { pos, flags } = parseArgs(process.argv.slice(2));
const ROOT = path.resolve(flags.root || process.env.GENEALOGY_ROOT || process.cwd());
const PEOPLE_DIR = path.join(ROOT, "data", "people");
const NOTES_ROOT = path.join(ROOT, "data", "people-notes");
const LOCKS_DIR = path.join(PEOPLE_DIR, ".locks");
const COMMS_DIR = path.join(ROOT, "research", "comms");

fs.mkdirSync(PEOPLE_DIR, { recursive: true });
fs.mkdirSync(NOTES_ROOT, { recursive: true });
fs.mkdirSync(LOCKS_DIR, { recursive: true });
fs.mkdirSync(COMMS_DIR, { recursive: true });

function uid() {
  return `${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
}
function personPath(id) { return path.join(PEOPLE_DIR, `${id}.json`); }
function notesDir(id) { return path.join(NOTES_ROOT, id); }

function readPerson(id) {
  const p = personPath(id);
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null;
}

function writePersonAtomic(p) {
  p.updatedAt = new Date().toISOString();
  const dest = personPath(p.id);
  const tmp = `${dest}.tmp.${process.pid}.${crypto.randomBytes(3).toString("hex")}`;
  fs.writeFileSync(tmp, JSON.stringify(p, null, 2) + "\n");
  fs.renameSync(tmp, dest);
}

function allPeople() {
  return fs.readdirSync(PEOPLE_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(PEOPLE_DIR, f), "utf8")))
    .sort((a, b) => {
      const na = a.ahnentafel ?? 1e9;
      const nb = b.ahnentafel ?? 1e9;
      return na !== nb ? na - nb : String(a.id).localeCompare(String(b.id));
    });
}

function readBody(rest) {
  if (flags.file) return fs.readFileSync(flags.file, "utf8").trim();
  if (rest.length > 0) return rest.join(" ").trim();
  if (!process.stdin.isTTY) return fs.readFileSync(0, "utf8").trim();
  return "";
}

function cmdCreate() {
  const id = pos[1];
  if (!id) throw new Error("Usage: tk create <ID> --title=... [--rel=...] [--sex=M|F|U] [--status=...] [--grade=...] [--deps=A-1]");
  if (readPerson(id) && !flags.force) throw new Error(`Record ${id} already exists (use --force or update)`);
  const ahnMatch = /^A-(\d+)$/.exec(id);
  const isCollateral = /^C-(\d+)$/.test(id);
  const ahnentafel = flags.ahn ? Number(flags.ahn) : ahnMatch ? Number(ahnMatch[1]) : null;
  const gen = flags.gen ? Number(flags.gen) : ahnentafel ? Math.floor(Math.log2(ahnentafel)) + 1 : null;
  const deps = flags.deps ? String(flags.deps).split(",").map((s) => s.trim()).filter(Boolean) : [];
  const living = flags.status === "living" || flags.living === "true" || flags.living === true;
  const now = new Date().toISOString();

  const p = {
    id,
    kind: isCollateral ? "collateral" : "ancestor",
    ahnentafel,
    generation: gen,
    relation: flags.rel || "",
    title: flags.title || id,
    name: {
      given: flags.given || "",
      middle: flags.middle || "",
      surname: flags.surname || "",
      maidenName: flags.maiden || null,
      variants: [],
    },
    sex: flags.sex || (ahnentafel && ahnentafel > 1 ? (ahnentafel % 2 === 0 ? "M" : "F") : "U"),
    living,
    status: flags.status || (living ? "living" : "open"),
    confidence: flags.conf || "unverified",
    claimGrade: flags.grade || (living ? "Established" : "Lead"),
    dependsOn: deps,
    blocks: [],
    assignee: flags.assignee || null,
    birth: { date: "", dateDisplay: "", place: "", grade: "Lead", sourceIds: [] },
    death: { date: "", dateDisplay: "", place: "", grade: "Lead", sourceIds: [] },
    burial: { cemetery: "", place: "", plot: "", findAGraveId: "", grade: "Lead", sourceIds: [] },
    occupations: [],
    events: [],
    marriages: [],
    children: [],
    parents: { fatherId: null, motherId: null },
    summary: flags.summary || "",
    sources: [],
    conflicts: [],
    warmWith: flags.warm || "",
    createdAt: now,
    updatedAt: now,
  };

  writePersonAtomic(p);
  for (const d of deps) {
    const dt = readPerson(d);
    if (dt) {
      if (!dt.blocks.includes(id)) dt.blocks.push(id);
      if (ahnentafel && dt.ahnentafel) {
        if (ahnentafel === dt.ahnentafel * 2) dt.parents = { ...(dt.parents || {}), fatherId: id };
        if (ahnentafel === dt.ahnentafel * 2 + 1) dt.parents = { ...(dt.parents || {}), motherId: id };
      }
      writePersonAtomic(dt);
    }
  }
  console.log(`Created ${id}: ${p.title} [${p.status}/${p.confidence}/${p.claimGrade}] deps=${deps.join(",") || "none"}`);
}

function cmdUpdate() {
  const id = pos[1];
  const p = readPerson(id);
  if (!p) throw new Error(`Record ${id} not found`);
  for (const [k, f] of [
    ["title", "title"],
    ["rel", "relation"],
    ["status", "status"],
    ["conf", "confidence"],
    ["grade", "claimGrade"],
    ["sex", "sex"],
    ["summary", "summary"],
    ["warm", "warmWith"],
  ]) {
    if (flags[k] !== undefined) p[f] = flags[k];
  }
  if (flags.living !== undefined) p.living = flags.living === "true" || flags.living === true;
  if (flags.status === "living") p.living = true;
  if (flags.assignee !== undefined) p.assignee = flags.assignee === "none" ? null : flags.assignee;
  if (flags.deps !== undefined) p.dependsOn = String(flags.deps).split(",").map((s) => s.trim()).filter(Boolean);
  writePersonAtomic(p);
  console.log(`Updated ${id}: ${p.title} [${p.status}/${p.confidence}/${p.claimGrade}]`);
}

function cmdDep() {
  const [, parentId, childId] = pos;
  const pt = readPerson(parentId), ct = readPerson(childId);
  if (!pt) throw new Error(`Record ${parentId} not found`);
  if (!ct) throw new Error(`Record ${childId} not found`);
  if (!pt.dependsOn.includes(childId)) { pt.dependsOn.push(childId); writePersonAtomic(pt); }
  if (!ct.blocks.includes(parentId)) { ct.blocks.push(parentId); writePersonAtomic(ct); }
  console.log(`Linked: ${parentId} depends on ${childId}`);
}

function cmdNote() {
  const id = pos[1];
  if (!id || !readPerson(id)) throw new Error(`Record ${id} not found`);
  const from = flags.from || "unknown";
  const kind = flags.kind || "note";
  const body = readBody(pos.slice(2));
  if (!body) throw new Error("Note body is required");
  const dir = notesDir(id);
  fs.mkdirSync(dir, { recursive: true });
  const fname = `${uid()}-${from.replace(/[^a-zA-Z0-9_-]/g, "_")}.json`;
  fs.writeFileSync(
    path.join(dir, fname),
    JSON.stringify({ id: fname, personId: id, from, kind, at: new Date().toISOString(), body }, null, 2) + "\n"
  );
  console.log(`Added [${kind}] note to ${id} from ${from}`);
}

function cmdShow() {
  const id = pos[1];
  const p = readPerson(id);
  if (!p) throw new Error(`Record ${id} not found`);
  console.log(`=== ${p.id}: ${p.title} ===`);
  console.log(`Gen: ${p.generation ?? "-"} | Relation: ${p.relation || "-"} | Status: ${p.status} | Conf: ${p.confidence} | Grade: ${p.claimGrade || "-"}`);
  console.log(`Depends on: ${(p.dependsOn || []).join(", ") || "none"} | Blocks: ${(p.blocks || []).join(", ") || "none"} | Assignee: ${p.assignee || "-"}`);
  if (p.summary) console.log(`Summary: ${p.summary}`);
  if (p.warmWith) console.log(`Warm with: ${p.warmWith}`);
  console.log(`Sources: ${(p.sources || []).length} | Conflicts: ${(p.conflicts || []).length} | Updated: ${p.updatedAt}`);
  const dir = notesDir(id);
  if (fs.existsSync(dir)) {
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
    if (files.length) {
      console.log(`\n--- Notes (${files.length}) ---`);
      for (const f of files) {
        const n = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
        console.log(`[${n.at}] (${n.kind}) ${n.from}:\n${n.body}\n`);
      }
    }
  }
}

function cmdList() {
  let list = allPeople();
  if (flags.status) { const w = new Set(String(flags.status).split(",")); list = list.filter((t) => w.has(t.status)); }
  if (flags.gen) list = list.filter((t) => String(t.generation) === String(flags.gen));
  console.log(`ID     Gen  Status          Grade        Conf        Deps        Title`);
  console.log(`-----  ---  --------------  -----------  ----------  ----------  -----`);
  for (const t of list) {
    console.log(
      `${String(t.id).padEnd(5)}  ${String(t.generation ?? "-").padEnd(3)}  ${String(t.status).padEnd(14)}  ${String(t.claimGrade || "-").padEnd(11)}  ${String(t.confidence).padEnd(10)}  ${((t.dependsOn || []).join(",") || "-").padEnd(10)}  ${t.title}`
    );
  }
  console.log(`\nTotal: ${list.length}`);
}

function cmdReady() {
  const byId = new Map(allPeople().map((t) => [t.id, t]));
  const okDep = new Set(["complete", "partial", "living", "in_progress"]);
  const ready = [...byId.values()].filter(
    (t) => ["open", "partial"].includes(t.status) && (t.dependsOn || []).every((d) => okDep.has(byId.get(d)?.status))
  );
  console.log(`=== Ready research targets (${ready.length}) ===`);
  for (const t of ready) {
    console.log(`- ${t.id} [G${t.generation ?? "?"} ${t.status}/${t.claimGrade || t.confidence}] ${t.title} (${t.relation})`);
  }
}

function cmdTree() {
  const all = allPeople();
  const byAhn = new Map(all.filter((t) => t.ahnentafel).map((t) => [t.ahnentafel, t]));
  const icon = { complete: "✓", partial: "◐", in_progress: "⟳", open: "○", cold: "❄", low_confidence: "?", living: "●" };
  if (!byAhn.has(1)) {
    console.log("No A-1 proband record yet. Fill in SEED.md to bootstrap the tree.");
    return;
  }
  function walk(n, prefix = "", isLast = true) {
    const t = byAhn.get(n);
    if (!t) return;
    const conn = n === 1 ? "" : isLast ? "└── " : "├── ";
    console.log(`${prefix}${conn}${icon[t.status] || "·"} ${t.id} ${t.title} [${t.status}/${t.claimGrade || t.confidence}]`);
    const next = n === 1 ? "" : prefix + (isLast ? "    " : "│   ");
    const hasF = byAhn.has(n * 2), hasM = byAhn.has(n * 2 + 1);
    if (hasF) walk(n * 2, next, !hasM);
    if (hasM) walk(n * 2 + 1, next, true);
  }
  walk(1);
  const collaterals = all.filter((t) => t.kind === "collateral");
  if (collaterals.length) {
    console.log(`\nCollaterals (${collaterals.length}):`);
    for (const c of collaterals) console.log(`  ${icon[c.status] || "·"} ${c.id} ${c.title} (${c.relation}) [${c.status}]`);
  }
}

function cmdPost() {
  const ch = (flags.ch || "general").replace(/[^a-zA-Z0-9_-]/g, "_");
  const from = flags.from || "unknown", to = flags.to || "all", ref = flags.ref || "";
  const body = readBody(pos.slice(1));
  if (!body) throw new Error("Message body required");
  const dir = path.join(COMMS_DIR, ch);
  fs.mkdirSync(dir, { recursive: true });
  const fname = `${uid()}-${from.replace(/[^a-zA-Z0-9_-]/g, "_")}.json`;
  fs.writeFileSync(
    path.join(dir, fname),
    JSON.stringify({ id: fname, channel: ch, from, to, ref, at: new Date().toISOString(), body }, null, 2) + "\n"
  );
  console.log(`Posted to #${ch} from ${from} (to=${to}${ref ? `, ref=${ref}` : ""})`);
}

function cmdInbox() {
  const chFilter = flags.ch || "all", toFilter = flags.to || null;
  const since = flags.since ? Date.parse(flags.since) : 0, limit = Number(flags.limit || 40);
  const channels = chFilter === "all"
    ? fs.readdirSync(COMMS_DIR).filter((d) => fs.statSync(path.join(COMMS_DIR, d)).isDirectory())
    : [chFilter];
  const msgs = [];
  for (const ch of channels) {
    const dir = path.join(COMMS_DIR, ch);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
      try {
        const m = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
        if (Date.parse(m.at) < since) continue;
        if (toFilter && m.to !== "all" && m.to !== toFilter) continue;
        msgs.push(m);
      } catch {}
    }
  }
  msgs.sort((a, b) => a.at.localeCompare(b.at));
  const slice = msgs.slice(-limit);
  console.log(`=== Inbox (${slice.length}/${msgs.length} messages) ===`);
  for (const m of slice) {
    console.log(`[${m.at}] #${m.channel} ${m.from} -> ${m.to}${m.ref ? ` [${m.ref}]` : ""}:\n  ${m.body.replace(/\n/g, "\n  ")}`);
  }
}

function cmdClaim() {
  const id = pos[1], by = flags.by || "unknown";
  if (!id || !readPerson(id)) throw new Error(`Record ${id} not found`);
  const lock = path.join(LOCKS_DIR, `${id}.lock`);
  try {
    fs.writeFileSync(lock, JSON.stringify({ by, at: new Date().toISOString() }), { flag: "wx" });
    const t = readPerson(id);
    t.assignee = by;
    if (t.status === "open") t.status = "in_progress";
    writePersonAtomic(t);
    console.log(`Claimed ${id} by ${by}`);
  } catch {
    console.error(`ALREADY CLAIMED: ${id} -> ${fs.readFileSync(lock, "utf8")}`);
    process.exit(2);
  }
}

function cmdRelease() {
  const id = pos[1];
  try { fs.unlinkSync(path.join(LOCKS_DIR, `${id}.lock`)); } catch {}
  const t = readPerson(id);
  if (t) { t.assignee = null; writePersonAtomic(t); }
  console.log(`Released ${id}`);
}

const cmds = {
  create: cmdCreate,
  update: cmdUpdate,
  dep: cmdDep,
  note: cmdNote,
  show: cmdShow,
  list: cmdList,
  ready: cmdReady,
  tree: cmdTree,
  post: cmdPost,
  inbox: cmdInbox,
  claim: cmdClaim,
  release: cmdRelease,
};

try {
  const fn = cmds[pos[0]];
  if (!fn) console.log(`Commands: ${Object.keys(cmds).join(", ")} (root: ${ROOT})`);
  else fn();
} catch (e) {
  console.error("ERROR:", e.message);
  process.exit(1);
}
