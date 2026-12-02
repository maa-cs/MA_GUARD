/*
=============================================================================
  MAA CYBERSECURITY & GRC ADVISORY - INTERACTIVE LOGIC
  Supports: Executive portfolio
=============================================================================
*/

// Global UI State
let activeCaseId = null;
let caseModalTrigger = null;

// ---------------------------------------------------------------------------
// CONTACT EMAIL (mailto)
// The contact form opens the visitor's mail client pre-addressed to this
// inbox, so no third-party email service or backend is required.
// ---------------------------------------------------------------------------
const CONTACT_EMAIL = "m.ashraf_1990@hotmail.com";

// Future lead-capture endpoint (e.g., Formspree form ID or a serverless
// function). Set to a full URL to submit leads server-side instead of opening
// the visitor's mail client. Leave empty "" to keep the privacy-friendly
// mailto flow. This is the single value to change when a backend goes live;
// no API keys or secrets live in this repository.
const CONTACT_FORM_ENDPOINT = "";

// Sections are available by default. Explicit false parameters support previews.
window.SITE_FLAGS = (function () {
  const params = new URLSearchParams(window.location.search);
  const showProjects = params.get("projects") !== "false";
  const showTechStack = params.get("tech") !== "false";
  const showDifferentiator = params.get("differentiator") !== "false";
  if (!showProjects) {
    document.documentElement.classList.add("projects-disabled");
  }
  if (!showTechStack) {
    document.documentElement.classList.add("tech-disabled");
  }
  if (!showDifferentiator) {
    document.documentElement.classList.add("differentiator-disabled");
  }
  return { showProjects, showTechStack, showDifferentiator };
})();

document.addEventListener("DOMContentLoaded", () => {
  if (window.I18n) {
    if (I18n.currentLang === "en") I18n.init();
    I18n.onChange(refreshAll);
  }
  setupLanguageToggle();
  setupAppearance();
  setupImageFallbacks();
  setupWhatsAppLinks();
  setupAuthoritySections();
  document.querySelector("#tech-stack details")?.addEventListener("toggle", event => {
    if (event.currentTarget.open) renderTechStack();
  });
  setupScrollSpy();
  setupMobileNav();
  setupAdvisory();
  setupCaseStudies();
  setupFormValidation();
  setupScrollEffects();
  setupScrollReveal();
  setupBackToTop();
  initCredentials();
  initHighlightsGallery();
  initCarousels();
});

// Re-render every dynamic, translated section when the language changes.
function refreshAll() {
  renderAdvisory();
  setupAuthoritySections();
  if (window.SITE_FLAGS && window.SITE_FLAGS.showProjects) {
    renderCaseFilters();
    renderCaseGrid();
    updateCaseUI();
    updateClearBtn();
  }
  revealRendered();
  const modal = document.getElementById("case-modal");
  if (modal && !modal.hidden && activeCaseId) {
    openCaseModal(activeCaseId);
  }
}

// Re-rendered cards carry .reveal (opacity: 0) — ensure none get stuck hidden.
function revealRendered() {
  const containers = ["advisory-groups", "featured-cases-grid", "reasons-grid", "tech-stack-grid"];
  containers.forEach((id) => {
    const el = document.getElementById(id);
    if (!el || !el.querySelectorAll) return;
    el.querySelectorAll(".reveal").forEach((r) => r.classList.add("revealed"));
  });
}

function setupAppearance() {
  const toggle = document.getElementById("appearance-toggle");
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let saved;
  try { saved = localStorage.getItem("maa-executive-appearance"); } catch {}
  const apply = () => {
    const dark = saved ? saved === "dark" : system.matches;
    document.body.classList.toggle("light-theme", !dark);
    toggle.setAttribute("aria-pressed", String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0B192C" : "#F7F8FA";
  };
  apply();
  toggle.addEventListener("click", () => {
    saved = document.body.classList.contains("light-theme") ? "dark" : "light";
    try { localStorage.setItem("maa-executive-appearance", saved); } catch {}
    apply();
  });
  system.addEventListener("change", apply);
}

// 2b. Scrollspy: highlight the header nav link for the section in view.
function setupScrollSpy() {
  const links = Array.from(document.querySelectorAll('#site-nav a[href^="#"]'))
    .map(link => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter(item => item.section);
  if (!links.length) return;

  const header = document.querySelector("header");
  let current = null;

  function update() {
    const headerH = header ? header.offsetHeight : 72;
    let active = null;
    for (const item of links) {
      if (item.section.getBoundingClientRect().top <= headerH + 52) active = item;
    }
    const activeId = active?.section.id || "";
    if (activeId === current) return;
    current = activeId;
    for (const { link } of links) {
      const selected = link === active?.link;
      link.classList.toggle("active-tab", selected);
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }

  let framePending = false;
  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(() => {
      framePending = false;
      update();
    });
  }

  scheduleUpdate();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
}

// 3. Mobile Navigation Drawer
function setupMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function menuLabel(open) {
    const key = open ? "ui.menuClose" : "ui.menuOpen";
    return window.I18n ? I18n.get(key) : (open ? "Close menu" : "Open menu");
  }

  function setMenu(open) {
    nav.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", menuLabel(open));
  }

  toggle.addEventListener("click", () => {
    const open = !nav.classList.contains("menu-open");
    setMenu(open);
    if (open) window.setTimeout(() => {
      if (nav.classList.contains("menu-open") && document.activeElement === toggle) {
        nav.querySelector("a[href]")?.focus({ preventScroll: true });
      }
    }, 50);
  });

  toggle.addEventListener("keydown", event => {
    if (event.key !== "Tab" || event.shiftKey || !nav.classList.contains("menu-open")) return;
    event.preventDefault();
    nav.querySelector("a[href]")?.focus();
  });

  const updateMenuLabel = () => toggle.setAttribute("aria-label", menuLabel(nav.classList.contains("menu-open")));
  updateMenuLabel();
  window.I18n?.onChange(updateMenuLabel);

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("menu-open")) {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (e) => {
    if (nav.classList.contains("menu-open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024 && nav.classList.contains("menu-open")) setMenu(false);
  });
}

function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// Resolve a store-pointer key (e.g. "caseStudies:cs-snb:title") against the
// active catalog, falling back to the English source value when absent.
function pickOr(key, fallback) {
  if (window.I18n) {
    const v = I18n.pick(key);
    if (v != null) return v;
  }
  return fallback;
}

function caseMono(c) {
  if (c.logo && c.logo.monogram) return c.logo.monogram;
  return (c.client || "")
    .replace(/\([^)]*\)/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);
}

function renderCaseCard(c, i) {
  const fwSlugs = (c.frameworks || []).map(slugify).join(" ");
  const indSlug = slugify(c.industry || "");
  const id = c.id;
  const title = pickOr(`caseStudies:${id}:title`, c.title);
  const country = pickOr(`caseStudies:${id}:country`, c.country || c.region);
  const industry = pickOr(`caseStudies:${id}:industry`, c.industry);
  const year = pickOr(`caseStudies:${id}:year`, c.year);
  const status = pickOr(`caseStudies:${id}:status`, c.status || "");
  const metrics = (c.metrics || []).slice(0, 3);
  const tags = (c.tags || []).slice(0, 4);
  const logo = c.logo && c.logo.src
    ? `<span class="case-logo-mono" hidden>${esc(caseMono(c))}</span><img class="case-logo-img" src="${esc(c.logo.src)}" alt="" loading="lazy" decoding="async"/>`
    : `<span class="case-logo-mono">${esc(caseMono(c))}</span>`;
  return `
  <article class="case-card" data-case-id="${esc(c.id)}" data-frameworks="${esc(fwSlugs)}" data-industries="${esc(indSlug)}">
    <div class="case-card-top">
      <span class="case-logo" aria-hidden="true">${logo}</span>
      ${status ? `<span class="case-status">${esc(status)}</span>` : ""}
    </div>
    <div class="case-meta-line">${[industry, country, year].filter(Boolean).map(value => `<span>${esc(value)}</span>`).join('<span class="case-meta-dot" aria-hidden="true"></span>')}</div>
    <div class="case-card-body">
      <h3>${esc(title)}</h3>
      <p>${esc(pickOr(`caseStudies:${id}:summary`, c.summary))}</p>
    </div>
    <div class="case-chip-row">
      ${(c.frameworks || []).map(fw => `<span class="case-chip">${esc(fw)}</span>`).join("")}
    </div>
    ${metrics.length ? `<div class="case-card-stats">
      ${metrics.map((m, mi) => `
        <div class="case-card-stat">
          <span class="case-stat-value">${esc(pickOr(`caseStudies:${id}:metrics.${mi}.value`, m.value))}</span>
          <span class="case-stat-label">${esc(pickOr(`caseStudies:${id}:metrics.${mi}.label`, m.label))}</span>
        </div>`).join("")}
    </div>` : ""}
    ${tags.length ? `<div class="case-tag-row">${tags.map(tag => `<span class="case-tag">${esc(tag)}</span>`).join("")}</div>` : ""}
    <div class="case-card-foot">
      <button type="button" class="case-open-btn" aria-label="${esc(window.I18n ? I18n.get("ui.caseModal.viewAria", { title: title }) : ("View case study: " + title))}">
        <span>${esc(window.I18n ? I18n.get("ui.caseModal.view") : "View Case Study")}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
    </div>
  </article>`;
}

function renderCaseModalBody(c, i) {
  const id = c.id;
  const t = (key, fb) => {
    const v = window.I18n ? I18n.get(key) : undefined;
    return v != null ? v : fb;
  };
  const f = (name, text, aid, tkey) => esc(pickOr(tkey || `caseStudies:${id}:${name}`, text));
  const ol = (items, field) => `<ol>${(items || []).map((t2, ti) => `<li>${f(`${field}-${ti}`, t2, `caseStudies:${i}:${field}.${ti}`, `caseStudies:${id}:${field}.${ti}`)}</li>`).join("")}</ol>`;
  const ul = (items, field) => `<ul>${(items || []).map((t2, ti) => `<li>${f(`${field}-${ti}`, t2, `caseStudies:${i}:${field}.${ti}`, `caseStudies:${id}:${field}.${ti}`)}</li>`).join("")}</ul>`;
  const chips = (items, field) => `<div class="tech-chips">${(items || []).map((t2, ti) => `<span class="tech-chip">${f(`${field}-${ti}`, t2, `caseStudies:${i}:${field}.${ti}`, `caseStudies:${id}:${field}.${ti}`)}</span>`).join("")}</div>`;
  const acc = (title, body, open) => `
    <details class="case-acc"${open ? " open" : ""}>
      <summary><span>${esc(title)}</span><span class="case-acc-icon" aria-hidden="true"></span></summary>
      <div class="case-acc-body"><div class="case-acc-inner">${body}</div></div>
    </details>`;
  const tl = (items) => `<div class="case-tl">${(items || []).map((t2, ti) => `
    <div class="case-tl-item">
      <span class="case-tl-phase">${f(`tl-${ti}-phase`, t2.phase, `caseStudies:${i}:timeline.${ti}.phase`, `caseStudies:${id}:timeline.${ti}.phase`)}</span>
      <p>${f(`tl-${ti}-desc`, t2.desc, `caseStudies:${i}:timeline.${ti}.desc`, `caseStudies:${id}:timeline.${ti}.desc`)}</p>
    </div>`).join("")}</div>`;

  return `
  <header class="case-modal-head">
    <span class="case-meta">${[f("industry", c.industry), f("country", c.country || c.region), f("year", c.year)].filter(Boolean).join(" · ")}</span>
    <h2 id="case-modal-title" tabindex="-1">${f("title", c.title, `caseStudies:${i}:title`)}</h2>
    <p class="case-modal-summary">${f("summary", c.summary, `caseStudies:${i}:summary`)}</p>
    ${(c.tags || []).length ? `<div class="case-tag-row case-modal-tags">${(c.tags || []).map((tag) => `<span class="case-tag">${esc(pickOr(`caseStudies:${id}:tags.${tag}`, tag))}</span>`).join("")}</div>` : ""}
    <div class="case-modal-facts">
      ${c.client ? `<div class="case-fact"><span>${esc(t("ui.caseModal.client", "Client"))}</span><strong>${f("client", c.client, `caseStudies:${i}:client`)}</strong></div>` : ""}
      ${c.industry ? `<div class="case-fact"><span>${esc(t("ui.caseModal.industry", "Industry"))}</span><strong>${f("industry", c.industry, `caseStudies:${i}:industry`)}</strong></div>` : ""}
      ${(c.country || c.region) ? `<div class="case-fact"><span>${esc(t("ui.caseModal.country", "Country"))}</span><strong>${f("country", c.country || c.region, `caseStudies:${i}:country`, `caseStudies:${id}:country`)}</strong></div>` : ""}
      ${c.duration ? `<div class="case-fact"><span>${esc(t("ui.caseModal.duration", "Duration"))}</span><strong>${f("duration", c.duration, `caseStudies:${i}:duration`)}</strong></div>` : ""}
      ${c.year ? `<div class="case-fact"><span>${esc(t("ui.caseModal.year", "Year"))}</span><strong>${f("year", c.year, `caseStudies:${i}:year`)}</strong></div>` : ""}
      ${c.frameworks?.length ? `<div class="case-fact"><span>${esc(t("ui.caseModal.frameworks", "Frameworks"))}</span><strong>${esc((c.frameworks || []).join(", "))}</strong></div>` : ""}
    </div>
  </header>

  <div class="case-modal-metrics">
    ${(c.metrics || []).map((m, mi) => `
      <div class="case-modal-metric">
        <strong>${f(`metric-${mi}-value`, m.value, `caseStudies:${i}:metrics.${mi}.value`, `caseStudies:${id}:metrics.${mi}.value`)}</strong>
        <span>${f(`metric-${mi}-label`, m.label, `caseStudies:${i}:metrics.${mi}.label`, `caseStudies:${id}:metrics.${mi}.label`)}</span>
      </div>`).join("")}
  </div>

  <div class="case-modal-sections">
    ${c.challenge ? acc(t("ui.caseModal.challenge", "Challenge"), `<p>${f("challenge", c.challenge, `caseStudies:${i}:challenge`)}</p>`, true) : ""}
    ${c.solution ? acc(t("ui.caseModal.contribution", "My Contribution"), `<p>${f("solution", c.solution || "", `caseStudies:${i}:solution`)}</p>`, !c.challenge) : ""}
    ${c.businessImpact ? acc(t("ui.caseModal.documentedOutcome", "Documented Outcome"), `<p>${f("businessImpact", c.businessImpact || "", `caseStudies:${i}:businessImpact`)}</p>`) : ""}
    ${c.assessment ? acc(t("ui.caseModal.assessment", "Assessment"), `<p>${f("assessment", c.assessment, `caseStudies:${i}:assessment`)}</p>`) : ""}
    ${c.approach?.length ? acc(t("ui.caseModal.approach", "Approach"), ol(c.approach, "approach")) : ""}
    ${c.implementation?.length ? acc(t("ui.caseModal.implementation", "Implementation"), ol(c.implementation, "implementation")) : ""}
    ${c.outcomes?.length ? acc(t("ui.caseModal.outcomes", "Business Outcomes"), ul(c.outcomes, "outcomes")) : ""}
    ${c.technologies?.length ? acc(t("ui.caseModal.technologies", "Technologies"), chips(c.technologies, "technologies")) : ""}
    ${c.timeline?.length ? acc(t("ui.caseModal.timeline", "Timeline"), tl(c.timeline)) : ""}
    ${c.lessons?.length ? acc(t("ui.caseModal.lessons", "Lessons Learned"), ul(c.lessons, "lessons")) : ""}
  </div>

`;
}

const modalBackground = new Map();

function updateModalBackground() {
  const open = document.querySelector('#case-modal:not([hidden]), #gallery-lightbox:not([hidden])');
  if (open && !modalBackground.size) {
    for (const element of document.querySelectorAll('body > header, body > main, body > footer, body > .brand-signature, body > .skip-link, body > #back-to-top')) {
      modalBackground.set(element, element.inert);
      element.inert = true;
    }
  } else if (!open) {
    for (const [element, previous] of modalBackground) element.inert = previous;
    modalBackground.clear();
  }
}

function openCaseModal(id) {
  const idx = authorityData.caseStudies.findIndex(c => c.id === id);
  if (idx < 0) return;
  const c = authorityData.caseStudies[idx];
  const modal = document.getElementById("case-modal");
  const body = document.getElementById("case-modal-body");
  if (!modal || !body) return;
  if (modal.hidden) caseModalTrigger = document.activeElement;
  activeCaseId = id;
  body.innerHTML = renderCaseModalBody(c, idx);
  modal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => modal.classList.add("open"));

  const titleEl = document.getElementById("case-modal-title");
  if (titleEl && titleEl.focus) titleEl.focus();
  updateModalBackground();
}

