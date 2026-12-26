const state = {
  data: null,
  byId: new Map(),
  byAhn: new Map(),
  docById: new Map(),
  allDocuments: [],
  personDocsMap: new Map(),
  activeView: "tree",
  treeMode: "vertical",
  docViewMode: "all",
  pedigreeFitted: false,
  selectedId: null,
  scale: 1,
  searchQuery: "",
  statusFilter: "",
  docPersonFilter: "",
  docCategoryFilter: "",
  docTypeFilter: "",
};

const CATEGORY_LABELS = {
  census: "Census & Household",
  "vital-records": "Vital & Parish",
  "obituaries-and-clippings": "Obituaries & Clippings",
  headstones: "Headstones & Cemeteries",
  "military-and-civic": "Military & Civic",
  portraits: "Portraits",
  other: "Other & Leads",
};

const els = {
  title: document.getElementById("site-title"),
  subtitle: document.getElementById("site-subtitle"),
  navBtns: [...document.querySelectorAll(".nav-btn")],
  navDocCount: document.getElementById("nav-doc-count"),
  navStoryCount: document.getElementById("nav-story-count"),
  search: document.getElementById("global-search"),
  matchCount: document.getElementById("match-count"),
  statusFilter: document.getElementById("status-filter"),
  modeVertical: document.getElementById("mode-vertical"),
  modePedigree: document.getElementById("mode-pedigree"),
  modeFan: document.getElementById("mode-fan"),
  treeBranchControls: document.getElementById("tree-branch-controls"),
  pedigreeZoomControls: document.getElementById("pedigree-zoom-controls"),
  verticalCanvas: document.getElementById("vertical-canvas"),
  pedigreeCanvas: document.getElementById("pedigree-canvas"),
  fanCanvas: document.getElementById("fan-canvas"),
  btnExpand: document.getElementById("btn-expand"),
  btnCollapse: document.getElementById("btn-collapse"),
  btnZoomOut: document.getElementById("btn-zoom-out"),
  btnZoomFit: document.getElementById("btn-zoom-fit"),
  btnZoomIn: document.getElementById("btn-zoom-in"),
  views: {
    tree: document.getElementById("view-tree"),
    documents: document.getElementById("view-documents"),
    stories: document.getElementById("view-stories"),
  },
  docsSummary: document.getElementById("docs-summary"),
  docsModeAll: document.getElementById("docs-mode-all"),
  docsModePerson: document.getElementById("docs-mode-person"),
  docPersonFilter: document.getElementById("doc-person-filter"),
  docCatFilter: document.getElementById("doc-category-filter"),
  docTypeFilter: document.getElementById("doc-type-filter"),
  docsContent: document.getElementById("documents-content"),
  storiesList: document.getElementById("stories-list"),
  drawer: document.getElementById("person-drawer"),
  drawerEyebrow: document.getElementById("drawer-eyebrow"),
  drawerName: document.getElementById("drawer-name"),
  drawerBadges: document.getElementById("drawer-badges"),
  drawerClose: document.getElementById("drawer-close"),
  drawerDocCount: document.getElementById("drawer-doc-count"),
  tabs: [...document.querySelectorAll(".drawer-tabs [role='tab']")],
  panels: [...document.querySelectorAll(".drawer-panels [role='tabpanel']")],
  panelOverview: document.getElementById("panel-overview-body"),
  panelFamily: document.getElementById("panel-family-body"),
  panelDocs: document.getElementById("panel-docs-body"),
  panelSources: document.getElementById("panel-sources-body"),
  lightbox: document.getElementById("lightbox"),
  lbImg: document.getElementById("lb-img"),
  lbPdf: document.getElementById("lb-pdf"),
  lbTitle: document.getElementById("lb-title"),
  lbMeta: document.getElementById("lb-meta"),
  lbPeople: document.getElementById("lb-people"),
  lbCitation: document.getElementById("lb-citation"),
  lbTranscription: document.getElementById("lb-transcription"),
  lbTranslation: document.getElementById("lb-translation"),
  lbNotes: document.getElementById("lb-notes"),
  lbCounter: document.getElementById("lb-counter"),
  lbZoomToggle: document.getElementById("lb-zoom-toggle"),
  lbOpenRaw: document.getElementById("lb-open-raw"),
};