function closeCaseModal() {
  const modal = document.getElementById("case-modal");
  if (!modal || modal.hidden) return;
  activeCaseId = null;
  modal.classList.remove("open");
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  updateModalBackground();
  caseModalTrigger?.focus();
  caseModalTrigger = null;
}

// Case Studies gallery: filter chips + search + load-more (CMS-ready, data-driven).
const CASE_PAGE_SIZE = 4;
const caseState = { visible: CASE_PAGE_SIZE, filter: null, query: "" };

function normalizeCaseText(text) {
  return String(text ?? "").normalize("NFKD").toLowerCase()
    .replace(/[\p{M}ـ]/gu, "")
    .replace(/ى/g, "ي")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function caseSearchText(c, localized = false) {
  const values = [...(c.frameworks || []), ...(c.tags || [])];
  for (const field of ["industry", "country", "title", "summary", "client"]) {
    const original = c[field] || (field === "country" ? c.region : "");
    values.push(original);
    if (localized) values.push(pickOr(`caseStudies:${c.id}:${field}`, original));
  }
  return normalizeCaseText(values.join(" "));
}

function caseMatchesFilter(c, filterId) {
  const filter = (authorityData.caseFilters || []).find(item => item.id === filterId);
  if (!filter) return true;
  const haystack = " " + caseSearchText(c).replace(/iso iec 27001/g, "iso 27001") + " ";
  return filter.match.some(term => haystack.includes(" " + normalizeCaseText(term) + " "));
}

function getFilteredCases() {
  let list = authorityData.caseStudies.slice();
  if (caseState.filter) list = list.filter(c => caseMatchesFilter(c, caseState.filter));
  const query = normalizeCaseText(caseState.query);
  if (query) {
    const terms = query.split(" ");
    list = list.filter(c => {
      const haystack = caseSearchText(c, true);
      return terms.every(term => haystack.includes(term));
    });
  }
  return list;
}

function renderCaseFilters() {
  const wrap = document.getElementById("case-filters");
  if (!wrap) return;
  wrap.innerHTML = (authorityData.caseFilters || []).filter(f => authorityData.caseStudies.some(c => caseMatchesFilter(c, f.id))).map((f) => {
    const label = window.I18n ? I18n.get("ui.caseFilters." + f.id) : undefined;
    return `
    <button type="button" class="case-filter${caseState.filter === f.id ? " active" : ""}"
      data-filter="${esc(f.id)}" aria-pressed="${caseState.filter === f.id ? "true" : "false"}">${esc(label != null ? label : f.label)}</button>
  `;
  }).join("");
}

function renderCaseGrid() {
  const grid = document.getElementById("featured-cases-grid");
  if (!grid) return;
  const list = getFilteredCases();
  grid.innerHTML = list.slice(0, caseState.visible).map((c, i) => renderCaseCard(c, i)).join("");
}

function updateCaseUI() {
  const grid = document.getElementById("featured-cases-grid");
  const list = getFilteredCases();
  const shown = Math.min(caseState.visible, list.length);
  const countEl = document.getElementById("case-count");
  if (countEl) {
    const tpl = window.I18n ? I18n.get("ui.caseControls.showing") : "Showing {shown} of {total}";
    countEl.textContent = String(tpl || "Showing {shown} of {total}")
      .replace("{shown}", shown).replace("{total}", list.length);
  }
  const loadBtn = document.getElementById("case-load-more");
  if (loadBtn) loadBtn.hidden = caseState.visible >= list.length;
  const empty = document.getElementById("case-empty");
  if (empty) empty.hidden = list.length > 0;
  if (grid) grid.classList.toggle("has-empty", list.length === 0);
}

function loadMoreCases() {
  const grid = document.getElementById("featured-cases-grid");
  if (!grid) return;
  const list = getFilteredCases();
  const start = caseState.visible;
  const end = Math.min(start + CASE_PAGE_SIZE, list.length);
  if (start >= end) return;
  const frag = document.createRange().createContextualFragment(
    list.slice(start, end).map((c, i) => renderCaseCard(c, i)).join("")
  );
  frag.querySelectorAll(".case-card").forEach((el) => el.classList.add("case-enter"));
  grid.appendChild(frag);
  caseState.visible = end;
  updateCaseUI();
}

function updateClearBtn() {
  const btn = document.getElementById("case-clear-filters");
  if (!btn) return;
  btn.hidden = !(caseState.filter || caseState.query.trim());
}

function setupCaseStudies() {
  if (window.SITE_FLAGS && !window.SITE_FLAGS.showProjects) return;
  renderCaseFilters();
  renderCaseGrid();
  updateCaseUI();
  updateClearBtn();

  const grid = document.getElementById("featured-cases-grid");
  const modal = document.getElementById("case-modal");
  const filters = document.getElementById("case-filters");
  const search = document.getElementById("case-search");
  const loadBtn = document.getElementById("case-load-more");
  const clearBtn = document.getElementById("case-clear-filters");

  if (grid) {
    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".case-card");
      if (card) openCaseModal(card.dataset.caseId);
    });
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-case-close]")) closeCaseModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === "Escape") {
      closeCaseModal();
      return;
    }
    if (e.key !== "Tab") return;
    const controls = Array.from(modal.querySelectorAll('button, a[href], summary'))
      .filter(control => !control.disabled && control.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (!first) return;
    const index = controls.indexOf(document.activeElement);
    if (e.shiftKey ? index <= 0 : index < 0 || index === controls.length - 1) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
    }
  });
  if (filters) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".case-filter");
      if (!btn) return;
      caseState.filter = caseState.filter === btn.dataset.filter ? null : btn.dataset.filter;
      caseState.visible = CASE_PAGE_SIZE;
      renderCaseFilters();
      Array.from(filters.querySelectorAll(".case-filter")).find(item => item.dataset.filter === btn.dataset.filter)?.focus();
      renderCaseGrid();
      updateCaseUI();
      updateClearBtn();
    });
  }
  if (search) {
    search.addEventListener("input", () => {
      caseState.query = search.value;
      caseState.visible = CASE_PAGE_SIZE;
      renderCaseGrid();
      updateCaseUI();
      updateClearBtn();
    });
  }
  if (loadBtn) loadBtn.addEventListener("click", loadMoreCases);
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      caseState.filter = null;
      caseState.query = "";
      caseState.visible = CASE_PAGE_SIZE;
      if (search) {
        search.value = "";
        search.focus();
      }
      renderCaseFilters();
      renderCaseGrid();
      updateCaseUI();
      updateClearBtn();
    });
  }
}

// CMS integration hooks: hydrate the store from any headless CMS and re-render.
window.MAACaseStudies = {
  data: () => authorityData.caseStudies,
  filters: () => authorityData.caseFilters,
  get: (id) => authorityData.caseStudies.find(c => c.id === id) || null,
  setData: (items) => {
    if (!Array.isArray(items)) return;
    authorityData.caseStudies = items;
    if (caseState.filter && !items.some(item => caseMatchesFilter(item, caseState.filter))) caseState.filter = null;
    renderCaseFilters();
    caseState.visible = CASE_PAGE_SIZE;
    renderCaseGrid();
    updateCaseUI();
  },
  setFilter: (id) => {
    caseState.filter = id || null;
    caseState.visible = CASE_PAGE_SIZE;
    renderCaseFilters();
    renderCaseGrid();
    updateCaseUI();
  },
  setQuery: (q) => {
    caseState.query = q || "";
    caseState.visible = CASE_PAGE_SIZE;
    renderCaseGrid();
    updateCaseUI();
  },
  loadMore: loadMoreCases,
  render: setupCaseStudies,
  open: openCaseModal,
  close: closeCaseModal
};

// 5. Advisory Expertise & Consulting (merged capability + service cards)
const ADVISORY_ICONS = {
  shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>`,
  layers: `<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>`,
  audit: `<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>`,
  cloud: `<path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.5 1.5A4 4 0 0 0 6.5 19z"/>`,
  key: `<path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>`,
  zap: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
  globe: `<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>`,
  landmark: `<path d="M3 21h18"/><path d="M5 21V10"/><path d="M19 21V10"/><path d="M12 21V10"/><path d="M2 10l10-6 10 6z"/>`,
  creditcard: `<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>`,
  book: `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
  network: `<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v6a4 4 0 0 1-4 4H7"/><path d="M12 13a4 4 0 0 0 4 4h1"/>`,
  cpu: `<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>`,
  gauge: `<path d="M12 15l3.5-5.5"/><path d="M20.3 18a10 10 0 1 0-16.6 0"/>`,
  checkcircle: `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`,
  compass: `<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`,
  users: `<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
  file: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/>`,
  eye: `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`,
  list: `<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>`,
  box: `<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><polyline points="3 8 12 13 21 8"/><line x1="12" y1="13" x2="12" y2="21"/>`,
  lock: `<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>`,
  refreshcircle: `<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>`
};


const advisoryGroups = [
  {
    id: "governance",
    icon: "shield",
    title: "Governance & Compliance",
    intro: "Turning regulatory mandates into certifiable, board-visible control.",
    items: [
      { id: "pci", icon: "creditcard", title: "PCI DSS", desc: "Hardens cardholder environments to meet PCI DSS requirements and pass qualifying assessments with confidence.", tags: ["CDE", "Segmentation", "Audit"] },
      { id: "iso", icon: "book", title: "ISO/IEC 27001", desc: "Builds and certifies ISMS programs that make information security an auditable, repeatable business process.", tags: ["ISMS", "Controls", "Certification"] },
      { id: "soc2", icon: "audit", title: "SOC 2", desc: "Prepares service organizations for SOC 2 reports that unlock enterprise sales and vendor due diligence.", tags: ["Trust Services", "Controls", "Reporting"] },
      { id: "nist", icon: "landmark", title: "NIST CSF", desc: "Applies NIST CSF as a practical lens to prioritize, measure, and continuously improve security maturity.", tags: ["CSF", "Maturity", "Prioritize"] },
      { id: "nca", icon: "globe", title: "NCA ECC", desc: "Guides Saudi entities through NCA ECC compliance for essential cyber-infrastructure protection.", tags: ["ECC", "Essential Services", "Compliance"] }
    ]
  },
  {
    id: "architecture",
    icon: "cpu",
    title: "Security Architecture",
    intro: "Designing security that protects business-critical environments without slowing them down.",
    items: [
      { id: "segmentation", icon: "network", title: "Network Segmentation", desc: "Reduces blast radius by isolating critical systems and payment flows into tightly governed zones." },
      { id: "cloud", icon: "cloud", title: "Cloud Security", desc: "Secures cloud boundaries, workloads, and identities so innovation does not outpace control.", tags: ["Cloud", "Workloads", "Identity"] },
      { id: "iam", icon: "key", title: "Identity & Access Management", desc: "Centers access decisions on least-privilege identity so the right people reach only the right systems." },
      { id: "zerotrust", icon: "lock", title: "Zero Trust", desc: "Replaces perimeter trust with continuous verification across users, devices, and applications." },
      { id: "reviews", icon: "compass", title: "Secure Architecture Reviews", desc: "Catches exploitable design gaps before they reach production at a fraction of remediation cost." }
    ]
  },
  {
    id: "consulting",
    icon: "users",
    title: "Consulting & Advisory",
    intro: "Executive security advisory that moves from assessment to measurable outcome.",
    items: [
      {"id":"engineering","title":"Security Engineering & Identity","desc":"Review infrastructure hardening, network segmentation, and access controls. Produce a prioritized set of technical changes with owners and acceptance criteria.","icon":"key"},
      {"id":"validation","title":"Control Testing & Security Assurance","desc":"Assess whether controls work in practice, document gaps and evidence, and define what to retest after remediation.","icon":"checkcircle"},
      {"id":"strategy","icon":"gauge","title":"Security Strategy & Risk Advisory","desc":"Assess current capabilities, prioritize security investments, and build a roadmap that leadership can use to track progress.","tags":["Strategy","Risk Prioritization"]},
      {"id":"assurance","icon":"audit","title":"Regulatory & Audit Readiness","desc":"Map controls across PCI DSS, SAMA CSF, NCA ECC, ISO/IEC 27001, and SOC 2. Prepare evidence and a remediation plan for assessment.","tags":["Control Mapping","Audit Readiness"]},
      {"id":"resilience","icon":"shield","title":"Incident Response Readiness","desc":"Review incident roles, escalation paths, and response procedures. Identify gaps in coordination and recovery planning.","tags":["Response Readiness","Resilience"]},
      {"id":"operations","icon":"eye","title":"Security Operations & Monitoring","desc":"Review monitoring coverage, triage workflows, and intrusion-analysis practices. Prioritize improvements for security operations teams.","tags":["Monitoring","Intrusion Analysis"]},
      {"id":"architecture-review","icon":"compass","title":"Security Architecture Review","desc":"Assess network boundaries, identity controls, and infrastructure designs. Document findings and prioritize remediation with technical teams.","tags":["Architecture","Identity","Networks"]},
      {"id":"training","icon":"users","title":"Security Awareness & Training","desc":"Develop role-specific security awareness and practitioner training around the risks and responsibilities your teams face.","tags":["Awareness","Capability Development"]},
      { id: "gap", icon: "checkcircle", title: "Gap Assessments", desc: "Maps current state against target frameworks to expose exactly where and what to fix." },
      { id: "audit", icon: "list", title: "Audit Readiness", desc: "Prepares evidence and processes so third-party audits close clean on the first pass." },
      { id: "vciso", icon: "users", title: "Virtual CISO", desc: "Provides senior security leadership on demand — executive direction without the full-time cost.", tags: ["Leadership", "Strategy", "Governance"] },
      { id: "risk", icon: "gauge", title: "Risk Assessments", desc: "Quantifies exposure in business terms so leadership can act on what matters most." },
      { id: "policy", icon: "file", title: "Policy Development", desc: "Converts regulatory requirements into practical, enforceable policy teams actually follow." },
      { id: "awareness", icon: "eye", title: "Security Awareness", desc: "Turns employees into a first line of defense with focused, measurable awareness programs." }
    ]
  },
  {
    id: "automation",
    icon: "zap",
    title: "Compliance Automation",
    intro: "Making compliance continuous, evidence-driven, and operationally light.",
    items: [
      { id: "evidence", icon: "box", title: "Audit Evidence & Readiness", desc: "Centralizes controls and evidence so compliance becomes a by-product of daily work.", tags: ["Evidence", "Controls", "Automation"] },
      { id: "grc", icon: "layers", title: "GRC Platforms", desc: "Configures GRC tooling to consolidate risk, control, and audit data into one governed view." },
      { id: "continuous", icon: "refreshcircle", title: "Continuous Compliance", desc: "Keeps posture continuously aligned with frameworks instead of sprinting before each audit." },
      { id: "auditauto", icon: "audit", title: "Audit Automation", desc: "Automates evidence collection and reporting to cut audit effort and accelerate close-out." }
    ]
  }
];