function esc(s) {
  return String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

function extractSpanYear(vital) {
  if (!vital) return "";
  const iso = (vital.date || "").match(/\d{4}/)?.[0];
  if (iso) return iso;
  const disp = String(vital.dateDisplay || "").trim();
  if (!disp || /^(unknown|fl\.?)/i.test(disp)) return "";
  const y = disp.match(/\d{4}/)?.[0];
  if (!y) return "";
  if (/^(aft\.?|after)\b/i.test(disp)) return `aft. ${y}`;
  if (/^(bef\.?|before)\b/i.test(disp)) return `bef. ${y}`;
  return y;
}

function yearSpan(p) {
  if (p.living) return "";
  const b = extractSpanYear(p.birth);
  const d = extractSpanYear(p.death);
  if (!b && !d) {
    const fl = (p.title || "").match(/\b(fl\.\s*\d{4})/i)?.[1];
    return fl || "";
  }
  return `${b || "?"} – ${d || "?"}`;
}

function primaryPlace(p) {
  if (p.living) return "";
  return p.birth?.place || p.death?.place || p.burial?.place || "";
}

function personSearchHaystack(p) {
  return [
    p.id,
    p.title,
    p.relation,
    p.name?.maidenName,
    ...(p.name?.variants || []),
    p.living ? "living" : primaryPlace(p),
    p.living ? "" : p.summary,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function matchesFilters(p) {
  const q = state.searchQuery;
  const st = state.statusFilter;
  const okQ = !q || personSearchHaystack(p).includes(q);
  const okSt = !st || (st === "living" ? p.living : p.status === st);
  return okQ && okSt;
}

// --- View Switching ---
function setActiveView(viewName) {
  state.activeView = viewName;
  for (const btn of els.navBtns) {
    const active = btn.dataset.view === viewName;
    if (active) btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  }
  for (const [key, pane] of Object.entries(els.views)) {
    pane.hidden = key !== viewName;
  }
  updateMatchCount();
}

function setDocViewMode(mode) {
  state.docViewMode = mode;
  const isAll = mode === "all";
  els.docsModeAll.classList.toggle("active", isAll);
  els.docsModeAll.setAttribute("aria-pressed", String(isAll));
  els.docsModePerson.classList.toggle("active", !isAll);
  els.docsModePerson.setAttribute("aria-pressed", String(!isAll));
  renderDocumentsGallery();
}

function setTreeMode(mode) {
  state.treeMode = mode;
  const isVert = mode === "vertical";
  const isPed = mode === "pedigree";
  const isFan = mode === "fan";
  els.modeVertical.classList.toggle("active", isVert);
  els.modeVertical.setAttribute("aria-pressed", String(isVert));
  els.modePedigree.classList.toggle("active", isPed);
  els.modePedigree.setAttribute("aria-pressed", String(isPed));
  els.modeFan.classList.toggle("active", isFan);
  els.modeFan.setAttribute("aria-pressed", String(isFan));

  els.verticalCanvas.hidden = !isVert;
  els.pedigreeCanvas.hidden = !isPed;
  els.fanCanvas.hidden = !isFan;
  els.treeBranchControls.hidden = isFan;
  els.pedigreeZoomControls.hidden = !isPed;

  if (isFan) renderFanChart();
  if (isPed && !state.pedigreeFitted) {
    state.pedigreeFitted = true;
    fitPedigree(false);
  }
}

// --- Vertical Indented Tree Rendering ---
function countAncestors(ahn) {
  let count = 0;
  for (const next of [ahn * 2, ahn * 2 + 1]) {
    if (state.byAhn.has(next)) count += 1 + countAncestors(next);
  }
  return count;
}

function compactRelation(p) {
  if (!p.relation) return p.generation ? `Gen ${p.generation}` : "";
  return p.relation.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

function compactPlace(p) {
  const raw = primaryPlace(p);
  if (!raw) return "";
  return raw.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

function renderVerticalCard(p, hasParents, hiddenCount = 0) {
  const docs = (p.documentIds || []).length;
  const span = yearSpan(p);
  const place = compactPlace(p);
  const rel = compactRelation(p);
  const qColor = p.ahnentafel ? quadrantColor(p.ahnentafel).stroke : "";
  const subParts = [];
  if (p.living) {
    subParts.push(`<span class="living-tag">Living</span>`);
  } else {
    if (span) subParts.push(`<span>${esc(span)}</span>`);
    else subParts.push(`<span>${esc(p.claimGrade || p.status)}</span>`);
    if (place) subParts.push(`<span class="vtree-place" title="${esc(primaryPlace(p))}">· ${esc(place)}</span>`);
  }
  if (hasParents && hiddenCount > 0) {
    subParts.push(`<span class="vtree-collapsed-pill">+${hiddenCount} ancestor${hiddenCount === 1 ? "" : "s"}</span>`);
  }

  const toggleHtml = hasParents
    ? `<button type="button" class="vtree-toggle" data-vtoggle="${esc(p.id)}" aria-expanded="true" title="Collapse or expand parents" aria-label="Toggle parents of ${esc(p.title)}">▾</button>`
    : `<span class="vtree-leaf-spacer" aria-hidden="true">·</span>`;

  return `
    <div class="vtree-card ${p.living ? "is-living" : ""} ${state.selectedId === p.id ? "active" : ""}"
      data-id="${esc(p.id)}"
      data-status="${esc(p.status)}">
      ${toggleHtml}
      <button type="button" class="vtree-select" data-vselect="${esc(p.id)}" aria-label="${esc(p.title)} (${esc(p.relation)})">
        <div class="vtree-row-top">
          <div class="vtree-name-group">
            ${qColor && p.generation >= 3 ? `<i class="vtree-quadrant-dot" style="background:${qColor}" aria-hidden="true"></i>` : ""}
            <span class="vtree-name">${esc(p.title)}</span>
          </div>
          <div class="vtree-right-meta">
            ${docs ? `<span class="doc-badge">${docs} doc${docs > 1 ? "s" : ""}</span>` : ""}
            ${rel ? `<span class="vtree-rel" title="${esc(p.relation || rel)}">${esc(rel)}</span>` : ""}
            <span class="card-id">${esc(p.id)}</span>
          </div>
        </div>
        <div class="vtree-row-sub">${subParts.join("")}</div>
      </button>
    </div>`;
}

function buildVerticalBranchHtml(ahn) {
  const p = state.byAhn.get(ahn);
  if (!p) return "";
  const hasF = state.byAhn.has(ahn * 2);
  const hasM = state.byAhn.has(ahn * 2 + 1);
  const hasParents = hasF || hasM;
  const hiddenCount = hasParents ? countAncestors(ahn) : 0;
  const kids = hasParents
    ? `<ul class="vtree-branch" data-parent="${esc(p.id)}">${buildVerticalBranchHtml(ahn * 2)}${buildVerticalBranchHtml(ahn * 2 + 1)}</ul>`
    : "";
  return `<li class="vtree-node" data-id="${esc(p.id)}" data-gen="${p.generation || 1}">${renderVerticalCard(p, hasParents, hiddenCount)}${kids}</li>`;
}

function renderVerticalTree() {
  const jumpTargets = [4, 5, 6, 7]
    .map((ahn) => {
      const p = state.byAhn.get(ahn);
      if (!p) return "";
      const label = p.name?.maidenName || p.name?.surname || p.title;
      const color = quadrantColor(ahn).stroke;
      return `<button type="button" class="jump-pill" data-vjump="${esc(p.id)}" style="--pill-color:${color}"><i class="jump-dot" aria-hidden="true"></i>${esc(label)}</button>`;
    })
    .filter(Boolean);

  const collaterals = state.data.people.filter((p) => p.kind === "collateral");
  if (collaterals.length) {
    jumpTargets.push(`<button type="button" class="jump-pill" data-vjump="collaterals"><i class="jump-dot" style="background:var(--living-border)" aria-hidden="true"></i>Collaterals</button>`);
  }

  const jumpBarHtml = jumpTargets.length
    ? `<div class="branch-jump-bar" role="navigation" aria-label="Jump to family line">
        <span class="branch-jump-label">Lines</span>
        ${jumpTargets.join("")}
      </div>`
    : "";

  const collHtml = collaterals.length
    ? `<div class="vtree-collaterals" id="vtree-collaterals">
        <h3>Immediate Family &amp; Collaterals</h3>
        <div class="vtree-collaterals-grid">${collaterals.map((c) => renderVerticalCard(c, false, 0)).join("")}</div>
      </div>`
    : "";

  els.verticalCanvas.innerHTML = `<div class="vertical-inner">${jumpBarHtml}<ul class="vtree-branch root">${buildVerticalBranchHtml(1)}</ul>${collHtml}</div>`;
}

function setVerticalNodeCollapsed(li, collapsed) {
  const ul = li.querySelector(":scope > ul.vtree-branch[data-parent]");
  if (!ul) return;
  ul.classList.toggle("collapsed", collapsed);
  li.classList.toggle("is-collapsed", collapsed);
  const tg = li.querySelector(":scope > .vtree-card .vtree-toggle");
  if (tg) {
    tg.textContent = collapsed ? "▸" : "▾";
    tg.setAttribute("aria-expanded", String(!collapsed));
  }
}

function expandVerticalAncestorsOf(li) {
  for (let ul = li.parentElement; ul && ul.dataset?.parent; ul = ul.parentElement?.parentElement) {
    if (ul.classList.contains("collapsed")) {
      const parentLi = ul.closest("li.vtree-node");
      if (parentLi) setVerticalNodeCollapsed(parentLi, false);
    }
  }
}

function jumpToVerticalBranch(targetId) {
  if (targetId === "collaterals") {
    const sec = document.getElementById("vtree-collaterals");
    sec?.scrollIntoView({ block: "start", behavior: "smooth" });
    return;
  }
  const li = els.verticalCanvas.querySelector(`li.vtree-node[data-id="${CSS.escape(targetId)}"]`);
  if (!li) return;
  expandVerticalAncestorsOf(li);
  setVerticalNodeCollapsed(li, false);
  const card = li.querySelector(":scope > .vtree-card");
  if (card) {
    card.scrollIntoView({ block: "start", behavior: "smooth" });
    card.classList.remove("flash-highlight");
    void card.offsetWidth;
    card.classList.add("flash-highlight");
    setTimeout(() => card.classList.remove("flash-highlight"), 1200);
  }
}

// --- Pedigree Rendering ---
function renderPedigreeCard(p, hasParents) {
  const docs = (p.documentIds || []).length;
  const span = yearSpan(p);
  const place = primaryPlace(p);
  const metaHtml = p.living
    ? `<span class="living-tag">Living</span>`
    : `${span ? `<span>${esc(span)}</span>` : `<span>${esc(p.claimGrade || p.status)}</span>`}${place ? `<span>· ${esc(place)}</span>` : ""}`;

  return `
    <div class="node-wrap">
      <button type="button"
        class="person-card ${p.living ? "is-living" : ""} ${state.selectedId === p.id ? "active" : ""}"
        data-id="${esc(p.id)}"
        data-status="${esc(p.status)}"
        aria-label="${esc(p.title)} (${esc(p.relation)})">
        <div class="card-top">
          <span>${esc(p.relation || (p.generation ? `Gen ${p.generation}` : ""))}</span>
          <span class="card-id">${esc(p.id)}</span>
        </div>
        <div class="card-name">${esc(p.title)}</div>
        <div class="card-meta">
          ${metaHtml}
          ${docs ? `<span class="doc-badge">${docs} doc${docs > 1 ? "s" : ""}</span>` : ""}
        </div>
        ${hasParents ? `<span class="branch-toggle" role="button" tabindex="0" data-toggle="${esc(p.id)}" title="Collapse or expand parents" aria-label="Toggle parents of ${esc(p.title)}">▾</span>` : ""}
      </button>
    </div>`;
}

function buildBranchHtml(ahn) {
  const p = state.byAhn.get(ahn);
  if (!p) return "";
  const hasF = state.byAhn.has(ahn * 2);
  const hasM = state.byAhn.has(ahn * 2 + 1);
  const hasParents = hasF || hasM;
  const kids = hasParents
    ? `<ul class="branch" data-parent="${esc(p.id)}">${buildBranchHtml(ahn * 2)}${buildBranchHtml(ahn * 2 + 1)}</ul>`
    : "";
  return `<li class="node" data-id="${esc(p.id)}" data-gen="${p.generation || 1}">${renderPedigreeCard(p, hasParents)}${kids}</li>`;
}

function renderPedigree() {
  const collaterals = state.data.people.filter((p) => p.kind === "collateral");
  const collHtml = collaterals.length
    ? `<div class="collaterals-strip">
        <h3>Immediate Family &amp; Collaterals</h3>
        <div class="collaterals-row">${collaterals.map((c) => renderPedigreeCard(c, false)).join("")}</div>
      </div>`
    : "";

  els.pedigreeCanvas.innerHTML = `<div class="pedigree-root" id="pedigree-root"><ul class="branch root">${buildBranchHtml(1)}</ul>${collHtml}</div>`;
  applyFilterVisuals();
  if (state.treeMode === "pedigree") {
    state.pedigreeFitted = true;
    fitPedigree(false);
  }
}

// --- Fan Chart (SVG) ---
function quadrantColor(ahn) {
  if (ahn === 1) return { fill: "#fffdf9", stroke: "#5da67b" };
  if (ahn === 2) return { fill: "#eef4f2", stroke: "#2f5d62" };
  if (ahn === 3) return { fill: "#f6efe9", stroke: "#8a5a44" };
  // Walk up to generation 3 ancestor (4, 5, 6, 7)
  let x = ahn;
  while (x > 7) x = Math.floor(x / 2);
  const map = {
    4: { fill: "#e6f0ef", stroke: "#2f5d62" }, // Nordgren
    5: { fill: "#eaf2ec", stroke: "#4a6b53" }, // Brinkman
    6: { fill: "#f5ebe4", stroke: "#8a5a44" }, // Peterson
    7: { fill: "#f0eaf4", stroke: "#6d597a" }, // Tussing / Harker
  };
  return map[x] || { fill: "#f3efe8", stroke: "#8c8376" };
}

function polar(cx, cy, r, deg) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function wedgePath(cx, cy, rIn, rOut, a0, a1) {
  const p0 = polar(cx, cy, rOut, a0);
  const p1 = polar(cx, cy, rOut, a1);
  const p2 = polar(cx, cy, rIn, a1);
  const p3 = polar(cx, cy, rIn, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${p0.x} ${p0.y} A ${rOut} ${rOut} 0 ${large} 1 ${p1.x} ${p1.y} L ${p2.x} ${p2.y} A ${rIn} ${rIn} 0 ${large} 0 ${p3.x} ${p3.y} Z`;
}

function renderFanChart() {
  const maxGen = Math.max(4, Math.min(8, state.data.stats.maxGeneration || 4));
  const size = 780;
  const cx = size / 2;
  const cy = size / 2;
  const rCenter = 66;
  const ringW = (size / 2 - rCenter - 26) / (maxGen - 1);

  const svgParts = [];
  svgParts.push(`<defs><filter id="livingGlow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="3.5" flood-color="#5da67b" flood-opacity="0.5"/></filter></defs>`);

  // Center proband (A-1)
  const root = state.byAhn.get(1);
  if (root) {
    const dimmed = !matchesFilters(root);
    svgParts.push(`
      <g class="fan-wedge ${state.selectedId === root.id ? "active" : ""} ${dimmed ? "dimmed" : ""}" data-id="${esc(root.id)}" tabindex="0" role="button" aria-label="${esc(root.title)}">
        <circle cx="${cx}" cy="${cy}" r="${rCenter}" fill="#f6fcf8" stroke="#5da67b" stroke-width="2.5" ${root.living ? 'filter="url(#livingGlow)"' : ""}/>
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="Georgia,serif" font-weight="600" font-size="13" fill="#1e1c19">${esc(root.name?.given || root.title)}</text>
        <text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="11" fill="#6c655c">${esc(root.name?.surname || "")}</text>
      </g>`);
  }

  for (let gen = 2; gen <= maxGen; gen++) {
    const count = 2 ** (gen - 1);
    const startAhn = count;
    const rIn = rCenter + (gen - 2) * ringW + 3;
    const rOut = rIn + ringW - 4;
    const sweep = 360 / count;

    for (let i = 0; i < count; i++) {
      const ahn = startAhn + i;
      const p = state.byAhn.get(ahn);
      const a0 = -180 + i * sweep;
      const a1 = a0 + sweep;
      const aMid = (a0 + a1) / 2;
      const { fill, stroke } = quadrantColor(ahn);
      const pathD = wedgePath(cx, cy, rIn, rOut, a0 + 0.4, a1 - 0.4);

      if (!p) {
        svgParts.push(`<path d="${pathD}" fill="rgba(223,214,199,0.22)" stroke="#e5dccf" stroke-width="1"/>`);
        continue;
      }

      const dimmed = !matchesFilters(p);
      const rText = (rIn + rOut) / 2;
      const pos = polar(cx, cy, rText, aMid);
      let rot = aMid;
      if (rot > 90 || rot < -90) rot += 180;
      const label = p.title.replace(/\s*\(née [^)]+\)/, "");
      const fontSize = gen <= 3 ? 12.5 : gen === 4 ? 11 : 9.5;
      const strokeCol = p.living ? "#5da67b" : stroke;
      const strokeW = p.living ? 2 : 1.2;

      svgParts.push(`
        <g class="fan-wedge ${state.selectedId === p.id ? "active" : ""} ${dimmed ? "dimmed" : ""}" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="${esc(p.title)}">
          <path d="${pathD}" fill="${fill}" stroke="${strokeCol}" stroke-width="${strokeW}" ${p.living ? 'filter="url(#livingGlow)"' : ""}/>
          <text x="${pos.x}" y="${pos.y}" text-anchor="middle" dominant-baseline="central"
            transform="rotate(${rot}, ${pos.x}, ${pos.y})"
            font-size="${fontSize}" font-weight="600" fill="#1e1c19">${esc(label.length > 22 ? label.slice(0, 20) + "…" : label)}</text>
        </g>`);
    }
  }

  els.fanCanvas.innerHTML = `<svg class="fan-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Ancestral fan chart">${svgParts.join("")}</svg>`;
}

// --- Zoom & Pan ---
function setScale(v) {
  state.scale = Math.min(1.6, Math.max(0.45, v));
  const root = document.getElementById("pedigree-root");
  if (root) root.style.zoom = String(state.scale);
  els.btnZoomFit.textContent = `${Math.round(state.scale * 100)}%`;
}

function fitPedigree(forceFull = false) {
  const root = document.getElementById("pedigree-root");
  if (!root) return;
  const w = root.getBoundingClientRect().width / state.scale;
  if (!w) return;
  const target = Math.min(1, (els.pedigreeCanvas.clientWidth - 96) / w);
  setScale(Math.max(forceFull ? 0.45 : 0.72, target));
}

function expandAll(open) {
  els.pedigreeCanvas.querySelectorAll("ul.branch[data-parent]").forEach((ul) => {
    const li = ul.closest("li.node");
    const hide = !open && Number(li.dataset.gen) >= 4;
    ul.classList.toggle("collapsed", hide);
    const tg = li.querySelector(":scope > .node-wrap .branch-toggle");
    if (tg) tg.textContent = hide ? "▸" : "▾";
  });
  els.verticalCanvas.querySelectorAll("li.vtree-node").forEach((li) => {
    const ul = li.querySelector(":scope > ul.vtree-branch[data-parent]");
    if (!ul) return;
    const hide = !open && Number(li.dataset.gen) >= 4;
    setVerticalNodeCollapsed(li, hide);
  });
}

function revealPerson(id) {
  const li = els.pedigreeCanvas.querySelector(`li.node[data-id="${CSS.escape(id)}"]`);
  if (li) {
    for (let ul = li.parentElement; ul && ul.dataset?.parent; ul = ul.parentElement?.parentElement) {
      if (ul.classList.contains("collapsed")) {
        ul.classList.remove("collapsed");
        const tg = ul.parentElement.querySelector(":scope > .node-wrap .branch-toggle");
        if (tg) tg.textContent = "▾";
      }
    }
  }
  const vli = els.verticalCanvas.querySelector(`li.vtree-node[data-id="${CSS.escape(id)}"]`);
  if (vli) expandVerticalAncestorsOf(vli);

  selectPerson(id);
  if (state.activeView === "tree") {
    if (state.treeMode === "vertical") {
      const vcard = els.verticalCanvas.querySelector(`.vtree-card[data-id="${CSS.escape(id)}"]`);
      vcard?.scrollIntoView({ block: "center", behavior: "smooth" });
    } else if (state.treeMode === "pedigree") {
      const card = els.pedigreeCanvas.querySelector(`.person-card[data-id="${CSS.escape(id)}"]`);
      card?.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
    }
  }
}

function updateMatchCount(docMatches = null) {
  if (state.activeView === "documents") {
    const filtering = Boolean(state.searchQuery || state.docPersonFilter || state.docCategoryFilter || state.docTypeFilter);
    if (!filtering) {
      els.matchCount.textContent = "";
      return;
    }
    const count = docMatches !== null ? docMatches : state.allDocuments.filter(matchesDocFilters).length;
    els.matchCount.textContent = `${count} record${count === 1 ? "" : "s"}`;
    return;
  }
  if (state.activeView === "tree") {
    const filtering = Boolean(state.searchQuery || state.statusFilter);
    if (!filtering) {
      els.matchCount.textContent = "";
      return;
    }
    const count = state.data.people.filter(matchesFilters).length;
    els.matchCount.textContent = `${count} match${count === 1 ? "" : "es"}`;
    return;
  }
  els.matchCount.textContent = "";
}

// --- Filter & Search ---
function applyFilterVisuals() {
  let matches = 0;
  let firstMatchId = null;
  const filtering = Boolean(state.searchQuery || state.statusFilter);
  for (const p of state.data.people) {
    const ok = matchesFilters(p);
    if (ok) {
      matches++;
      if (!firstMatchId) firstMatchId = p.id;
    }
    const card = els.pedigreeCanvas.querySelector(`.person-card[data-id="${CSS.escape(p.id)}"]`);
    if (card) card.classList.toggle("dimmed", !ok);
    const vcard = els.verticalCanvas.querySelector(`.vtree-card[data-id="${CSS.escape(p.id)}"]`);
    if (vcard) {
      vcard.classList.toggle("dimmed", !ok);
      if (filtering && ok) {
        const vli = vcard.closest("li.vtree-node");
        if (vli) expandVerticalAncestorsOf(vli);
      }
    }
  }
  updateMatchCount();
  if (state.treeMode === "fan") renderFanChart();
  if (filtering && firstMatchId && state.activeView === "tree") {
    if (state.treeMode === "vertical") {
      const vcard = els.verticalCanvas.querySelector(`.vtree-card[data-id="${CSS.escape(firstMatchId)}"]`);
      vcard?.scrollIntoView({ block: "center", behavior: "smooth" });
    } else if (state.treeMode === "pedigree") {
      const card = els.pedigreeCanvas.querySelector(`.person-card[data-id="${CSS.escape(firstMatchId)}"]`);
      card?.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
    }
  }
}

// --- Person Drawer ---
function selectDrawerTab(tabId) {
  for (const tab of els.tabs) {
    const isSel = tab.id === tabId;
    tab.setAttribute("aria-selected", String(isSel));
    tab.tabIndex = isSel ? 0 : -1;
  }
  for (const panel of els.panels) {
    const isSel = panel.getAttribute("aria-labelledby") === tabId;
    if (isSel) {
      panel.removeAttribute("hidden");
      panel.tabIndex = 0;
    } else {
      panel.setAttribute("hidden", "until-found");
      panel.removeAttribute("tabindex");
    }
  }
}

function relButton(id, labelOverride = "") {
  const p = state.byId.get(id);
  if (!p) return "";
  return `<button type="button" class="rel-btn" data-jump="${esc(p.id)}">
    <div><strong>${esc(p.title)}</strong><div class="rel-sub">${esc(labelOverride || p.relation || p.id)}</div></div>
    <span class="card-id">${esc(p.id)} →</span>
  </button>`;
}

function selectPerson(id) {
  const p = state.byId.get(id);
  if (!p) return;
  state.selectedId = id;

  document.querySelectorAll(".person-card.active, .vtree-card.active, .fan-wedge.active").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(`[data-id="${CSS.escape(id)}"]`).forEach((el) => {
    if (el.classList.contains("person-card") || el.classList.contains("vtree-card") || el.classList.contains("fan-wedge")) {
      el.classList.add("active");
    }
  });

  els.drawer.hidden = false;
  els.drawerEyebrow.textContent = `${p.id}${p.generation ? ` · Generation ${p.generation}` : ""}${p.relation ? ` · ${p.relation}` : ""}`;
  els.drawerName.textContent = p.title;

  const gradeClass = `pill-${String(p.claimGrade || "lead").toLowerCase()}`;
  els.drawerBadges.innerHTML = p.living
    ? `<span class="pill pill-living">Living · Privacy Protected</span>`
    : `<span class="pill ${gradeClass}">${esc(p.claimGrade || "Lead")}</span><span class="pill">${esc(p.status)}</span>`;

  let eventsHtml = "";
  // Tab 1: Overview
  if (p.living) {
    els.panelOverview.innerHTML = `
      <div class="drawer-section">
        <div class="info-card">
          <strong>Living relative</strong><br/>
          We show only names and family relationships for living relatives.
        </div>
      </div>`;
  } else {
    const facts = [];
    if (p.name?.maidenName) facts.push(["Maiden name", p.name.maidenName]);
    if (p.birth?.dateDisplay || p.birth?.date || p.birth?.place) {
      facts.push(["Born", [p.birth.dateDisplay || p.birth.date, p.birth.place].filter(Boolean).join(" · ")]);
    }
    if (p.death?.dateDisplay || p.death?.date || p.death?.place) {
      facts.push(["Died", [p.death.dateDisplay || p.death.date, p.death.place].filter(Boolean).join(" · ")]);
    }
    if (p.burial?.cemetery || p.burial?.place) {
      facts.push(["Burial", [p.burial.cemetery, p.burial.place].filter(Boolean).join(", ")]);
    }
    if (p.occupations?.length) facts.push(["Work", p.occupations.join(", ")]);

    eventsHtml = (p.events || []).length
      ? `<div class="drawer-section"><h3>Timeline</h3>${p.events
          .map(
            (ev) => `<div class="event-item">
              <div class="event-date">${esc(ev.date || ev.type)}${ev.place ? ` · ${esc(ev.place)}` : ""}</div>
              <div>${esc(ev.description)}</div>
            </div>`
          )
          .join("")}</div>`
      : "";

    const personStories = (state.data.stories || []).filter((s) => (s.personIds || []).includes(p.id));
    const storiesHtml = personStories.length
      ? `<div class="drawer-section"><h3>Stories</h3><div class="rel-list">${personStories
          .map(
            (s) => `<button type="button" class="rel-btn" data-story-jump="${esc(s.id)}">
              <div><strong>${esc(s.title)}</strong>${s.year ? `<div class="rel-sub">${esc(s.year)}</div>` : ""}</div>
              <span class="card-id">Read →</span>
            </button>`
          )
          .join("")}</div></div>`
      : "";

    els.panelOverview.innerHTML = `
      ${p.summary ? `<div class="drawer-section profile-bio">${esc(p.summary)}</div>` : ""}
      ${facts.length ? `<div class="drawer-section"><h3>Dates and places</h3><div class="info-card fact-grid">${facts.map(([k, v]) => `<div class="fact-row"><span class="fact-label">${esc(k)}</span><span>${esc(v)}</span></div>`).join("")}</div></div>` : ""}
      ${storiesHtml}
`;
  }

  // Tab 2: Family
  const parentsHtml = [p.parents?.fatherId, p.parents?.motherId].filter(Boolean).map((pid) => relButton(pid)).join("");
  const spousesHtml = (p.marriages || [])
    .map((m) => (m.spouseId ? relButton(m.spouseId, "Spouse") : `<div class="info-card">${esc(m.spouseName)}</div>`))
    .join("");
  const childrenHtml = (p.children || [])
    .map((c) => (c.personId ? relButton(c.personId, c.note || "Child") : `<div class="info-card">${esc(c.name)}${!p.living && c.approxBirth ? ` (b. ${esc(c.approxBirth)})` : ""}</div>`))
    .join("");

  // Find siblings sharing same father or mother
  const siblings = state.data.people.filter(
    (other) =>
      other.id !== p.id &&
      ((p.parents?.fatherId && other.parents?.fatherId === p.parents.fatherId) ||
        (p.parents?.motherId && other.parents?.motherId === p.parents.motherId))
  );
  const siblingsHtml = siblings.map((s) => relButton(s.id, "Sibling")).join("");

  els.panelFamily.innerHTML = `
    <div class="drawer-section"><h3>Parents</h3><div class="rel-list">${parentsHtml || `<div class="info-card muted">Not yet recorded</div>`}</div></div>
    ${spousesHtml ? `<div class="drawer-section"><h3>${p.marriages.length === 1 ? "Spouse" : "Spouses"}</h3><div class="rel-list">${spousesHtml}</div></div>` : ""}
    ${siblingsHtml ? `<div class="drawer-section"><h3>Siblings</h3><div class="rel-list">${siblingsHtml}</div></div>` : ""}
    ${childrenHtml ? `<div class="drawer-section"><h3>Children</h3><div class="rel-list">${childrenHtml}</div></div>` : ""}`;

  // Tab 3: Documents
  const docs = (p.documentIds || []).map((did) => state.docById.get(did)).filter(Boolean);
  els.drawerDocCount.textContent = String(docs.length);
  els.panelDocs.innerHTML = docs.length
    ? `<div class="doc-grid-mini">${docs.map((d) => renderDocCard(d)).join("")}</div>`
    : `<div class="empty-state">No documents for this person.</div>`;

  // Tab 4: Sources & Research Status
  if (p.living) {
    els.panelSources.innerHTML = `<div class="info-card">Research notes and sources are hidden for living family members.</div>`;
  } else {
    const sourcesHtml = (p.sources || []).length
      ? p.sources
          .map(
            (s) => `<div class="source-item">
              <div><strong>${esc(s.title)}</strong> <span class="pill">${esc(s.tier || "cited")}</span></div>
              ${s.url ? `<div><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.url)}</a></div>` : ""}
              ${s.quote ? `<blockquote class="quote">“${esc(s.quote)}”</blockquote>` : ""}
            </div>`
          )
          .join("")
      : `<div class="info-card muted">No sources listed.</div>`;

    const conflictsHtml = (p.conflicts || []).length
      ? `<div class="drawer-section"><h3>Where records disagree</h3><div class="info-card">${p.conflicts.map((c) => `• ${esc(c)}`).join("<br/>")}</div></div>`
      : "";

    const warmHtml = p.warmWith
      ? `<div class="drawer-section"><h3>What to check next</h3><div class="info-card">${esc(p.warmWith)}</div></div>`
      : "";

    els.panelSources.innerHTML = `
      <div class="drawer-section"><h3>Cited Sources (${(p.sources || []).length})</h3>${sourcesHtml}</div>
      ${eventsHtml ? `<details class="drawer-section"><summary>Record details by year</summary>${eventsHtml}</details>` : ""}
      ${conflictsHtml}
      ${warmHtml}`;
  }
}

// --- Unified Documents Index (Scans + All People's Cited Records) ---
function normalizeUrl(url) {
  return String(url || "").trim().replace(/\/+$/, "");
}

function isGenericUrl(url) {
  if (!url) return true;
  try {
    const u = new URL(url);
    return u.pathname === "/" || u.pathname === "";
  } catch {
    return true;
  }
}

function normalizeGenericTitleKey(title) {
  return String(title || "")
    .toLowerCase()
    .replace(/\bof\s+(son|daughter|wife|husband|father|mother)\s+/g, "of ")
    .replace(/\s*\((?:via|collateral|cited strictly)[^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function inferDocCategory(title, url = "") {
  const t = `${title || ""} ${url || ""}`.toLowerCase();
  if (/census|household examination|husförhör|\bai:\d+|\bai\d+/.test(t)) return "census";
  if (/find a grave|findagrave|headstone|cemetery|gravestone|burial|billiongraves/.test(t)) return "headstones";
  if (/obituary|obituaries|newspaper|tribune|bulletin|times|daily nebraskan|once in a hundred|chronicle|clipping|oral history|directory|pioneer|review|globe-post|who's who|history of|community history|biography index/.test(t)) {
    return "obituaries-and-clippings";
  }
  if (/birth|death|marriage|baptism|födelse|vigsel|lysnings|död|flyttnings|utflytt|inflytt|numident|social security|ssdi|ss-5|vital|moms\.mn\.gov|churchbook|kirchenbuch|parish|kyrkoarkiv/.test(t)) {
    return "vital-records";
  }
  if (/draft|military|wwi|wwii|world war|service|pension|land patent|homestead|blm|naturalization|declaration of intention|passenger|immigration|emigration|germans to america|legislature|case-law|vlex/.test(t)) {
    return "military-and-civic";
  }
  return "other";
}

function extractArchiveLabel(url, archive = "") {
  if (archive) return archive;
  if (!url) return "";
  try {
    const host = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
    const map = {
      "familysearch.org": "FamilySearch",
      "sok.riksarkivet.se": "Riksarkivet SVAR",
      "1950census.archives.gov": "NARA 1950 Census",
      "findagrave.com": "Find a Grave",
      "digitalhorizonsonline.org": "Digital Horizons",
      "archion.de": "Archion",
      "statemuseum.nd.gov": "ND State Museum",
      "moms.mn.gov": "MN Marriage System",
      "iagenweb.org": "IAGenWeb",
      "mail.iagenweb.org": "IAGenWeb",
      "norelius.advantage-preservation.com": "Denison Newspapers",
      "nebnewspapers.unl.edu": "NE Newspapers",
      "legacy.com": "Legacy.com",
      "ancestry.com": "Ancestry",
      "genealogytrails.com": "Genealogy Trails",
      "legis.iowa.gov": "Iowa Legislature",
    };
    return map[host] || host;
  } catch {
    return "";
  }
}

function categoryLabel(cat) {
  return CATEGORY_LABELS[cat] || cat || "Record";
}

function shortPersonName(p) {
  return (p.title || p.id).replace(/\s*\([^)]*\d{4}[^)]*\)\s*$/, "").trim() || p.id;
}

function buildDocHaystack(doc) {
  const peopleText = (doc.personIds || [])
    .map((pid) => {
      const p = state.byId.get(pid);
      return p ? `${p.id} ${p.title} ${p.name?.maidenName || ""} ${p.relation || ""}` : pid;
    })
    .join(" ");
  const quotesText = (doc.quotes || []).map((q) => q.text).join(" ");
  return [
    doc.id,
    doc.title,
    categoryLabel(doc.category),
    doc.tier,
    doc.archiveLabel,
    doc.date,
    doc.place,
    doc.citation,
    doc.notes,
    doc.transcription,
    doc.url,
    quotesText,
    peopleText,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function buildUnifiedDocuments() {
  state.docById.clear();
  state.personDocsMap.clear();

  const scanByUrl = new Map();
  const scans = [];

  for (const raw of state.data.documents || []) {
    const scan = {
      ...raw,
      kind: "scan",
      tier: "direct",
      category: raw.category || inferDocCategory(raw.title, raw.sourceUrl),
      url: raw.sourceUrl || "",
      archiveLabel: extractArchiveLabel(raw.sourceUrl, raw.archive),
      personIds: [...new Set(raw.personIds || [])],
      quotes: [],
    };
    state.docById.set(scan.id, scan);
    scans.push(scan);
    const norm = normalizeUrl(scan.url);
    if (norm) scanByUrl.set(norm, scan);
  }

  const citedByKey = new Map();
  let citedSeq = 1;

  for (const p of state.data.people) {
    if (p.living) continue;
    const pEntries = [];
    const seenScanIds = new Set();

    for (const did of p.documentIds || []) {
      const scan = state.docById.get(did);
      if (scan && !seenScanIds.has(scan.id)) {
        seenScanIds.add(scan.id);
        pEntries.push({
          kind: "scan",
          docId: scan.id,
          category: scan.category,
          tier: "direct",
          title: scan.title,
          url: scan.url,
          archiveLabel: scan.archiveLabel,
          date: scan.date || "",
          place: scan.place || "",
          quote: scan.notes || "",
          scan,
        });
      }
    }

    for (const s of p.sources || []) {
      const rawUrl = String(s.url || "").trim();
      const norm = normalizeUrl(rawUrl);
      const matchedScan = norm ? scanByUrl.get(norm) : null;

      if (matchedScan) {
        if (!matchedScan.personIds.includes(p.id)) matchedScan.personIds.push(p.id);
        if (!seenScanIds.has(matchedScan.id)) {
          seenScanIds.add(matchedScan.id);
          pEntries.push({
            kind: "scan",
            docId: matchedScan.id,
            category: matchedScan.category,
            tier: "direct",
            title: matchedScan.title,
            url: matchedScan.url,
            archiveLabel: matchedScan.archiveLabel,
            date: matchedScan.date || "",
            place: matchedScan.place || "",
            quote: s.quote || matchedScan.notes || "",
            scan: matchedScan,
          });
        }
        continue;
      }

      const category = inferDocCategory(s.title, rawUrl);
      const tier = s.tier || "secondary";
      const archiveLabel = extractArchiveLabel(rawUrl);
      const key = !isGenericUrl(rawUrl)
        ? `url:${norm}`
        : `generic:${norm}|${normalizeGenericTitleKey(s.title)}`;

      let rec = citedByKey.get(key);
      if (!rec) {
        rec = {
          id: `REC-${String(citedSeq++).padStart(3, "0")}`,
          kind: "source",
          category,
          tier,
          title: s.title || "Untitled record",
          url: rawUrl,
          archiveLabel,
          date: s.accessedAt || "",
          place: "",
          personIds: [p.id],
          quotes: s.quote ? [{ personId: p.id, text: s.quote }] : [],
        };
        citedByKey.set(key, rec);
      } else {
        if (!rec.personIds.includes(p.id)) rec.personIds.push(p.id);
        if (tier === "direct") rec.tier = "direct";
        if (s.quote && !rec.quotes.some((q) => q.text === s.quote)) {
          rec.quotes.push({ personId: p.id, text: s.quote });
        }
        const currRel = /\b(Son|Daughter|Husband|Wife|Father|Mother)\b/.test(rec.title);
        const nextRel = /\b(Son|Daughter|Husband|Wife|Father|Mother)\b/.test(s.title || "");
        const currLead = /^Lead only/i.test(rec.title);
        const nextLead = /^Lead only/i.test(s.title || "");
        if ((currRel && !nextRel) || (currLead && !nextLead)) {
          rec.title = s.title;
        }
      }

      pEntries.push({
        kind: "source",
        docId: rec.id,
        category,
        tier,
        title: s.title || rec.title,
        url: rawUrl,
        archiveLabel,
        date: s.accessedAt || "",
        place: "",
        quote: s.quote || "",
      });
    }

    if (pEntries.length) state.personDocsMap.set(p.id, pEntries);
  }

  const all = [...scans, ...citedByKey.values()];
  for (const doc of all) {
    doc.searchHaystack = buildDocHaystack(doc);
  }
  state.allDocuments = all;

  // Populate person filter dropdown with everyone who has at least one document
  const peopleWithDocs = state.data.people.filter((p) => !p.living && state.personDocsMap.has(p.id));
  els.docPersonFilter.innerHTML =
    `<option value="">All people (${peopleWithDocs.length})</option>` +
    peopleWithDocs
      .map((p) => {
        const count = state.personDocsMap.get(p.id).length;
        return `<option value="${esc(p.id)}">${esc(shortPersonName(p))} (${esc(p.id)}) · ${count}</option>`;
      })
      .join("");
}

function matchesDocFilters(doc) {
  if (state.docPersonFilter && !(doc.personIds || []).includes(state.docPersonFilter)) return false;
  if (state.docCategoryFilter && doc.category !== state.docCategoryFilter) return false;
  if (state.docTypeFilter === "scan" && doc.kind !== "scan") return false;
  if (state.docTypeFilter === "direct" && doc.kind !== "scan" && doc.tier !== "direct") return false;
  if (state.docTypeFilter === "secondary" && (doc.kind === "scan" || doc.tier === "direct")) return false;
  if (state.searchQuery && !doc.searchHaystack.includes(state.searchQuery)) return false;
  return true;
}

function matchesPersonEntry(entry, person) {
  if (state.docPersonFilter && person.id !== state.docPersonFilter) return false;
  if (state.docCategoryFilter && entry.category !== state.docCategoryFilter) return false;
  if (state.docTypeFilter === "scan" && entry.kind !== "scan") return false;
  if (state.docTypeFilter === "direct" && entry.kind !== "scan" && entry.tier !== "direct") return false;
  if (state.docTypeFilter === "secondary" && (entry.kind === "scan" || entry.tier === "direct")) return false;
  if (state.searchQuery) {
    const hay = [
      entry.title,
      categoryLabel(entry.category),
      entry.tier,
      entry.archiveLabel,
      entry.quote,
      entry.url,
      person.id,
      person.title,
      person.relation,
      person.name?.maidenName,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (!hay.includes(state.searchQuery)) return false;
  }
  return true;
}

// --- Documents Gallery & Lightbox ---
function renderDocCard(d, showPeople = false) {
  const isPdf = /\.pdf$/i.test(d.file);
  const src = `./${d.file}`;
  const peopleNames = showPeople
    ? (d.personIds || [])
        .map((pid) => state.byId.get(pid))
        .filter(Boolean)
        .map((p) => shortPersonName(p))
    : [];

  return `<button type="button" class="doc-card" data-doc-id="${esc(d.id)}">
    ${
      isPdf
        ? `<div class="doc-thumb doc-thumb-pdf"><span class="pdf-badge">PDF</span><span>Open document</span></div>`
        : `<img class="doc-thumb" loading="lazy" src="${esc(src)}" alt="${esc(d.title)}" />`
    }
    <div class="doc-body">
      <div class="doc-card-head">
        <span class="doc-cat">${esc(categoryLabel(d.category))}</span>
        <span class="pill pill-scan">Scan</span>
      </div>
      <div class="doc-title">${esc(d.title)}</div>
      ${d.date || d.place ? `<div class="doc-date">${esc([d.date, d.place].filter(Boolean).join(" · "))}</div>` : ""}
      ${
        peopleNames.length
          ? `<div class="doc-card-people">${esc(peopleNames.slice(0, 3).join(", "))}${peopleNames.length > 3 ? ` +${peopleNames.length - 3}` : ""}</div>`
          : ""
      }
    </div>
  </button>`;
}

function tierBadgeHtml(tier) {
  const norm = String(tier || "secondary").toLowerCase();
  if (norm === "direct") return `<span class="pill pill-established">Primary</span>`;
  if (norm === "secondary") return `<span class="pill pill-provisional">Secondary</span>`;
  return `<span class="pill">${esc(tier)}</span>`;
}

function renderRecordCard(rec) {
  const chipsHtml = (rec.personIds || [])
    .map((pid) => {
      const p = state.byId.get(pid);
      if (!p) return "";
      return `<button type="button" class="doc-person-chip" data-doc-person-jump="${esc(pid)}" title="${esc(p.relation || p.id)}">${esc(shortPersonName(p))} <span class="chip-id">${esc(pid)}</span></button>`;
    })
    .filter(Boolean)
    .join("");

  const quotes = rec.quotes || [];
  let quoteHtml = "";
  if (quotes.length === 1) {
    quoteHtml = `<blockquote class="record-quote">“${esc(quotes[0].text)}”</blockquote>`;
  } else if (quotes.length > 1) {
    const extra = quotes
      .slice(1)
      .map((q) => {
        const p = state.byId.get(q.personId);
        return `<div class="record-extra-quote"><strong>${esc(p ? shortPersonName(p) : q.personId)}:</strong> “${esc(q.text)}”</div>`;
      })
      .join("");
    quoteHtml = `
      <blockquote class="record-quote">“${esc(quotes[0].text)}”</blockquote>
      <details class="record-more-quotes">
        <summary>+${quotes.length - 1} more excerpt${quotes.length - 1 === 1 ? "" : "s"}</summary>
        ${extra}
      </details>`;
  }

  return `<article class="record-card">
    <div class="record-top">
      <div class="record-badges">
        <span class="doc-cat">${esc(categoryLabel(rec.category))}</span>
        ${tierBadgeHtml(rec.tier)}
        ${rec.archiveLabel ? `<span class="record-archive">${esc(rec.archiveLabel)}</span>` : ""}
      </div>
      ${rec.url ? `<a class="record-ext-link" href="${esc(rec.url)}" target="_blank" rel="noopener noreferrer">Open record ↗</a>` : ""}
    </div>
    <h4 class="record-title">
      ${rec.url ? `<a href="${esc(rec.url)}" target="_blank" rel="noopener noreferrer">${esc(rec.title)}</a>` : esc(rec.title)}
    </h4>
    ${chipsHtml ? `<div class="record-people">${chipsHtml}</div>` : ""}
    ${quoteHtml}
  </article>`;
}

function renderPersonRecordRow(entry) {
  if (entry.kind === "scan" && entry.scan) {
    return `<div class="person-record-row is-scan">
      <div class="record-top">
        <div class="record-badges">
          <span class="doc-cat">${esc(categoryLabel(entry.category))}</span>
          <span class="pill pill-scan">Archived scan</span>
          ${entry.archiveLabel ? `<span class="record-archive">${esc(entry.archiveLabel)}</span>` : ""}
        </div>
        <button type="button" class="record-ext-link as-btn" data-doc-id="${esc(entry.docId)}">Inspect scan →</button>
      </div>
      <div class="record-title">
        <button type="button" class="record-title-btn" data-doc-id="${esc(entry.docId)}">${esc(entry.title)}</button>
      </div>
      ${entry.quote ? `<blockquote class="record-quote">“${esc(entry.quote)}”</blockquote>` : ""}
    </div>`;
  }

  return `<div class="person-record-row">
    <div class="record-top">
      <div class="record-badges">
        <span class="doc-cat">${esc(categoryLabel(entry.category))}</span>
        ${tierBadgeHtml(entry.tier)}
        ${entry.archiveLabel ? `<span class="record-archive">${esc(entry.archiveLabel)}</span>` : ""}
      </div>
      ${entry.url ? `<a class="record-ext-link" href="${esc(entry.url)}" target="_blank" rel="noopener noreferrer">Open record ↗</a>` : ""}
    </div>
    <div class="record-title">
      ${entry.url ? `<a href="${esc(entry.url)}" target="_blank" rel="noopener noreferrer">${esc(entry.title)}</a>` : esc(entry.title)}
    </div>
    ${entry.quote ? `<blockquote class="record-quote">“${esc(entry.quote)}”</blockquote>` : ""}
  </div>`;
}

function renderDocumentsGallery() {
  const totalDocs = state.allDocuments.length;
  const totalScans = state.data.documents.length;
  const totalPeopleWithDocs = state.personDocsMap.size;
  const filtering = Boolean(state.searchQuery || state.docPersonFilter || state.docCategoryFilter || state.docTypeFilter);

  if (state.docViewMode === "person") {
    const groups = [];
    let totalShownRows = 0;
    for (const p of state.data.people) {
      if (p.living) continue;
      const entries = state.personDocsMap.get(p.id);
      if (!entries) continue;
      const matched = entries.filter((e) => matchesPersonEntry(e, p));
      if (!matched.length) continue;
      totalShownRows += matched.length;
      groups.push({ person: p, entries: matched });
    }

    els.docsSummary.textContent = filtering
      ? `Showing ${totalShownRows} record citation${totalShownRows === 1 ? "" : "s"} across ${groups.length} ${groups.length === 1 ? "person" : "people"}`
      : `${totalDocs} unique documents (${totalScans} archived scans) across ${totalPeopleWithDocs} people`;
    updateMatchCount(totalShownRows);

    if (!groups.length) {
      els.docsContent.innerHTML = `<div class="empty-state"><strong>No matching documents</strong>Try clearing or broadening your filters.<div style="margin-top:12px"><button type="button" class="tool-btn" data-clear-doc-filters>Reset filters</button></div></div>`;
      return;
    }

    els.docsContent.innerHTML = `<div class="person-docs-list">${groups
      .map(({ person: p, entries }) => {
        const span = yearSpan(p);
        const rel = compactRelation(p);
        return `<section class="person-docs-group">
          <div class="person-docs-head">
            <div class="person-docs-title">
              <button type="button" class="person-docs-name" data-doc-person-jump="${esc(p.id)}">${esc(shortPersonName(p))}</button>
              <div class="person-docs-meta">
                <span class="card-id">${esc(p.id)}</span>
                ${rel ? `<span>· ${esc(rel)}</span>` : ""}
                ${span ? `<span>· ${esc(span)}</span>` : ""}
              </div>
            </div>
            <div class="person-docs-actions">
              <span class="count-pill">${entries.length} doc${entries.length === 1 ? "" : "s"}</span>
              <button type="button" class="tool-btn" data-doc-person-jump="${esc(p.id)}">Profile →</button>
            </div>
          </div>
          <div class="person-docs-body">
            ${entries.map(renderPersonRecordRow).join("")}
          </div>
        </section>`;
      })
      .join("")}</div>`;
    return;
  }

  // Mode: "all" (unified deduplicated documents)
  const list = state.allDocuments.filter(matchesDocFilters);
  const scans = list.filter((d) => d.kind === "scan");
  const records = list.filter((d) => d.kind !== "scan");
  const matchedPeople = new Set();
  for (const d of list) {
    for (const pid of d.personIds || []) matchedPeople.add(pid);
  }

  els.docsSummary.textContent = filtering
    ? `Showing ${list.length} of ${totalDocs} documents across ${matchedPeople.size} ${matchedPeople.size === 1 ? "person" : "people"}`
    : `${totalDocs} documents across ${totalPeopleWithDocs} people · ${totalScans} archived scans`;
  updateMatchCount(list.length);

  if (!list.length) {
    els.docsContent.innerHTML = `<div class="empty-state"><strong>No matching documents</strong>Try clearing or broadening your filters.<div style="margin-top:12px"><button type="button" class="tool-btn" data-clear-doc-filters>Reset filters</button></div></div>`;
    return;
  }

  const sections = [];
  if (scans.length) {
    sections.push(`
      <div class="docs-section">
        <div class="docs-section-head">
          <h3>Archived scans &amp; PDFs</h3>
          <span class="count-pill">${scans.length}</span>
        </div>
        <div class="documents-grid">${scans.map((d) => renderDocCard(d, true)).join("")}</div>
      </div>`);
  }
  if (records.length) {
    sections.push(`
      <div class="docs-section">
        <div class="docs-section-head">
          <h3>Cited records across all people</h3>
          <span class="count-pill">${records.length}</span>
        </div>
        <div class="records-list">${records.map(renderRecordCard).join("")}</div>
      </div>`);
  }
  els.docsContent.innerHTML = sections.join("");
}

function openLightbox(docId) {
  const docs = state.data.documents;
  const idx = docs.findIndex((d) => d.id === docId);
  if (idx === -1) return;
  const d = state.docById.get(docId) || docs[idx];
  const src = `./${d.file}`;
  const isPdf = /\.pdf$/i.test(d.file);

  els.lbCounter.textContent = `${String(idx + 1).padStart(3, "0")} / ${String(docs.length).padStart(3, "0")}`;
  els.lbTitle.textContent = d.title;
  els.lbMeta.textContent = [categoryLabel(d.category), d.date, d.place, d.archive].filter(Boolean).join(" · ");

  if (isPdf) {
    els.lbImg.hidden = true;
    els.lbImg.removeAttribute("src");
    els.lbPdf.hidden = false;
    els.lbPdf.src = src;
    els.lbZoomToggle.hidden = true;
  } else {
    els.lbPdf.hidden = true;
    els.lbPdf.removeAttribute("src");
    els.lbImg.hidden = false;
    els.lbImg.src = src;
    els.lbImg.alt = d.title;
    els.lbImg.classList.remove("zoomed");
    els.lbZoomToggle.hidden = false;
  }
  els.lbOpenRaw.href = src;

  els.lbPeople.innerHTML = (d.personIds || [])
    .map((pid) => {
      const p = state.byId.get(pid);
      return p ? `<button type="button" class="lb-chip" data-lb-jump="${esc(pid)}">${esc(p.title)}</button>` : "";
    })
    .join("");

  const setBlock = (el, heading, content, url = "") => {
    if (!content && !url) {
      el.hidden = true;
      return;
    }
    el.hidden = false;
    el.innerHTML = `<h4>${heading}</h4>${content ? `<div>${esc(content)}</div>` : ""}${url ? `<div style="margin-top:6px"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">View source record ↗</a></div>` : ""}`;
  };

  setBlock(els.lbCitation, "Source", d.citation, d.sourceUrl);
  setBlock(els.lbTranscription, "Transcription", d.transcription);
  setBlock(els.lbTranslation, "English Translation", d.translation);
  setBlock(els.lbNotes, "About this record", d.notes);

  els.lightbox.showModal();
}

// --- Stories ---
function openStory(storyId) {
  els.drawer.hidden = true;
  state.selectedId = null;
  document.querySelectorAll(".person-card.active, .vtree-card.active, .fan-wedge.active").forEach((el) => el.classList.remove("active"));
  setActiveView("stories");
  const card = document.getElementById(`story-${storyId}`);
  if (!card) return;
  card.scrollIntoView({ block: "start", behavior: "smooth" });
  card.classList.remove("flash-highlight");
  void card.offsetWidth;
  card.classList.add("flash-highlight");
  setTimeout(() => card.classList.remove("flash-highlight"), 1200);
}

function renderStories() {
  if (!state.data.stories.length) {
    els.storiesList.innerHTML = `<div class="empty-state">No stories yet.</div>`;
    return;
  }
  els.storiesList.innerHTML = state.data.stories
    .map((s) => {
      const chips = (s.personIds || [])
        .map((pid) => {
          const p = state.byId.get(pid);
          return p ? `<button type="button" class="story-chip" data-story-person="${esc(pid)}">${esc(p.title)}</button>` : "";
        })
        .filter(Boolean)
        .join("");
      return `<article class="story-card" id="story-${esc(s.id)}">
        ${s.year ? `<div class="doc-cat">${esc(s.year)}</div>` : ""}
        <h3>${esc(s.title)}</h3>
        ${chips ? `<div class="story-people" aria-label="People in this story">${chips}</div>` : ""}
        ${s.body.split(/\n\s*\n/).map(text => `<p${/^Sources?:/.test(text) ? ' class="muted"' : ''}>${esc(text)}</p>`).join("")}
      </article>`;
    })
    .join("");
}

// --- Event Wiring ---
function wireEvents() {
  els.navBtns.forEach((btn) => btn.addEventListener("click", () => setActiveView(btn.dataset.view)));
  els.modeVertical.addEventListener("click", () => setTreeMode("vertical"));
  els.modePedigree.addEventListener("click", () => setTreeMode("pedigree"));
  els.modeFan.addEventListener("click", () => setTreeMode("fan"));
  els.btnExpand.addEventListener("click", () => expandAll(true));
  els.btnCollapse.addEventListener("click", () => expandAll(false));
  els.btnZoomOut.addEventListener("click", () => setScale(state.scale / 1.18));
  els.btnZoomIn.addEventListener("click", () => setScale(state.scale * 1.18));
  els.btnZoomFit.addEventListener("click", () => fitPedigree(true));
  els.drawerClose.addEventListener("click", () => {
    els.drawer.hidden = true;
    state.selectedId = null;
    document.querySelectorAll(".person-card.active, .vtree-card.active, .fan-wedge.active").forEach((el) => el.classList.remove("active"));
  });

  els.search.addEventListener("input", () => {
    state.searchQuery = els.search.value.trim().toLowerCase();
    applyFilterVisuals();
    renderDocumentsGallery();
  });
  els.statusFilter.addEventListener("change", () => {
    state.statusFilter = els.statusFilter.value;
    applyFilterVisuals();
  });
  els.docsModeAll.addEventListener("click", () => setDocViewMode("all"));
  els.docsModePerson.addEventListener("click", () => setDocViewMode("person"));
  els.docPersonFilter.addEventListener("change", () => {
    state.docPersonFilter = els.docPersonFilter.value;
    renderDocumentsGallery();
  });
  els.docCatFilter.addEventListener("change", () => {
    state.docCategoryFilter = els.docCatFilter.value;
    renderDocumentsGallery();
  });
  els.docTypeFilter.addEventListener("change", () => {
    state.docTypeFilter = els.docTypeFilter.value;
    renderDocumentsGallery();
  });

  // Keyboard shortcuts (⌘K / Ctrl+K for search)
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      els.search.focus();
      els.search.select();
    } else if (e.key === "Escape" && !els.lightbox.open && !els.drawer.hidden) {
      els.drawerClose.click();
    }
  });

  // Vertical tree clicks, branch toggles & line jumps
  els.verticalCanvas.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-vjump]");
    if (jump) {
      jumpToVerticalBranch(jump.dataset.vjump);
      return;
    }
    const toggle = e.target.closest("[data-vtoggle]");
    if (toggle) {
      e.stopPropagation();
      const li = toggle.closest("li.vtree-node");
      const ul = li?.querySelector(":scope > ul.vtree-branch[data-parent]");
      if (li && ul) setVerticalNodeCollapsed(li, !ul.classList.contains("collapsed"));
      return;
    }
    const selectBtn = e.target.closest("[data-vselect]");
    if (selectBtn) selectPerson(selectBtn.dataset.vselect);
  });

  // Pedigree clicks & branch toggles
  els.pedigreeCanvas.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle]");
    if (toggle) {
      e.stopPropagation();
      const pid = toggle.dataset.toggle;
      const ul = els.pedigreeCanvas.querySelector(`ul.branch[data-parent="${CSS.escape(pid)}"]`);
      if (ul) {
        ul.classList.toggle("collapsed");
        toggle.textContent = ul.classList.contains("collapsed") ? "▸" : "▾";
      }
      return;
    }
    const card = e.target.closest(".person-card[data-id]");
    if (card) selectPerson(card.dataset.id);
  });

  // Fan chart clicks & keyboard activation
  const activateFan = (e) => {
    const wedge = e.target.closest(".fan-wedge[data-id]");
    if (wedge) selectPerson(wedge.dataset.id);
  };
  els.fanCanvas.addEventListener("click", activateFan);
  els.fanCanvas.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const wedge = e.target.closest(".fan-wedge[data-id]");
      if (wedge) {
        e.preventDefault();
        selectPerson(wedge.dataset.id);
      }
    }
  });

  // Drawer jump links, story links & doc thumbnails
  els.drawer.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-jump]");
    if (jump) {
      revealPerson(jump.dataset.jump);
      return;
    }
    const storyBtn = e.target.closest("[data-story-jump]");
    if (storyBtn) {
      openStory(storyBtn.dataset.storyJump);
      return;
    }
    const docBtn = e.target.closest("[data-doc-id]");
    if (docBtn) openLightbox(docBtn.dataset.docId);
  });

  els.storiesList.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-story-person]");
    if (chip) {
      setActiveView("tree");
      revealPerson(chip.dataset.storyPerson);
    }
  });

  els.docsContent.addEventListener("click", (e) => {
    const clearBtn = e.target.closest("[data-clear-doc-filters]");
    if (clearBtn) {
      state.docPersonFilter = "";
      state.docCategoryFilter = "";
      state.docTypeFilter = "";
      state.searchQuery = "";
      els.docPersonFilter.value = "";
      els.docCatFilter.value = "";
      els.docTypeFilter.value = "";
      els.search.value = "";
      applyFilterVisuals();
      renderDocumentsGallery();
      return;
    }
    const personBtn = e.target.closest("[data-doc-person-jump]");
    if (personBtn) {
      selectPerson(personBtn.dataset.docPersonJump);
      return;
    }
    const docBtn = e.target.closest("[data-doc-id]");
    if (docBtn) openLightbox(docBtn.dataset.docId);
  });

  // Accessible tabs (selection follows focus + arrow key roving tabindex + beforematch)
  els.tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectDrawerTab(tab.id));
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "Home" || e.key === "End") {
        e.preventDefault();
        const nextIdx =
          e.key === "ArrowRight" ? (idx + 1) % els.tabs.length :
          e.key === "ArrowLeft" ? (idx - 1 + els.tabs.length) % els.tabs.length :
          e.key === "Home" ? 0 : els.tabs.length - 1;
        els.tabs[nextIdx].focus();
        selectDrawerTab(els.tabs[nextIdx].id);
      }
    });
  });

  els.panels.forEach((panel) => {
    panel.addEventListener("beforematch", () => {
      const tabId = panel.getAttribute("aria-labelledby");
      if (tabId) selectDrawerTab(tabId);
    });
  });

  // Lightbox zoom, person jump, and Safari closedby="any" fallback
  const toggleZoom = () => els.lbImg.classList.toggle("zoomed");
  els.lbImg.addEventListener("click", toggleZoom);
  els.lbZoomToggle.addEventListener("click", toggleZoom);
  els.lbPeople.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-lb-jump]");
    if (chip) {
      els.lightbox.close();
      setActiveView("tree");
      revealPerson(chip.dataset.lbJump);
    }
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    els.lightbox.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, els.lightbox);
    });
    els.lightbox.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, els.lightbox)) els.lightbox.close();
    });
  }

  // Drag to pan on pedigree canvas
  let drag = null;
  els.pedigreeCanvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    if (e.target.closest("button, a, input, select, [data-toggle]")) return;
    drag = { x: e.clientX, y: e.clientY, left: els.pedigreeCanvas.scrollLeft, top: els.pedigreeCanvas.scrollTop };
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!els.pedigreeCanvas.hasPointerCapture(e.pointerId)) {
      if (Math.hypot(dx, dy) < 5) return;
      els.pedigreeCanvas.setPointerCapture(e.pointerId);
      els.pedigreeCanvas.classList.add("dragging");
    }
    els.pedigreeCanvas.scrollTo(drag.left - dx, drag.top - dy);
  });
  for (const ev of ["pointerup", "pointercancel", "blur"]) {
    window.addEventListener(ev, () => {
      drag = null;
      els.pedigreeCanvas.classList.remove("dragging");
    });
  }
}