// Curated homepage capability set (single flat grid, max 8 cards).
// Each reference resolves against advisoryGroups for titles/descriptions.
const ADVISORY_FEATURED = [
  {
    "group": "consulting",
    "id": "strategy"
  },
  {
    "group": "consulting",
    "id": "assurance"
  },
  {
    "group": "consulting",
    "id": "resilience"
  },
  {
    "group": "consulting",
    "id": "operations"
  },
  {
    "group": "consulting",
    "id": "architecture-review"
  },
  {
    "group": "consulting",
    "id": "training"
  },
  { group: "consulting", id: "engineering" },
  { group: "consulting", id: "validation" }
];

function renderAdvisoryGroups() {
  const grid = document.getElementById("advisory-groups");
  if (!grid) return;
  grid.innerHTML = ADVISORY_FEATURED.map((ref, i) => {
    const group = advisoryGroups.find((g) => g.id === ref.group);
    const item = group && group.items.find((it) => it.id === ref.id);
    if (!item) return "";
    const title = pickOr(`advisoryGroups:${ref.group}:${ref.id}:title`, item.title);
    const desc = pickOr(`advisoryGroups:${ref.group}:${ref.id}:desc`, item.desc);
    const cat = (window.I18n ? I18n.get(`ui.advisory.cat.${ref.group}`) : null) || (group ? group.title : "");
    const tags = (item.tags || []).map((t) => `<span class="advisory-tag">${esc(t)}</span>`).join("");
    return `
    <article class="advisory-card reveal d${i % 4}">
      <div class="advisory-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ADVISORY_ICONS[item.icon] || ADVISORY_ICONS.shield}</svg>
      </div>
      <span class="advisory-cat">${esc(cat)}</span>
      <h3>${esc(title)}</h3>
      <p>${esc(desc)}</p>
      ${tags ? `<div class="advisory-tags">${tags}</div>` : ""}
    </article>`;
  }).join("");
}

function renderAdvisory() {
  renderAdvisoryGroups();
}

function setupAdvisory() {
  renderAdvisory();
}
// 6. Form Validation & Submission
function setupFormValidation() {
  const contactForm = document.getElementById("grc-intake-form");
  const successPanel = document.getElementById("contact-success");
  const successAgainBtn = document.getElementById("contact-success-again");
  const submitBtn = document.getElementById("frm-submit-btn");
  const formError = document.getElementById("contact-form-error");
  if (!contactForm) return;
  const draftPanel = document.getElementById("contact-draft");
  const draftText = document.getElementById("contact-draft-text");
  const draftStatus = document.getElementById("contact-draft-status");
  const openDraft = document.getElementById("contact-open-draft");
  const successTitle = document.getElementById("contact-draft-title");
  const successDescription = successPanel.querySelector(".success-desc");
  let sent = false;

  // Keep the "no email app" fallback link pointed at the configured inbox so
  // the address is defined in exactly one place.
  const successMailto = document.getElementById("contact-success-mailto");
  if (successMailto) successMailto.href = "mailto:" + CONTACT_EMAIL;

  const fields = [
    {
      input: document.getElementById("client-name"),
      error: document.getElementById("err-client-name"),
      required: "ui.form.errNameRequired"
    },
    {
      input: document.getElementById("client-org"),
      error: document.getElementById("err-client-org"),
      required: "ui.form.errOrgRequired"
    },
    {
      input: document.getElementById("client-email"),
      error: document.getElementById("err-client-email"),
      required: "ui.form.errEmailRequired",
      email: "ui.form.errEmailInvalid"
    },
    {
      input: document.getElementById("client-message"),
      error: document.getElementById("err-client-message"),
      required: "ui.form.errMessageRequired"
    }
  ];

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const fallbackMessages = {
    "ui.form.errNameRequired": "Please enter your name.",
    "ui.form.errOrgRequired": "Please enter your company.",
    "ui.form.errEmailRequired": "Please enter your email.",
    "ui.form.errEmailInvalid": "Please enter a valid email address.",
    "ui.form.errMessageRequired": "Please tell us how we can help."
  };

  function fieldMessage(key) {
    if (window.I18n) {
      const t = I18n.get(key);
      if (t != null) return t;
    }
    return fallbackMessages[key] || "";
  }

  function setFieldState(field, ok, message) {
    if (field.error) {
      field.error.textContent = ok ? "" : message;
      field.error.hidden = ok;
    }
    field.input.classList.toggle("invalid", !ok);
    field.input.setAttribute("aria-invalid", ok ? "false" : "true");
  }

  function validateField(field) {
    const value = field.input.value.trim();
    let ok = true;
    let message = "";
    if (ok && field.required && !value) {
      ok = false;
      message = fieldMessage(field.required);
    } else if (ok && field.email && value && !emailRe.test(value)) {
      ok = false;
      message = fieldMessage(field.email);
    }
    setFieldState(field, ok, message);
    return ok;
  }

  function resetValidation() {
    fields.forEach((f) => {
      f.input.classList.remove("invalid");
      f.input.removeAttribute("aria-invalid");
      if (f.error) f.error.hidden = true;
    });
  }

  function showFormAgain() {
    if (successPanel) successPanel.hidden = true;
    if (formError) formError.hidden = true;
    contactForm.hidden = false;
    if (sent) contactForm.reset();
    sent = false;
    resetValidation();
  }

  fields.forEach((f) => {
    f.input.addEventListener("blur", () => {
      if (f.input.value.trim() || f.input.classList.contains("invalid")) {
        validateField(f);
      }
    });
    f.input.addEventListener("input", () => {
      if (f.input.classList.contains("invalid")) validateField(f);
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let firstInvalid = null;
    fields.forEach((f) => {
      if (!validateField(f) && !firstInvalid) firstInvalid = f;
    });
    if (firstInvalid) {
      firstInvalid.input.focus();
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("is-sending");
    }
    if (formError) formError.hidden = true;

    const name = document.getElementById("client-name").value.trim();
    const company = document.getElementById("client-org").value.trim();
    const email = document.getElementById("client-email").value.trim();
    const message = document.getElementById("client-message").value.trim();

    const subject = fieldMessage("ui.form.mailtoSubject") || "Consulting inquiry from the MA Guard site";
    const nameLbl = fieldMessage("ui.form.mailtoName") || "Name";
    const companyLbl = fieldMessage("ui.form.mailtoCompany") || "Company";
    const emailLbl = fieldMessage("ui.form.mailtoEmail") || "Email";
    const body =
      nameLbl + ": " + name + "\n" +
      companyLbl + ": " + company + "\n" +
      emailLbl + ": " + email + "\n\n" +
      message;

    const mailtoUrl =
      "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    const showResult = (delivered) => {
      sent = delivered;
      draftPanel.hidden = delivered;
      draftStatus.textContent = "";
      for (const [el, draftKey, sentKey] of [[successTitle, "successTitle", "sentTitle"], [successDescription, "successDesc", "sentDesc"], [successAgainBtn, "successAgain", "sendAnother"]]) {
        const key = "ui.form." + (delivered ? sentKey : draftKey);
        el.dataset.i18n = key;
        el.textContent = fieldMessage(key);
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.classList.remove("is-sending");
      }
      contactForm.hidden = true;
      successPanel.hidden = false;
      successPanel.focus();
    };

    // Server-side lead capture when a backend endpoint is configured. When the
    // endpoint is empty, submissions fall back to the privacy-friendly mailto
    // flow below, so leads are never lost and no secrets are required.
    if (CONTACT_FORM_ENDPOINT) {
      fetch(CONTACT_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: name, company: company, email: email, message: message })
      })
        .then((res) => {
          if (!res.ok) throw new Error("HTTP " + res.status);
          showResult(true);
        })
        .catch(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove("is-sending");
          }
          if (formError) formError.hidden = false;
        });
      return;
    }

    openDraft.href = mailtoUrl;
    draftText.value = "To: " + CONTACT_EMAIL + "\n" + subject + "\n\n" + body;
    showResult(false);
  });

  document.getElementById("contact-copy-draft").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(draftText.value);
      draftStatus.textContent = fieldMessage("ui.form.draftCopied");
    } catch {
      draftText.focus();
      draftText.select();
      draftStatus.textContent = fieldMessage("ui.form.selectDraft");
    }
  });

  if (successAgainBtn) {
    successAgainBtn.addEventListener("click", () => {
      showFormAgain();
      const nameInput = document.getElementById("client-name");
      if (nameInput) nameInput.focus();
    });
  }

  // Contact CTAs — reset to a fresh form and focus the relevant field.
  document.querySelectorAll(".contact-cta").forEach((cta) => {
    cta.addEventListener("click", () => {
      if (successPanel && !successPanel.hidden) {
        showFormAgain();
      }
      const target = cta.getAttribute("data-focus");
      if (!target) return;
      window.setTimeout(() => {
        const el = document.getElementById(target);
        if (el) el.focus();
      }, 50);
    });
  });
}

// 8. Header Scroll Shadows + Reading Progress
function setupScrollEffects() {
  const header = document.querySelector("header");
  const progress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min((window.scrollY / max) * 100, 100) : 0;
      progress.style.width = pct + "%";
    }
  }, { passive: true });
}

// 10. Language / RTL Toggle (EN / AR)
function setupLanguageToggle() {
  const langBtn = document.getElementById("lang-toggle-btn");
  if (!langBtn) return;

  langBtn.addEventListener("click", () => {
    if (!window.I18n) return;
    const next = I18n.currentLang === "ar" ? "en" : "ar";
    I18n.setLanguage(next);
  });
}

// 9. Scroll Reveal Animations
function setupScrollReveal() {
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  document.body.classList.add("js-anim");

  if (!("IntersectionObserver" in window)) {
    revealEls.forEach(el => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  revealEls.forEach(el => observer.observe(el));
}

// =============================================================================
// AUTHORITY PLATFORM - REUSABLE CONTENT COMPONENTS
// Single source of truth: edit authorityData and every section re-renders.
// Renderers guard against missing containers, so sections can be reintroduced
// on future secondary pages simply by adding their container to the markup.
// =============================================================================

const authorityData = {
  techStack: [
    { id: "tech-1", category: "Security Platforms", items: [
      { id: "t-sec-1", name: "Fortinet", mono: "FT", note: "Firewalls & NGFW" },
      { id: "t-sec-2", name: "Palo Alto", mono: "PA", note: "Next-generation firewalls" },
      { id: "t-sec-3", name: "Check Point", mono: "CP", note: "Security gateways" },
      { id: "t-sec-4", name: "Sophos", mono: "SO", note: "Endpoint & network security" }
    ]},
    { id: "tech-2", category: "Security Operations", items: [
      { id: "t-sec-5", name: "Tenable", mono: "TN", note: "Vulnerability management" },
      { id: "t-sec-6", name: "Qualys", mono: "QL", note: "Cloud security & compliance scanning" },
      { id: "t-sec-7", name: "Nessus", mono: "NS", note: "Vulnerability assessment" },
      { id: "t-sec-8", name: "Splunk", mono: "SP", note: "SIEM & log analytics" },
      { id: "t-sec-9", name: "Microsoft Sentinel", mono: "SE", note: "Cloud-native SIEM / SOAR" },
      { id: "t-sec-10", name: "SIEM / SOAR", mono: "SI", note: "Detection & response platforms" }
    ]},
    { id: "tech-3", category: "GRC Platforms", items: [
      { id: "t-cmp-1", name: "ServiceNow GRC", mono: "SG", note: "Governance, risk & compliance platform" },
      { id: "t-cmp-2", name: "Archer", mono: "AR", note: "GRC & risk management" },
      { id: "t-cmp-3", name: "SharePoint", mono: "SH", note: "Policy & evidence management" },
      { id: "t-cmp-4", name: "Policy Management", mono: "PM", note: "Control & policy lifecycle" },
      { id: "t-cmp-5", name: "Risk Registers", mono: "RR", note: "Risk & issue tracking" }
    ]},
    { id: "tech-4", category: "Cloud & Identity", items: [
      { id: "t-cld-1", name: "AWS", mono: "AW", note: "Cloud platform" },
      { id: "t-cld-2", name: "Microsoft Azure", mono: "AZ", note: "Cloud platform" },
      { id: "t-cld-3", name: "Entra ID", mono: "EN", note: "Identity & access" },
      { id: "t-cld-4", name: "Zero Trust Architecture", mono: "ZT", note: "Identity-based security model" },
      { id: "t-cld-5", name: "MFA & SSO", mono: "MS", note: "Authentication controls" }
    ]},
    { id: "tech-5", category: "Infrastructure & Architecture", items: [
      { id: "t-inf-1", name: "Active Directory", mono: "AD", note: "Directory & identity services" },
      { id: "t-inf-2", name: "Cisco", mono: "CS", note: "Routing & switching" },
      { id: "t-inf-3", name: "Juniper", mono: "JN", note: "Network infrastructure" },
      { id: "t-inf-4", name: "Network Segmentation", mono: "NM", note: "Network zoning & isolation" }
    ]}
  ],
  whyClients: [
    { id: "why-1", icon: "landmark", title: "Board-Ready Communication", desc: "Translates complex regulatory exposure into the language of risk, capital, and operational resilience that leadership decisions require." },
    { id: "why-2", icon: "layers", title: "Dual Governance + Technical Depth", desc: "Writes GRC policies and reviews real firewall rules, cloud boundaries, and access lists — governance that matches engineering reality." },
    { id: "why-3", icon: "globe", title: "GCC Regulatory Authority", desc: "NIST CSF and NCA ECC specialization refined inside national banks and giga-projects across the GCC." },
    { id: "why-4", icon: "shield", title: "Hands-On Remediation", desc: "Closes gaps where they actually live rather than delivering a report — audits close clean the first time." },
    { id: "why-5", icon: "zap", title: "Proven Compliance Acceleration", desc: "Historically reduces compliance gaps by 60% to 80% before third-party audits and keeps certification timelines on track." },
    { id: "why-6", icon: "lock", title: "Confidential & Trusted Advisor", desc: "Operates with absolute discretion on sensitive audit, infrastructure, and governance material." }
  ],
  /*
    CASE STUDIES - enterprise consulting engagements.
    CMS payload shape (hydrate via window.MAACaseStudies.setData):
    {
      id: string, title: string, client: string, industry: string, region: string,
      year: string, duration: string, status: string,
      frameworks: string[], tags: string[], summary: string,
      challenge: string, assessment: string,
      approach: string[], implementation: string[],
      technologies: string[], outcomes: string[],
      metrics: [{ value: string, label: string }],
      lessons: string[], timeline: [{ phase: string, desc: string }]
    }
  */
  caseFilters: [
    { id: "pci", label: "PCI DSS", match: ["pci-dss", "pci"] },
    { id: "iso27001", label: "ISO 27001", match: ["iso-27001", "iso27001", "isms"] },
    { id: "soc2", label: "SOC 2", match: ["soc-2", "soc2"] },
    { id: "sama", label: "SAMA", match: ["sama-csf", "sama"] },
    { id: "nca", label: "NCA", match: ["nca-ecc", "nca"] },
    { id: "cloud", label: "Cloud", match: ["cloud"] },
    { id: "banking", label: "Banking", match: ["banking"] },
    { id: "healthcare", label: "Healthcare", match: ["health", "healthcare", "healthtech", "phi", "hipaa"] },
    { id: "government", label: "Government", match: ["government", "giga", "critical-infrastructure", "smart-city"] }
  ],
  caseStudies: [
    {
      "id": "cs-snb",
      "title": "PCI DSS Compliance and Audit Readiness",
      "client": "Saudi National Bank",
      "industry": "Banking",
      "country": "Saudi Arabia",
      "frameworks": [
        "PCI DSS"
      ],
      "tags": [
        "Payment Security"
      ],
      "summary": "Led and supported payment-security compliance work for a major financial institution.",
      "solution": "Supported PCI DSS compliance and audit activities to prepare for assessment.",
      "businessImpact": "Supported audit readiness and certification processes."
    },
    {
      "id": "cs-diriyah",
      "title": "Cybersecurity Architecture Review",
      "client": "Diriyah project",
      "industry": "Large-scale development",
      "country": "Saudi Arabia",
      "frameworks": [],
      "tags": [
        "Government",
        "Security Architecture"
      ],
      "summary": "Conducted a cybersecurity architecture review in a large-scale development environment.",
      "solution": "Reviewed security architecture and assessed controls for the project.",
      "businessImpact": "Delivered an enterprise-level cybersecurity architecture assessment."
    },
    {
      "id": "cs-sama",
      "title": "SAMA CSF Implementation",
      "client": "Insurance sector engagement",
      "industry": "Insurance",
      "country": "Saudi Arabia",
      "frameworks": [
        "SAMA CSF"
      ],
      "tags": [
        "Regulatory Readiness"
      ],
      "summary": "Supported implementation of the Saudi Central Bank cybersecurity framework in the insurance sector.",
      "solution": "Contributed to gap assessment and implementation against SAMA CSF requirements."
    },
    {
      "id": "cs-nbe",
      "title": "Payment Security and Biometric MFA",
      "client": "National Bank of Egypt",
      "industry": "Banking",
      "country": "Egypt",
      "frameworks": [
        "PCI DSS",
        "CBE Cybersecurity Framework"
      ],
      "tags": [
        "Identity Security"
      ],
      "summary": "Supervised banking security work spanning payment compliance, monitoring, and identity controls.",
      "solution": "Led and supported PCI DSS compliance programs and helped implement biometric multi-factor authentication.",
      "assessment": "Conducted security risk assessments, vulnerability analysis, and control testing. Prepared executive and regulatory reports on cybersecurity posture.",
      "businessImpact": "Maintained PCI DSS compliance across audit cycles from 2018 to 2024 and strengthened identity security through MFA."
    },
    {
      "id": "cs-controls",
      "title": "Multi-framework Control Mapping",
      "client": "Enterprise advisory work",
      "industry": "Enterprise",
      "frameworks": [
        "PCI DSS",
        "ISO/IEC 27001",
        "SOC 2"
      ],
      "tags": [
        "Control Mapping"
      ],
      "summary": "Mapped common control requirements across PCI DSS, ISO/IEC 27001, and SOC 2.",
      "solution": "Developed multi-framework control mapping and conducted gap assessments."
    },
    {
      "id": "cs-awareness",
      "title": "Security Awareness for a Technology Startup",
      "client": "Technology startup",
      "industry": "Technology",
      "country": "Saudi Arabia",
      "frameworks": [],
      "tags": [
        "Security Awareness",
        "Training"
      ],
      "summary": "Delivered a security awareness program for a growing technology organization.",
      "solution": "Delivered security awareness training as part of enterprise advisory work."
    }
  ]
};

// Escape user-facing strings before they enter rendered HTML.
function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

// =============================================================================
// Homepage section renderers: Why, Technology Stack, Career
// =============================================================================

function renderWhy() {
  const grid = document.getElementById("reasons-grid");
  if (!grid || !authorityData.whyClients.length) return;
  grid.innerHTML = authorityData.whyClients.map((item, i) => {
    const title = pickOr(`whyClients:${item.id}:title`, item.title);
    const desc = pickOr(`whyClients:${item.id}:desc`, item.desc);
    return `
    <article class="card reason-card reveal d${i % 4}">
      <div class="reason-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ADVISORY_ICONS[item.icon] || ADVISORY_ICONS.shield}</svg>
      </div>
      <h3>${esc(title)}</h3>
      <p>${esc(desc)}</p>
    </article>`;
  }).join("");
}

function renderTechStack() {
  const grid = document.getElementById("tech-stack-grid");
  if (!grid || !authorityData.techStack.length) return;
  grid.innerHTML = authorityData.techStack.map((cat) => {
    const title = pickOr(`techStack:${cat.id}:title`, cat.category);
    const chips = cat.items.map((t) => {
      const name = pickOr(`techStack:${cat.id}:${t.id}:name`, t.name);
      const note = pickOr(`techStack:${cat.id}:${t.id}:note`, t.note || "");
      return `<span class="tech-chip" ${note ? `data-tip="${esc(note)}"` : ""}>${esc(name)}</span>`;
    }).join("");
    return `
    <section class="card tech-group">
      <h3>${esc(title)}</h3>
      <div class="tech-chips">${chips}</div>
    </section>`;
  }).join("");
}

// Render every homepage authority section into its container.
function setupAuthoritySections() {
  renderWhy();
  if (document.querySelector("#tech-stack details[open]")) renderTechStack();
}

/* =============================================================================
   PROFESSIONAL CREDENTIALS SECTION (Premium)
   Renders a clean professional credential wall from data/certifications.json.
   Badges are a visual showcase only — no verification links or labels.
   ============================================================================= */

// Embedded copy of data/certifications.json, used ONLY when fetch() is
// unavailable (file:// protocol or sandboxed contexts). Keeps the badge wall
// rendering even before the site is served over HTTP.
// data/certifications.json remains the canonical source whenever fetch works.
const CRED_BADGES_FALLBACK = [
  { id: "iso27001-la", title: "ISO/IEC 27001 Lead Auditor", issuer: "IRCA / PECB", badge: "img/cert-badges/iso-iec-27001-lead-auditor.1.png", featured: true },
  { id: "iso27001-sli", title: "ISO/IEC 27001 Senior Lead Implementer", issuer: "PECB", badge: "img/cert-badges/iso-iec-27001-senior-lead-implementer.png", featured: true },
  { id: "gcih", title: "GIAC Certified Incident Handler (GCIH)", issuer: "SANS SEC504: Hacker Tools, Techniques, Exploits & Incident Handling", badge: "img/cert-badges/giac-certified-incident-handler-gcih.png", featured: true },
  { id: "gcia", title: "GIAC Certified Intrusion Analyst (GCIA)", issuer: "SANS SEC503: Intrusion Detection In-Depth", badge: "img/cert-badges/giac-certified-intrusion-analyst-gcia.png", featured: true },
  { id: "ceh", title: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", badge: "img/cert-badges/CEH_2E345519D3F7.png", featured: true },
  { id: "chfi", title: "Computer Hacking Forensic Investigator (CHFI)", issuer: "EC-Council", badge: "img/cert-badges/CHFI_EC3C17017B4E.png", featured: true },
  { id: "comptia-secplus", title: "CompTIA Security+", issuer: "CompTIA", badge: "img/cert-badges/comptia-security-ce-certification.png", featured: false },
  { id: "ccna", title: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco", badge: "img/cert-badges/ccna.png", featured: false },
  { id: "itil-v3", title: "ITIL V3 Foundation", issuer: "AXELOS / ITIL", badge: "img/cert-badges/ITIL-4-Foundation.png", featured: false },
  { id: "pmp-ca", title: "Project Management Professional (PMP)", issuer: "Canadian Academy", badge: "img/cert-badges/bb_-_logo-removebg-preview.png", featured: false },
  { id: "mandiant-windows", title: "Windows Enterprise Incident Response", issuer: "Mandiant (Google Cloud)", badge: "img/cert-badges/Mandiant-Network-Traffic-Analysis-Badge_WEIR.png", featured: false },
  { id: "mandiant-nta", title: "Network Traffic Analysis", issuer: "Mandiant (Google Cloud)", badge: "img/cert-badges/Mandiant-Network-Traffic-Analysis-Badge_NTA.png", featured: false },
  { id: "fortinet-nse", title: "The Threat Landscape", issuer: "Fortinet NSE Institute", badge: "img/cert-badges/FORTINET The Threat Landscape.png", featured: false }
];

// Deterministic badge display order: ISO group, then GIAC, then EC-Council,
// then the remaining certifications. Any certification id not listed here (or
// without an explicit priority) renders after the known order, preserving its
// incoming relative position. This keeps the wall stable across refresh,
// language switch, live data, and the embedded fallback.
const CRED_ORDER = [
  "iso27001-la", "iso27001-sli",
  "gcih", "gcia",
  "ceh", "chfi",
  "comptia-secplus", "ccna", "itil-v3", "pmp-ca",
  "mandiant-windows", "mandiant-nta", "fortinet-nse"
];
const CRED_PRIORITY = {};
CRED_ORDER.forEach((id, i) => {
  CRED_PRIORITY[id] = i + 1;
});

function sortCreds(items) {
  return items.slice().sort((a, b) => {
    const pa = a && a.priority != null ? Number(a.priority) : (CRED_PRIORITY[a && a.id] || Number.MAX_SAFE_INTEGER);
    const pb = b && b.priority != null ? Number(b.priority) : (CRED_PRIORITY[b && b.id] || Number.MAX_SAFE_INTEGER);
    return pa - pb;
  });
}

// Embedded copy of data/gallery.json — same fallback purpose as the badge copy.
const GALLERY_ITEMS_FALLBACK = [
  { id: "nbe-pcidss-certificate", file: "img/gallery/nbe-pcidss-certificate-web.jpg", thumbnail: "img/gallery/nbe-pcidss-certificate-web-640.webp", alt: "PCI DSS Compliance — National Bank of Egypt", title: "PCI DSS Compliance — National Bank of Egypt", label: "Professional Recognition", location: "Egypt", description: "Contributed to the implementation and sustained operation of PCI DSS security controls during my cybersecurity and GRC tenure at the National Bank of Egypt.", value: "Hands-on experience supporting payment card security, compliance assessments, control implementation, remediation, and audit readiness within a regulated banking environment.", category: "professional", fit: "contain", ratio: "4 / 3" },
  { id: "conference-bali-2022", file: "img/gallery/conference-bali-2022-web.jpg", thumbnail: "img/gallery/conference-bali-2022-web-640.webp", alt: "ControlCase Conference 2022 — Bali", title: "ControlCase Conference 2022", label: "Professional Conference", year: "2022", location: "Bali, Indonesia", description: "Represented the National Bank of Egypt at the ControlCase Conference 2022, where I participated in discussions on emerging practices in data security, data privacy, compliance, and secure implementation.", value: "Recognized during the conference while representing the National Bank of Egypt.", value2: "The conference strengthened my exposure to international approaches to compliance implementation, data protection, and enterprise security.", emphasis: ["Represented the National Bank of Egypt", "Recognized during the conference while representing the National Bank of Egypt."], category: "professional", featured: true, ratio: "4 / 3" },
  { id: "arab-security-2018", file: "img/gallery/mcit-minister-web.jpg", thumbnail: "img/gallery/mcit-minister-web-640.webp", alt: "Arab Security Conference & Exhibition 2018 — Cairo", title: "Arab Security Conference & Exhibition — 2018", label: "Professional Conference", year: "2018", location: "Cairo, Egypt", description: "Participated in the Arab Security Conference & Exhibition, engaging with cybersecurity professionals and industry leaders on emerging security trends and practices.", value: "The conference provided an opportunity to connect with cybersecurity professionals and meet H.E. Eng. Amr Talaat, Minister of Communications and Information Technology of Egypt.", category: "professional", fit: "contain", ratio: "4 / 3" },
  { id: "icatas-2019", file: "img/gallery/icatas-2019-web.jpg", thumbnail: "img/gallery/icatas-2019-web-640.webp", alt: "4th ICaTAS 2019 — International Conference on Advanced Technology and Applied Sciences", title: "4th International Conference on Advanced Technology and Applied Sciences (ICaTAS)", label: "Academic Conference", year: "2019", description: "Presented my research on MANET Energy Consumption using proposed Ant Colony Optimization and Integer Linear Programming Algorithms.", value: "Demonstrates the engineering, analytical, and research foundation underlying my approach to cybersecurity, infrastructure, and technology risk.", category: "academic", ratio: "4 / 3" }
];

const credState = {
  items: [],
  revealed: false,
  fallback: false
};

function credT(key, fallback) {
  if (window.I18n) {
    const v = I18n.get(key);
    if (v != null) return v;
  }
  return fallback;
}

// Kick off data load and wire UI once.
function initCredentials() {
  const strip = document.getElementById("credentials-badge-strip");
  if (!strip) {
    showCredFallback();
    return;
  }

  fetch("data/certifications.json", { cache: "no-cache" })
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then((data) => {
      credState.items = Array.isArray(data) ? data.filter((c) => c && c.id) : [];
      if (!credState.items.length) throw new Error("empty");
      applyCredentialData();
    })
    .catch((err) => {
      // fetch() of local JSON is blocked on file:// and in some sandboxes;
      // fall back to the embedded copy so credentials always render.
      console.warn("Credentials fetch failed — using embedded credential data:", err);
      credState.items = Array.isArray(CRED_BADGES_FALLBACK) ? CRED_BADGES_FALLBACK.filter((c) => c && c.id) : [];
      if (!credState.items.length) {
        showCredFallback();
        return;
      }
      applyCredentialData();
    });
}

function applyCredentialData() {
  renderCredentialCards(credState.items);
  watchCredImages();
  updateCarousels();
  if (window.I18n && !credState.revealed) {
    credState.revealed = true;
    I18n.onChange(localizeCredentials);
  }
}

// Hide the credentials section's inner blocks and show a compact placeholder
// card instead, so the section never renders as empty space.
function showCredFallback() {
  if (credState.fallback) return;
  credState.fallback = true;
  const section = document.getElementById("credentials");
  const fallback = document.getElementById("credentials-fallback");
  if (section) section.classList.add("creds-fallback");
  if (fallback) fallback.hidden = false;
}

// If a single badge image fails to load, mark only that card so the rest of
// the wall stays intact. Delegated on the strip so re-renders keep working.
function watchCredImages() {
  const strip = document.getElementById("credentials-badge-strip");
  if (!strip) return;
  strip.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.classList && t.classList.contains("cred-badge-img")) {
      const card = t.closest(".cred-badge-card");
      if (card) card.classList.add("is-missing");
    }
  }, true);
}

// ---------- Badge wall: static single-row gallery ----------

function credBadgeHtml(cert) {
  const title = pickOr("certifications:" + cert.id + ":title", cert.title);
  const issuer = pickOr("certifications:" + cert.id + ":issuer", cert.issuer || "");
  const ariaLabel = issuer ? title + " - " + issuer : title;
  const inner =
    '<span class="badge-stage" data-badge-id="' + esc(cert.id) + '">' +
      '<img class="cred-badge-img" src="' + esc(cert.badge) + '" alt="' + esc(title) + '" width="600" height="600" loading="lazy" decoding="async">' +
    "</span>" +
    '<span class="cred-badge-title">' + esc(title) + "</span>" +
    '<span class="cred-badge-issuer">' + esc(issuer) + "</span>";
  return (
    '<div class="cred-badge-card" role="img" aria-label="' + esc(ariaLabel) + '">' +
      inner +
    "</div>"
  );
}

function renderCredentialCards(items) {
  const strip = document.getElementById("credentials-badge-strip");
  if (!strip) return;
  strip.innerHTML = sortCreds(items).map((c) => credBadgeHtml(c)).join("");

  const count = document.getElementById("credentials-badge-count");
  const certWord = credT("ui.credentials.certWord", "certifications");
  if (count) count.textContent = items.length + " " + certWord;
}

// Re-localize dynamic text when the language changes.
function localizeCredentials() {
  if (credState.fallback || !credState.items.length) return;
  renderCredentialCards(credState.items);
}

// CMS integration hooks for the credentials section.
window.MAACredentials = {
  data: () => credState.items.slice(),
  reload: initCredentials
};

/* =============================================================================
   HIGHLIGHTS GALLERY (Professional / Academic)
   Renders cards from data/gallery.json (a static manifest), re-localizes
   through the i18n store (gallery:<id>:title / :caption), and drives a
   dedicated lightbox.
   Images are probed before their src is set: if the file has not been uploaded
   yet, the card falls back to a branded placeholder instead of a broken image.
   ============================================================================= */

const galleryState = {
  items: [],
  current: -1,
  active: 0,
  zoomed: false,
  lightboxOpen: false,
  lastTrigger: null,
  localized: false
};

function initHighlightsGallery() {
  const grid = document.getElementById("highlights-gallery");
  if (!grid) return;

  fetch("data/gallery.json", { cache: "no-cache" })
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then((data) => {
      galleryState.items = Array.isArray(data) ? data.filter((g) => g && g.id && g.file) : [];
      if (!galleryState.items.length) throw new Error("empty");
      applyGalleryData();
    })
    .catch((err) => {
      // fetch() of local JSON is blocked on file:// and in some sandboxes;
      // fall back to the embedded copy so highlights always render.
      console.warn("Gallery fetch failed — using embedded gallery data:", err);
      galleryState.items = Array.isArray(GALLERY_ITEMS_FALLBACK) ? GALLERY_ITEMS_FALLBACK.filter((g) => g && g.id && g.file) : [];
      if (!galleryState.items.length) {
        const col = document.getElementById("highlights");
        if (col) col.hidden = true;
        return;
      }
      applyGalleryData();
    });
}

function applyGalleryData() {
  renderGalleryCards();
  wireGalleryLightbox();
  updateCarousels();
  if (window.I18n && !galleryState.localized) {
    galleryState.localized = true;
    I18n.onChange(localizeGallery);
  }
}

function galleryFallbackSvg(title) {
  return (
    '<span class="gallery-card-fallback" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>' +
      "<span>" + esc(title) + "</span>" +
    "</span>"
  );
}

// Highlight the most distinctive segment of a highlight title with the brand
// gradient: the trailing "— Organization" (em dash) or a trailing year.
// All input is escaped; the wrapped segment is then styled via CSS.
function galleryTitleHighlight(title) {
  const t = String(title || "");
  const dash = t.match(/^(.*?\S)(\s*[\u2014-]\s*.+)$/);
  if (dash) {
    return esc(dash[1]) + '<span class="gallery-title-hl">' + esc(dash[2]) + "</span>";
  }
  const year = t.match(/^(.*?\S)(\s*\d{4})$/);
  if (year) {
    return esc(year[1]) + '<span class="gallery-title-hl">' + esc(year[2]) + "</span>";
  }
  return esc(t);
}

function galleryMetaText(item) {
  const year = pickOr("gallery:" + item.id + ":year", item.year || "");
  const location = pickOr("gallery:" + item.id + ":location", item.location || "");
  return [location, year].filter(Boolean).join(" \u00b7 ");
}

// Emphasize key achievement phrases (wrapped by the i18n store's "emphasis"
// list) with a styled accent. Input is escaped first; phrases are matched
// against the escaped output, so they must not contain HTML-special chars.
function galleryEmphasize(text, phrases) {
  let out = esc(text);
  (Array.isArray(phrases) ? phrases : []).forEach((p) => {
    if (!p) return;
    try {
      const re = new RegExp(escRegExp(p), "g");
      out = out.replace(re, '<em class="gallery-em">$&</em>');
    } catch (e) { /* skip unmatched phrase */ }
  });
  return out;
}

function escRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function galleryCardHtml(item, i) {
  const title = pickOr("gallery:" + item.id + ":title", item.title);
  const label = pickOr("gallery:" + item.id + ":label", item.label || "");
  const description = pickOr("gallery:" + item.id + ":description", item.description || "");
  const value = pickOr("gallery:" + item.id + ":value", item.value || "");
  const value2 = pickOr("gallery:" + item.id + ":value2", item.value2 || "");
  const emphasis = pickOr("gallery:" + item.id + ":emphasis", item.emphasis || []);
  const meta = galleryMetaText(item);
  const fit = item.fit === "contain" ? ' style="--g-fit: contain"' : "";
  const featured = item.featured === true ? " is-featured" : "";
  return (
    '<div class="gallery-card-wrap">' +
      '<button type="button" class="gallery-card' + featured + '" data-gallery-index="' + i + '">' +
        '<span class="gallery-card-media"' + fit + '>' +
          galleryFallbackSvg(title) +
        "</span>" +
        '<span class="gallery-card-caption">' +
          (label ? '<span class="gallery-card-label">' + esc(label) + "</span>" : "") +
          "<strong>" + galleryTitleHighlight(title) + "</strong>" +
          (meta ? '<span class="gallery-card-meta">' + esc(meta) + "</span>" : "") +
          (description ? '<span class="gallery-card-desc">' + galleryEmphasize(description, emphasis) + "</span>" : "") +
          (value ? '<span class="gallery-card-value">' + galleryEmphasize(value, emphasis) + "</span>" : "") +
          (value2 ? '<span class="gallery-card-value gallery-card-value--secondary">' + esc(value2) + "</span>" : "") +
        "</span>" +
      "</button>" +
    "</div>"
  );
}

function renderGalleryCards() {
  const grid = document.getElementById("highlights-gallery");
  const col = document.getElementById("highlights");
  if (!grid) return;
  if (!galleryState.items.length) {
    if (col) col.hidden = true;
    grid.innerHTML = "";
    return;
  }
  if (col) col.hidden = false;
  grid.innerHTML = galleryState.items.map(galleryCardHtml).join("");
  attachGalleryImages();
}

function attachGalleryImages() {
  const cards = document.querySelectorAll("#highlights-gallery .gallery-card");
  galleryState.items.forEach((item, i) => {
    const card = cards[i];
    const media = card?.querySelector(".gallery-card-media");
    if (!media) return;
    const img = document.createElement("img");
    img.alt = "";
    img.width = 1200;
    img.height = 900;
    img.loading = "lazy";
    img.decoding = "async";
    img.fetchPriority = "low";
    img.addEventListener("error", () => card.classList.add("is-missing"), { once: true });
    img.src = item.thumbnail || item.file;
    media.prepend(img);
  });
}

// ---------- Highlights lightbox ----------

function wireGalleryLightbox() {
  const lb = document.getElementById("gallery-lightbox");
  const grid = document.getElementById("highlights-gallery");
  if (!lb || !grid) return;

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-card");
    if (card) {
      galleryState.lastTrigger = card;
      openGalleryLightbox(Number(card.dataset.galleryIndex));
    }
  });

  lb.addEventListener("click", (e) => {
    if (e.target.closest("[data-gallery-lb-close]")) {
      closeGalleryLightbox();
    } else if (e.target.closest("#gallery-lb-prev")) {
      galleryNav(-1);
    } else if (e.target.closest("#gallery-lb-next")) {
      galleryNav(1);
    } else if (e.target.closest("#gallery-lb-zoom")) {
      toggleGalleryZoom();
    } else if (e.target.closest("#gallery-lb-image")) {
      toggleGalleryZoom();
    }
  });

  lb.addEventListener("keydown", (e) => {
    const isRtl = document.documentElement.dir === "rtl";
    if (e.key === "Escape") {
      closeGalleryLightbox();
    } else if (e.key === "ArrowLeft") {
      galleryNav(isRtl ? 1 : -1);
    } else if (e.key === "ArrowRight") {
      galleryNav(isRtl ? -1 : 1);
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      setGalleryZoom(true);
    } else if (e.key === "-") {
      e.preventDefault();
      setGalleryZoom(false);
    } else if (e.key === "Tab") {
      trapGalleryFocus(e);
    }
  });

  const image = document.getElementById("gallery-lb-image");
  if (image) {
    image.addEventListener("error", () => {
      image.closest(".gallery-lightbox-stage")?.classList.add("is-missing");
    });
    image.addEventListener("load", () => {
      image.closest(".gallery-lightbox-stage")?.classList.remove("is-missing");
    });
  }

  // Touch swipe navigation on the stage.
  const stage = document.getElementById("gallery-lb-stage");
  if (stage) {
    let touchX = null;
    stage.addEventListener("touchstart", (e) => {
      touchX = e.touches && e.touches.length ? e.touches[0].clientX : null;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (touchX == null) return;
      const isRtl = document.documentElement.dir === "rtl";
      const dx = (e.changedTouches && e.changedTouches.length ? e.changedTouches[0].clientX : touchX) - touchX;
      if (Math.abs(dx) > 40) galleryNav((dx > 0 ? -1 : 1) * (isRtl ? -1 : 1));
      touchX = null;
    }, { passive: true });
  }
}