async function init() {
  const res = await fetch("./data/tree.json");
  if (!res.ok) throw new Error(`Failed to load tree.json (${res.status})`);
  state.data = await res.json();
  for (const p of state.data.people) {
    state.byId.set(p.id, p);
    if (p.ahnentafel) state.byAhn.set(p.ahnentafel, p);
  }
  buildUnifiedDocuments();

  els.title.textContent = state.data.meta.title;
  els.subtitle.textContent = `${state.data.stats.totalPeople} people · ${state.data.stats.maxGeneration} generations · ${state.allDocuments.length} documents`;
  els.navDocCount.textContent = String(state.allDocuments.length);
  els.navStoryCount.textContent = String(state.data.stats.storyCount);

  wireEvents();
  renderVerticalTree();
  renderPedigree();
  renderDocumentsGallery();
  renderStories();

  // Deep link support (?view=vertical|pedigree|fan|stories|documents & ?person=A-8 & ?story=...)
  const params = new URLSearchParams(location.search);
  const qView = params.get("view");
  if (qView === "vertical" || qView === "pedigree" || qView === "fan") setTreeMode(qView);
  else if (qView === "stories" || qView === "documents") setActiveView(qView);
  const qStory = params.get("story");
  if (qStory) openStory(qStory);
  const qPerson = params.get("person");
  if (qPerson && state.byId.has(qPerson)) revealPerson(qPerson);
}

init().catch((err) => {
  els.subtitle.textContent = `Error loading tree data: ${err.message}`;
  console.error(err);
});