function populateGalleryLightbox(item, index, items) {
  const title = document.getElementById("gallery-lb-title");
  const label = document.getElementById("gallery-lb-label");
  const meta = document.getElementById("gallery-lb-meta");
  const note = document.getElementById("gallery-lb-note");
  const value = document.getElementById("gallery-lb-value");
  const image = document.getElementById("gallery-lb-image");
  const count = document.getElementById("gallery-lb-count");

  if (title) title.innerHTML = galleryTitleHighlight(pickOr("gallery:" + item.id + ":title", item.title));
  if (label) label.textContent = pickOr("gallery:" + item.id + ":label", item.label || "");
  if (note) note.textContent = pickOr("gallery:" + item.id + ":description", item.description || item.caption || "");
  if (value) value.textContent = pickOr("gallery:" + item.id + ":value", item.value || "");
  const y = pickOr("gallery:" + item.id + ":year", item.year || "");
  const l = pickOr("gallery:" + item.id + ":location", item.location || "");
  if (meta) meta.textContent = [l, y].filter(Boolean).join(" \u00b7 ");
  if (image) {
    image.alt = item.alt || pickOr("gallery:" + item.id + ":title", item.title);
    image.src = item.file;
  }
  if (count && items) count.textContent = (index + 1) + " / " + items.length;
}

function openGalleryLightbox(index) {
  const lb = document.getElementById("gallery-lightbox");
  const items = galleryState.items;
  if (!lb || !items.length) return;
  if (index < 0) index = items.length - 1;
  if (index >= items.length) index = 0;
  galleryState.current = index;
  galleryState.lightboxOpen = true;

  const item = items[index];
  const stage = document.getElementById("gallery-lb-stage");
  const panel = lb.querySelector(".gallery-lightbox-panel");

  populateGalleryLightbox(item, index, items);
  if (stage) stage.classList.remove("zoomed", "is-missing");
  galleryState.zoomed = false;

  preloadGalleryNeighbors(index);

  lb.hidden = false;
  requestAnimationFrame(() => lb.classList.add("open"));
  if (panel) {
    panel.setAttribute("tabindex", "-1");
    panel.focus({ preventScroll: true });
  }
  updateModalBackground();
}

function closeGalleryLightbox() {
  const lb = document.getElementById("gallery-lightbox");
  if (!lb) return;
  lb.classList.remove("open");
  lb.hidden = true;
  updateModalBackground();
  galleryState.zoomed = false;
  galleryState.lightboxOpen = false;
  const stage = document.getElementById("gallery-lb-stage");
  if (stage) stage.classList.remove("zoomed", "is-missing");
  if (galleryState.lastTrigger && document.contains(galleryState.lastTrigger)) {
    galleryState.lastTrigger.focus({ preventScroll: true });
  }
}

function galleryNav(delta) {
  const items = galleryState.items;
  if (!items.length || galleryState.current < 0) return;
  openGalleryLightbox(galleryState.current + delta);
}

function setGalleryZoom(zoomed) {
  const stage = document.getElementById("gallery-lb-stage");
  if (!stage) return;
  stage.classList.toggle("zoomed", zoomed);
  galleryState.zoomed = zoomed;
}

function toggleGalleryZoom() {
  setGalleryZoom(!galleryState.zoomed);
}

function preloadGalleryNeighbors(index) {
  const items = galleryState.items;
  if (!items.length) return;
  [index - 1, index + 1].forEach((i) => {
    const n = (i + items.length) % items.length;
    const g = items[n];
    if (g && g.file) {
      const img = new Image();
      img.src = g.file;
    }
  });
}

function trapGalleryFocus(e) {
  const lb = document.getElementById("gallery-lightbox");
  if (!lb || lb.hidden) return;
  const controls = Array.from(lb.querySelectorAll("a[href], button, [tabindex]:not([tabindex='-1'])"))
    .filter(control => !control.disabled && control.getClientRects().length);
  if (!controls.length) return;
  const index = controls.indexOf(document.activeElement);
  if (e.shiftKey ? index <= 0 : index < 0 || index === controls.length - 1) {
    e.preventDefault();
    (e.shiftKey ? controls.at(-1) : controls[0]).focus();
  }
}

// Re-localize gallery captions when the language changes.
function localizeGallery() {
  if (!galleryState.items.length) return;
  renderGalleryCards();
  if (galleryState.current >= 0) {
    populateGalleryLightbox(galleryState.items[galleryState.current], galleryState.current, galleryState.items);
  }
}

// ---------- Global image fallbacks (no broken-image icons) ----------
function setupImageFallbacks() {
  function recover(img) {
    if (!(img instanceof HTMLImageElement)) return;
    if (img.matches(".hv2-portrait-img") && !img.dataset.triedFallback) {
      img.dataset.triedFallback = "true";
      img.closest("picture")?.querySelectorAll("source").forEach(source => source.remove());
      img.removeAttribute("srcset");
      img.src = "img/about/ma-photo-672.jpg";
      return;
    }
    if (img.matches(".case-logo-img, .hv2-portrait-img")) {
      img.hidden = true;
      if (img.matches(".case-logo-img")) img.previousElementSibling.hidden = false;
    }
  }

  document.addEventListener("error", event => recover(event.target), true);
  document.querySelectorAll(".hv2-portrait-img, .case-logo-img").forEach(img => {
    if (img.complete && !img.naturalWidth) recover(img);
  });
}

// ---------- Resume download guard ----------
// Resume-download buttons stay hidden until the PDF actually exists on the
// server, so visitors never hit a dead download link.
// ---------- WhatsApp link guard ----------
// WhatsApp CTAs stay hidden until a real number is configured on the wa.me
// link, so visitors never reach a dead placeholder URL.
function setupWhatsAppLinks() {
  const links = document.querySelectorAll('a[href*="wa.me/"]');
  if (!links.length) return;
  const valid = Array.from(links).some((el) => {
    const href = el.getAttribute("href") || "";
    return /^https?:\/\/wa\.me\/\+?\d/.test(href);
  });
  if (valid) {
    links.forEach((el) => {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
      el.style.display = "";
    });
  } else {
    links.forEach((el) => {
      el.style.display = "none";
    });
  }
}

// ---------- Floating back-to-top button ----------
function setupBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let shown = false;
  let pulsed = false;
  btn.hidden = false;

  const toggle = () => {
    const visible = window.scrollY > 480;
    if (visible === shown) return;
    shown = visible;
    if (visible) {
      btn.classList.add("is-visible");
      if (!pulsed) {
        pulsed = true;
        btn.classList.add("is-pulsing");
        setTimeout(() => btn.classList.remove("is-pulsing"), 1500);
      }
    } else {
      btn.classList.remove("is-visible");
    }
  };

  toggle();
  window.addEventListener("scroll", toggle, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  });
}

// ---------- Horizontal carousels (credentials + highlights) ----------
// Thin controller for the two scroll-snap tracks. The tracks themselves scroll
// and snap natively; this wires the prev/next arrows, keeps their disabled
// state in sync with the scroll position, and re-measures after renders,
// image loads, language changes and window resizes.

const carouselControllers = [];

function initCarousels() {
  wireCarousel("cred", "credentials-badge-strip");
  wireCarousel("highlight", "highlights-gallery");
  if (window.I18n) I18n.onChange(updateCarousels);
}

function wireCarousel(kind, trackId) {
  const track = document.getElementById(trackId);
  if (!track) return;
  const prev = document.getElementById(kind + "-carousel-prev");
  const next = document.getElementById(kind + "-carousel-next");
  if (!prev && !next) return;

  const isRtl = () =>
    document.documentElement.dir === "rtl" || document.body.classList.contains("rtl-mode");

  const cards = () => Array.prototype.slice.call(track.children);

  // Card advance distance (card width + gap), derived from the live layout so
  // it always matches the current breakpoint. Measured as an absolute
  // magnitude: in RTL, offsetLeft runs right-to-left, so consecutive cards
  // are laid out in reverse and the raw difference is negative.
  const step = () => {
    const els = cards();
    if (!els.length) return 0;
    if (els.length === 1) return els[0].getBoundingClientRect().width;
    return Math.abs(els[1].offsetLeft - els[0].offsetLeft);
  };

  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);

  // Geometric distance (>= 0) from the reading-start card to the given card,
  // so the target scroll position is computed from the actual layout instead
  // of trusting engine-specific RTL scrollLeft reporting.
  const cardOffset = (el) => Math.abs(el.offsetLeft - cards()[0].offsetLeft);

  // Direction-aware movement: advance to the previous/next card by its
  // geometry and scroll to that absolute position. LTR and RTL are true
  // mirrors — "previous"/"next" always refer to the reading order, and the
  // scrollLeft sign follows the track's real direction.
  const moveByCard = (dir) => {
    const els = cards();
    const s = step();
    if (!s || !els.length) return;
    const max = maxScroll();
    if (max <= 0) return;
    const current = Math.round(Math.abs(track.scrollLeft) / s);
    const target = Math.min(els.length - 1, Math.max(0, current + dir));
    const offset = Math.min(cardOffset(els[target]), max);
    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: isRtl() ? -offset : offset,
      behavior: reduced ? "auto" : "smooth"
    });
  };

  let nearViewport = !("IntersectionObserver" in window);
  const update = () => {
    if (!nearViewport) return;
    const max = maxScroll();
    if (max <= 0) {
      if (prev) prev.disabled = true;
      if (next) next.disabled = true;
      return;
    }
    // Magnitude-based end detection: |scrollLeft| ≈ 0 at the start and ≈ max
    // at the end. Holds for both RTL scrollLeft conventions (negative in
    // modern engines, positive in legacy ones), so no engine assumptions.
    const mag = Math.abs(track.scrollLeft);
    if (prev && prev.disabled !== (mag <= 1)) prev.disabled = mag <= 1;
    if (next && next.disabled !== (mag >= max - 1)) next.disabled = mag >= max - 1;
  };

  if (prev) prev.addEventListener("click", () => moveByCard(-1));
  if (next) next.addEventListener("click", () => moveByCard(1));

  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });

  carouselControllers.push({ update });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      nearViewport = entries[0].isIntersecting;
      if (nearViewport) updateCarousels();
    }, { rootMargin: "240px 0px" });
    observer.observe(track);
  } else {
    updateCarousels();
  }
}

let carouselFramePending = false;
function updateCarousels() {
  if (carouselFramePending) return;
  carouselFramePending = true;
  requestAnimationFrame(() => {
    carouselFramePending = false;
    carouselControllers.forEach((c) => c.update());
  });
}
