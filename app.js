/*
=============================================================================
  MAA CYBERSECURITY & GRC ADVISORY - INTERACTIVE LOGIC
  Supports: Themes (Dark/Light/System), Executive Portfolio SPA
=============================================================================
*/

// Global Theme & UI State
let currentTheme = 'dark'; // 'dark' | 'light' | 'system'
let activeCaseId = null;

// ---------------------------------------------------------------------------
// CONTACT EMAIL (mailto)
// The contact form opens the visitor's mail client pre-addressed to this
// inbox, so no third-party email service or backend is required.
// ---------------------------------------------------------------------------
const CONTACT_EMAIL = "m.ashraf_1990@hotmail.com";

// Feature flags. Featured Engagements, the Career Timeline, the Technology &
// Security Stack, and the "Why Work With Me" section are hidden by default.
// Enable any of them for previews with ?projects=true / ?career=true /
// ?tech=true / ?differentiator=true or flip the defaults below to make a
// section permanent again. All markup, JS, and i18n stay intact and ship.
window.SITE_FLAGS = (function () {
  const params = new URLSearchParams(window.location.search);
  const showProjects = params.get("projects") === "true";
  const showCareer = params.get("career") === "true";
  const showTechStack = params.get("tech") === "true";
  const showDifferentiator = params.get("differentiator") === "true";
  if (!showProjects) {
    document.documentElement.classList.add("projects-disabled");
  }
  if (!showCareer) {
    document.documentElement.classList.add("career-disabled");
  }
  if (!showTechStack) {
    document.documentElement.classList.add("tech-disabled");
  }
  if (!showDifferentiator) {
    document.documentElement.classList.add("differentiator-disabled");
  }
  return { showProjects, showCareer, showTechStack, showDifferentiator };
})();

document.addEventListener("DOMContentLoaded", () => {
  if (window.I18n) {
    I18n.init();
    I18n.onChange(refreshAll);
  }
  setupThemeSystem();
  setupLanguageToggle();
  setupImageFallbacks();
  setupResumeLinks();
  setupWhatsAppLinks();
  setupAuthoritySections();
  setupNavigation();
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
  const containers = ["advisory-groups", "featured-cases-grid", "reasons-grid", "tech-stack-grid", "career-timeline-grid"];
  containers.forEach((id) => {
    const el = document.getElementById(id);
    if (!el || !el.querySelectorAll) return;
    el.querySelectorAll(".reveal").forEach((r) => r.classList.add("revealed"));
  });
}

// 1. Theme Selection System (Dark, Light, System)
function setupThemeSystem() {
  const themeBtn = document.getElementById("theme-toggle-btn");
  const themeIconSvg = document.getElementById("theme-icon-svg");
  
  const icons = {
    sun: `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`,
    moon: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`,
    system: `<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>`
  };

  const savedTheme = localStorage.getItem("maa-theme");
  if (savedTheme) {
    currentTheme = savedTheme;
  }
  applyTheme(currentTheme);

  themeBtn.addEventListener("click", () => {
    if (currentTheme === 'dark') {
      currentTheme = 'light';
    } else if (currentTheme === 'light') {
      currentTheme = 'system';
    } else {
      currentTheme = 'dark';
    }
    localStorage.setItem("maa-theme", currentTheme);
    applyTheme(currentTheme);
  });

  function applyTheme(theme) {
    const body = document.body;
    body.classList.remove("light-theme");

    const themeColor = document.getElementById("theme-color");
    if (themeColor) {
      themeColor.setAttribute("content", theme === "light" ? "#F6F8FC" : "#0B1020");
    }

    if (theme === 'light') {
      body.classList.add("light-theme");
      themeIconSvg.innerHTML = icons.sun;
    } else if (theme === 'dark') {
      themeIconSvg.innerHTML = icons.moon;
    } else if (theme === 'system') {
      themeIconSvg.innerHTML = icons.system;
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
        body.classList.add("light-theme");
      }
    }
  }

  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => {
    if (currentTheme === 'system') {
      applyTheme('system');
    }
  });
}

// 2. Single-Page Navigation
function setupNavigation() {
  const navLinks = document.querySelectorAll(".nav-main-site");
  const brandLogo = document.getElementById("header-logo");

  function scrollToSection(targetId, link) {
    const target = document.getElementById(targetId);
    if (!target) return;
    document.querySelectorAll("nav a").forEach(a => a.classList.remove("active-tab"));
    if (link) link.classList.add("active-tab");
    const header = document.querySelector("header");
    const headerH = header ? header.offsetHeight : 72;
    const offset = headerH + 24;
    window.scrollTo({ top: Math.max(target.getBoundingClientRect().top + window.scrollY - offset, 0), behavior: "smooth" });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || href.charAt(0) !== "#") return;
      const targetId = href.substring(1);
      if (document.getElementById(targetId)) {
        e.preventDefault();
        scrollToSection(targetId, link);
      }
    });
  });

  if (brandLogo) {
    brandLogo.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToSection("hero", document.getElementById("nav-home-link"));
    });
  }
}

// 2b. Scrollspy: highlight the header nav link for the section in view.
function setupScrollSpy() {
  const sections = [
    { id: "hero", linkId: "nav-home-link" },
    { id: "services", linkId: "nav-services-link" },
    { id: "credentials", linkId: "nav-credentials-link" },
    { id: "highlights", linkId: "nav-highlights-link" },
    { id: "contact", linkId: "nav-contact-link" }
  ];
  const links = new Map();
  sections.forEach(s => {
    const link = document.getElementById(s.linkId);
    if (link) links.set(s.id, link);
  });
  if (!links.size) return;

  const header = document.querySelector("header");
  let current = "";

  function update() {
    const headerH = header ? header.offsetHeight : 72;
    let activeId = sections[0].id;
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= headerH + 8) {
        activeId = s.id;
      }
    }
    if (activeId === current) return;
    current = activeId;

    document.querySelectorAll("nav a.active-tab").forEach(link => link.classList.remove("active-tab"));
    const active = links.get(activeId);
    if (active) active.classList.add("active-tab");
  }

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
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
    setMenu(!nav.classList.contains("menu-open"));
  });

  toggle.setAttribute("aria-label", menuLabel(false));

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("menu-open")) setMenu(false);
  });

  document.addEventListener("click", (e) => {
    if (nav.classList.contains("menu-open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && nav.classList.contains("menu-open")) setMenu(false);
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
  const status = pickOr(`caseStudies:${id}:status`, c.status || (window.I18n ? I18n.get("ui.caseModal.statusDelivered") : undefined) || "Delivered");
  const metrics = (c.metrics || []).slice(0, 3);
  const tags = (c.tags || []).slice(0, 4);
  const logo = c.logo && c.logo.src
    ? `<img class="case-logo-img" src="${esc(c.logo.src)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'"/>`
    : `<span class="case-logo-mono">${esc(caseMono(c))}</span>`;
  return `
  <article class="case-card" data-case-id="${esc(c.id)}" data-frameworks="${esc(fwSlugs)}" data-industries="${esc(indSlug)}">
    <div class="case-card-top">
      <span class="case-logo" aria-hidden="true">${logo}</span>
      <span class="case-status">${esc(status)}</span>
    </div>
    <div class="case-meta-line">
      <span>${esc(industry)}</span>
      <span class="case-meta-dot" aria-hidden="true"></span>
      <span>${esc(country)}</span>
      <span class="case-meta-dot" aria-hidden="true"></span>
      <span>${esc(year)}</span>
    </div>
    <div class="case-card-body">
      <h3>${esc(title)}</h3>
      <p>${esc(pickOr(`caseStudies:${id}:summary`, c.summary))}</p>
    </div>
    <div class="case-chip-row">
      ${(c.frameworks || []).map(fw => `<span class="case-chip">${esc(fw)}</span>`).join("")}
    </div>
    <div class="case-card-stats">
      ${metrics.map((m, mi) => `
        <div class="case-card-stat">
          <span class="case-stat-value">${esc(pickOr(`caseStudies:${id}:metrics.${mi}.value`, m.value))}</span>
          <span class="case-stat-label">${esc(pickOr(`caseStudies:${id}:metrics.${mi}.label`, m.label))}</span>
        </div>`).join("")}
    </div>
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
    <span class="case-meta">${esc(pickOr(`caseStudies:${id}:industry`, c.industry))} · ${esc(pickOr(`caseStudies:${id}:country`, c.country || c.region))} · ${esc(pickOr(`caseStudies:${id}:year`, c.year))}</span>
    <h2 id="case-modal-title">${f("title", c.title, `caseStudies:${i}:title`)}</h2>
    <p class="case-modal-summary">${f("summary", c.summary, `caseStudies:${i}:summary`)}</p>
    ${(c.tags || []).length ? `<div class="case-tag-row case-modal-tags">${(c.tags || []).map((tag) => `<span class="case-tag">${esc(pickOr(`caseStudies:${id}:tags.${tag}`, tag))}</span>`).join("")}</div>` : ""}
    <div class="case-modal-facts">
      <div class="case-fact"><span>${esc(t("ui.caseModal.client", "Client"))}</span><strong>${f("client", c.client, `caseStudies:${i}:client`)}</strong></div>
      <div class="case-fact"><span>${esc(t("ui.caseModal.industry", "Industry"))}</span><strong>${f("industry", c.industry, `caseStudies:${i}:industry`)}</strong></div>
      <div class="case-fact"><span>${esc(t("ui.caseModal.country", "Country"))}</span><strong>${f("country", c.country || c.region, `caseStudies:${i}:country`, `caseStudies:${id}:country`)}</strong></div>
      <div class="case-fact"><span>${esc(t("ui.caseModal.duration", "Duration"))}</span><strong>${f("duration", c.duration, `caseStudies:${i}:duration`)}</strong></div>
      <div class="case-fact"><span>${esc(t("ui.caseModal.year", "Year"))}</span><strong>${f("year", c.year, `caseStudies:${i}:year`)}</strong></div>
      <div class="case-fact"><span>${esc(t("ui.caseModal.frameworks", "Frameworks"))}</span><strong>${esc((c.frameworks || []).join(", "))}</strong></div>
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
    ${acc(t("ui.caseModal.challenge", "Challenge"), `<p>${f("challenge", c.challenge, `caseStudies:${i}:challenge`)}</p>`, true)}
    ${acc(t("ui.caseModal.solution", "Solution"), `<p>${f("solution", c.solution || "", `caseStudies:${i}:solution`)}</p>`)}
    ${acc(t("ui.caseModal.businessImpact", "Business Impact"), `<p>${f("businessImpact", c.businessImpact || "", `caseStudies:${i}:businessImpact`)}</p>`)}
    ${acc(t("ui.caseModal.assessment", "Assessment"), `<p>${f("assessment", c.assessment, `caseStudies:${i}:assessment`)}</p>`)}
    ${acc(t("ui.caseModal.approach", "Approach"), ol(c.approach, "approach"))}
    ${acc(t("ui.caseModal.implementation", "Implementation"), ol(c.implementation, "implementation"))}
    ${acc(t("ui.caseModal.outcomes", "Business Outcomes"), ul(c.outcomes, "outcomes"))}
    ${acc(t("ui.caseModal.technologies", "Technologies"), chips(c.technologies, "technologies"))}
    ${acc(t("ui.caseModal.timeline", "Timeline"), tl(c.timeline))}
    ${acc(t("ui.caseModal.lessons", "Lessons Learned"), ul(c.lessons, "lessons"))}
  </div>

  <div class="case-modal-attachments">
    <div class="case-placeholder">
      <span class="placeholder-icon" aria-hidden="true">▦</span>
      <strong>${esc(t("ui.caseModal.archTitle", "Architecture Diagram"))}</strong>
      <p>${esc(t("ui.caseModal.archDesc", "Upload the engagement architecture diagram here (CMS asset)."))}</p>
    </div>
    <div class="case-placeholder">
      <span class="placeholder-icon" aria-hidden="true">◉</span>
      <strong>${esc(t("ui.caseModal.evidenceTitle", "Evidence"))}</strong>
      <p>${esc(t("ui.caseModal.evidenceDesc", "Attach sanitized evidence — control test results, audit excerpts, and sign-offs."))}</p>
    </div>
    <div class="case-placeholder">
      <span class="placeholder-icon" aria-hidden="true">↓</span>
      <strong>${esc(t("ui.caseModal.downloadsTitle", "Downloads"))}</strong>
      <p>${esc(t("ui.caseModal.downloadsDesc", "Add a downloadable case-study brief or PDF deck."))}</p>
    </div>
  </div>`;
}

function openCaseModal(id) {
  const idx = authorityData.caseStudies.findIndex(c => c.id === id);
  if (idx < 0) return;
  const c = authorityData.caseStudies[idx];
  const modal = document.getElementById("case-modal");
  const body = document.getElementById("case-modal-body");
  if (!modal || !body) return;
  activeCaseId = id;
  body.innerHTML = renderCaseModalBody(c, idx);
  modal.hidden = false;
  document.body.classList.add("modal-open");
  requestAnimationFrame(() => modal.classList.add("open"));

  const titleEl = document.getElementById("case-modal-title");
  if (titleEl && titleEl.focus) titleEl.focus();
}

function closeCaseModal() {
  const modal = document.getElementById("case-modal");
  if (!modal || modal.hidden) return;
  activeCaseId = null;
  modal.classList.remove("open");
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

// Case Studies gallery: filter chips + search + load-more (CMS-ready, data-driven).
const CASE_PAGE_SIZE = 4;
const caseState = { visible: CASE_PAGE_SIZE, filter: null, query: "" };

function caseSearchText(c) {
  return slugify([
    (c.frameworks || []).join(" "),
    (c.tags || []).join(" "),
    c.industry || "",
    c.country || c.region || "",
    c.title || "",
    c.summary || "",
    c.client || ""
  ].join(" "));
}

function caseMatchesFilter(c, filterId) {
  const f = (authorityData.caseFilters || []).find((x) => x.id === filterId);
  if (!f) return true;
  const hay = caseSearchText(c);
  return f.match.some((tok) => hay.indexOf(slugify(tok)) !== -1);
}

function getFilteredCases() {
  let list = authorityData.caseStudies.slice();
  if (caseState.filter) list = list.filter((c) => caseMatchesFilter(c, caseState.filter));
  if (caseState.query.trim()) {
    const q = slugify(caseState.query.trim());
    list = list.filter((c) => caseSearchText(c).indexOf(q) !== -1);
  }
  return list;
}

function renderCaseFilters() {
  const wrap = document.getElementById("case-filters");
  if (!wrap) return;
  wrap.innerHTML = (authorityData.caseFilters || []).map((f) => {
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
    if (e.key === "Escape") closeCaseModal();
  });
  if (filters) {
    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".case-filter");
      if (!btn) return;
      caseState.filter = caseState.filter === btn.dataset.filter ? null : btn.dataset.filter;
      caseState.visible = CASE_PAGE_SIZE;
      renderCaseFilters();
      renderCaseGrid();
      updateCaseUI();
      updateClearBtn();
    });
  }
  if (search) {
    let debounce;
    search.addEventListener("input", () => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        caseState.query = search.value;
        caseState.visible = CASE_PAGE_SIZE;
        renderCaseGrid();
        updateCaseUI();
        updateClearBtn();
      }, 180);
    });
  }
  if (loadBtn) loadBtn.addEventListener("click", loadMoreCases);
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      caseState.filter = null;
      caseState.query = "";
      caseState.visible = CASE_PAGE_SIZE;
      if (search) search.value = "";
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
  { group: "governance", id: "pci" },
  { group: "governance", id: "iso" },
  { group: "governance", id: "soc2" },
  { group: "governance", id: "nist" },
  { group: "governance", id: "nca" },
  { group: "architecture", id: "cloud" },
  { group: "consulting", id: "vciso" },
  { group: "automation", id: "evidence" }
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
      <span class="advisory-idx" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
      <div class="advisory-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ADVISORY_ICONS[item.icon] || ADVISORY_ICONS.shield}</svg>
      </div>
      <span class="advisory-cat">${esc(cat)}</span>
      <h4>${esc(title)}</h4>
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
    contactForm.reset();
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

    // Opening the visitor's mail client is handled by the browser; the form
    // keeps its content and a confirmation panel explains what happened.
    window.location.href = mailtoUrl;

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove("is-sending");
    }
    contactForm.hidden = true;
    if (successPanel) successPanel.hidden = false;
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
  career: [
    { id: "career-1", year: "2014", period: "2014 – 2016", role: "Communication Infrastructure Management", org: "Ministry of Civil Aviation", desc: "Managed national communication infrastructure links and service continuity for critical aviation systems." },
    { id: "career-2", year: "2017", period: "2017 – 2021", role: "Supervisor, Network & Security Operations", org: "National Bank of Egypt", desc: "Directed network operations and security boundaries for one of Egypt's largest banks, hardening core transaction channels." },
    { id: "career-3", year: "2020", period: "2020 – Present", role: "Certified EC-Council Instructor (CEI)", org: "EC-Council", desc: "Delivers official security certification training, shaping the next generation of security professionals." },
    { id: "career-4", year: "2021", period: "2021 – Present", role: "Cybersecurity & GRC Consultant", org: "Versatile Solutions", desc: "Advisory engagements for enterprises, banks, and giga-projects across the GCC — including Saudi National Bank and the Diriyah Giga-Project." }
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
      id: "cs-snb",
      title: "PCI DSS v4.0.1 Alignment for Hybrid Banking",
      client: "Saudi National Bank",
      industry: "Banking",
      region: "Saudi Arabia",
      year: "2024",
      duration: "18 weeks",
      status: "Delivered",
      frameworks: ["PCI DSS"],
      tags: ["Banking", "Payment Security"],
      summary: "Aligned a hybrid banking network with PCI DSS v4.0.1 baselines, shrinking the cardholder data environment and closing the program audit-ready with zero critical findings.",
      challenge: "A hybrid banking estate spanning branches, online channels, and corporate networks operated a fragmented and poorly isolated cardholder data environment (CDE), driving audit-scope creep and repeated QSA findings.",
      assessment: "Mapped cardholder data flows end to end, reviewed firewall rule sets and access lists, and validated the true CDE boundary across every transaction channel before designing remediation.",
      approach: [
        "Mapped cardholder data flows across channels to define the exact CDE boundary.",
        "Designed network segmentation and firewall rule sets to isolate the CDE.",
        "Implemented least-privilege access and MFA for all CDE administrators.",
        "Built a continuous evidence folder mapped to every applicable PCI DSS requirement.",
        "Ran a mock QSA assessment to prove readiness before the official window."
      ],
      implementation: [
        "Deployed segmentation and firewall policy changes across the core transaction channels.",
        "Hardened CDE access with role-based control and multi-factor authentication.",
        "Enabled centralized logging and SIEM correlation for cardholder data access.",
        "Updated policies and operating procedures to reflect the new boundary."
      ],
      technologies: ["Cisco ASA", "Palo Alto Firewalls", "Splunk SIEM", "Active Directory", "MFA / SSO"],
      outcomes: [
        "Reduced audit scope by containing the cardholder data environment.",
        "Closed pre-audit with zero critical findings for the payment channels.",
        "Left a repeatable evidence model that makes each future cycle faster."
      ],
      metrics: [
        { value: "65%", label: "Gap reduction pre-audit" },
        { value: "Zero", label: "Critical findings" },
        { value: "18 wks", label: "To audit readiness" }
      ],
      country: "Saudi Arabia",
      solution: "Contained the cardholder data environment through network segmentation and least-privilege access, then automated a continuous evidence model mapped to every applicable PCI DSS requirement — proving readiness with a mock QSA assessment.",
      businessImpact: "Audit scope shrank to a defensible boundary, payment channels closed the pre-audit window with zero critical findings, and the evidence model cuts the cost of every future assessment cycle.",
      lessons: [
        "Segmentation outperforms policy: shrinking the boundary shrinks the risk.",
        "Involve network operations early — remediation speed depends on their runway.",
        "Continuous evidence beats a frantic pre-audit collection exercise."
      ],
      timeline: [
        { phase: "Weeks 1–2", desc: "Regulatory boundary mapping and CDE discovery." },
        { phase: "Weeks 3–6", desc: "Gap assessment, firewall audit, and remediation roadmap." },
        { phase: "Weeks 7–14", desc: "Segmentation, access controls, and evidence build." },
        { phase: "Weeks 15–18", desc: "Mock audit, remediation sign-off, and readiness." }
      ]
    },
    {
      id: "cs-diriyah",
      title: "Enterprise Security Architecture Review — Giga-Project",
      client: "Diriyah Giga-Project",
      industry: "Giga-Project",
      region: "Saudi Arabia",
      year: "2024",
      duration: "12 weeks",
      status: "Delivered",
      frameworks: ["NCA ECC"],
      tags: ["Smart City", "IoT / OT", "Critical Infrastructure"],
      summary: "Secured smart-city corporate and IoT network designs against NCA ECC controls, delivering a secure-by-design blueprint for critical infrastructure at national scale.",
      challenge: "A giga-project with corporate, IoT, and OT networks operating under advanced threat exposure had no secure-connection baselines and an unclear mapping of NCA ECC obligations to the physical architecture.",
      assessment: "Analyzed routing architectures, cloud boundaries, and vendor integrations against NCA ECC controls, and threat-modeled the highest-value attack paths across the smart-city estate.",
      approach: [
        "Threat-modeled corporate, IoT, and OT zones to identify the highest-value attack paths.",
        "Mapped every NCA ECC control to the relevant architectural domain.",
        "Designed zoning and secure-connection baselines between corporate, cloud, and IoT networks.",
        "Produced a secure-by-design blueprint for infrastructure teams to build against."
      ],
      implementation: [
        "Established secure-connection baselines for corporate and IoT network segments.",
        "Defined cloud boundary controls and vendor integration security requirements.",
        "Aligned infrastructure designs with 100% of applicable NCA ECC rules.",
        "Delivered architectural guardrails to procurement and engineering."
      ],
      technologies: ["Zero Trust Architecture", "Network Segmentation", "Cloud Boundaries (AWS / Azure)", "IoT / OT Zones", "SIEM / SOAR"],
      outcomes: [
        "A secure-by-design blueprint adopted as the build baseline.",
        "Critical infrastructure protected against advanced threat profiles from day one.",
        "A clear, defensible NCA ECC alignment story for regulators."
      ],
      metrics: [
        { value: "100%", label: "Applicable NCA ECC rules addressed" },
        { value: "4", label: "Architectural domains reviewed" },
        { value: "Secure-by-Design", label: "Blueprint delivered" }
      ],
      country: "Saudi Arabia",
      solution: "Threat-modeled corporate, IoT, and OT zones, then produced a secure-by-design blueprint that maps every applicable NCA ECC control to a concrete architectural deliverable.",
      businessImpact: "Infrastructure is now built against a defensible security baseline from day one, with a regulator-ready NCA ECC alignment story and no costly retrofit after the fact.",
      lessons: [
        "For giga-projects, architecture-first beats control-by-control remediation.",
        "Map controls to design deliverables, not to finished systems.",
        "Plan for scale and vendor diversity before the first connection is built."
      ],
      timeline: [
        { phase: "Weeks 1–3", desc: "Architecture discovery and control applicability mapping." },
        { phase: "Weeks 4–6", desc: "Threat modeling and NCA ECC gap analysis." },
        { phase: "Weeks 7–10", desc: "Secure-by-design blueprint and zoning design." },
        { phase: "Weeks 11–12", desc: "Baseline sign-off and engineering handover." }
      ]
    },
    {
      id: "cs-nvits",
      title: "SOC 2 Type II Readiness for a Cloud Infrastructure Provider",
      client: "NVITS (USA)",
      industry: "Cloud Infrastructure",
      region: "North America",
      year: "2023",
      duration: "16 weeks",
      status: "Delivered",
      frameworks: ["SOC 2"],
      tags: ["Cloud", "Managed Services"],
      summary: "Built the policies, access controls, and evidence machinery a cloud infrastructure provider needed to open enterprise deals and pass a SOC 2 Type II examination.",
      challenge: "A cloud infrastructure provider had no formal security policies or audit evidence and was losing enterprise deals that required a SOC 2 Type II report.",
      assessment: "Ran a gap analysis against the Trust Services Criteria, scored readiness across the five trust areas, and sequenced a remediation plan that prioritized revenue-critical controls.",
      approach: [
        "Scoped the Trust Services Criteria to the services enterprises actually consume.",
        "Established change management and access review workflows.",
        "Automated logging and evidence collection instead of manual capture.",
        "Mapped every control to a durable, auditor-ready evidence folder.",
        "Ran pre-audit reviews to close the examination window clean."
      ],
      implementation: [
        "Developed the information security policy set and operational procedures.",
        "Implemented access controls, review cycles, and least privilege across the platform.",
        "Configured automated logging and monitoring aligned to control evidence.",
        "Compiled and socialized the audit evidence library with the audit firm."
      ],
      technologies: ["AWS", "Microsoft Azure", "Entra ID", "SIEM", "ITSM / CMDB", "GRC Tooling"],
      outcomes: [
        "Opened enterprise sales conversations previously blocked by compliance gaps.",
        "Verified readiness for the Type II observation period.",
        "Left an automated evidence engine that sustains future cycles."
      ],
      metrics: [
        { value: "75%", label: "Gap reduction vs. baseline" },
        { value: "100%", label: "Evidence mapped to controls" },
        { value: "16 wks", label: "Baseline to audit-ready" }
      ],
      country: "United States",
      solution: "Established the policy set, access controls, and automated evidence engine required to pass a SOC 2 Type II examination, sequenced by what enterprise buyers actually consume.",
      businessImpact: "Enterprise sales conversations previously blocked by compliance gaps reopened, and an automated evidence engine sustains future examination cycles at scale.",
      lessons: [
        "Automation is the multiplier — manual evidence does not scale.",
        "Start evidence collection on day one, not the month before the audit.",
        "Scope to what your buyers ask for; do not over-engineer the boundary."
      ],
      timeline: [
        { phase: "Weeks 1–4", desc: "TSC scoping, gap analysis, and readiness scoring." },
        { phase: "Weeks 5–9", desc: "Policies, access controls, and logging configuration." },
        { phase: "Weeks 10–13", desc: "Evidence automation and control mapping." },
        { phase: "Weeks 14–16", desc: "Pre-audit and readiness verification." }
      ]
    },
    {
      id: "cs-parentapp",
      title: "SOC 2 Compliance Lifecycle for a B2B SaaS",
      client: "Parent.app",
      industry: "B2B SaaS",
      region: "North America",
      year: "2023",
      duration: "16 weeks",
      status: "Delivered",
      frameworks: ["SOC 2"],
      tags: ["SaaS", "Cloud Security"],
      summary: "Implemented SOC 2 controls for a fast-growing SaaS without slowing product delivery, unlocking enterprise onboarding and a clean compliance lifecycle.",
      challenge: "A high-velocity B2B SaaS needed SOC 2 controls and evidence to win enterprise deals, but heavy process would have throttled product velocity and innovation.",
      assessment: "Scoped the Trust Services Criteria to the product surface, prioritized controls by customer-facing risk, and designed the compliance program around engineering workflows.",
      approach: [
        "Scoped TSC to the actual product and customer data flows.",
        "Embedded security checks into the existing CI/CD and delivery rhythm.",
        "Drafted policies that read like engineering playbooks, not bureaucracy.",
        "Configured access controls, monitoring, and vendor review workflows.",
        "Prepared audit evidence as a continuous by-product of daily work."
      ],
      implementation: [
        "Implemented RBAC, SSO, and least privilege across the platform.",
        "Configured cloud access controls and security monitoring.",
        "Built vendor and third-party review workflows.",
        "Created incident response runbooks and prepared evidence for the audit."
      ],
      technologies: ["AWS", "GitHub / CI-CD", "SSO / MFA", "RBAC", "Monitoring & Alerting", "GRC Tooling"],
      outcomes: [
        "Reached full compliance readiness without blocking the delivery roadmap.",
        "Enabled secure onboarding of enterprise customers.",
        "Established a compliance lifecycle that runs with product growth."
      ],
      metrics: [
        { value: "100%", label: "Compliance readiness" },
        { value: "4 mo", label: "Program delivery" },
        { value: "Zero", label: "Product-velocity impact" }
      ],
      country: "United States",
      solution: "Embedded security controls into the existing engineering rhythm — RBAC, SSO, monitoring, and vendor review — so compliance becomes a by-product of product delivery.",
      businessImpact: "Full compliance readiness with zero impact on product velocity, enabling enterprise onboarding and a compliance lifecycle that scales with growth.",
      lessons: [
        "Treat compliance as code — embed it where engineering already lives.",
        "Partner with product teams; they are your strongest auditors.",
        "Policies that teams actually read are the ones that get implemented."
      ],
      timeline: [
        { phase: "Weeks 1–4", desc: "TSC scoping and control prioritization." },
        { phase: "Weeks 5–10", desc: "Policy drafting, RBAC, and monitoring rollout." },
        { phase: "Weeks 11–14", desc: "Evidence workflows and vendor reviews." },
        { phase: "Weeks 15–16", desc: "Readiness check and audit preparation." }
      ]
    },
    {
      id: "cs-health",
      title: "HIPAA-Aligned Cloud Security for a Healthcare SaaS",
      client: "Healthcare Platform",
      industry: "HealthTech",
      region: "North America",
      year: "2023",
      duration: "10 weeks",
      status: "Delivered",
      frameworks: ["HIPAA"],
      tags: ["HealthTech", "PHI Protection"],
      summary: "Hardened a cloud healthcare application handling protected health information — closing critical API risks and securing the PHI boundary ahead of external review.",
      challenge: "A cloud-based physiotherapy platform stored patient health records with exposed APIs, inconsistent cloud boundary configurations, and no documented HIPAA-aligned controls.",
      assessment: "Mapped PHI data flows across the platform, reviewed cloud boundary configurations, and penetration-tested the API attack surface to surface where patient data could actually leak.",
      approach: [
        "Mapped protected health information flows across the full data lifecycle.",
        "Reviewed and hardened cloud boundary and encryption configurations.",
        "Closed the highest-risk API attack surface with a gateway and WAF.",
        "Implemented role-based access controls for clinical and admin users.",
        "Completed a security risk analysis and BAA review for readiness."
      ],
      implementation: [
        "Deployed API gateway and web application firewall protections.",
        "Enabled encryption at rest and in transit across the data lifecycle.",
        "Implemented RBAC and access review for PHI-capable roles.",
        "Configured logging and alerting for PHI access events."
      ],
      technologies: ["AWS", "API Gateway", "WAF", "Encryption (AES / TLS)", "RBAC", "SIEM"],
      outcomes: [
        "Closed critical API risks that exposed patient data.",
        "Secured the PHI boundary with verifiable, auditable controls.",
        "Prepared the platform for HIPAA-aligned external review and BAA flow-downs."
      ],
      metrics: [
        { value: "Critical", label: "API risks closed" },
        { value: "PHI", label: "Boundary secured" },
        { value: "10 wks", label: "To remediation" }
      ],
      country: "United States",
      solution: "Hardened the cloud boundary, closed the API attack surface behind a gateway and WAF, and wrapped protected health information flows in encryption and role-based access.",
      businessImpact: "Critical patient-data exposure was closed, the PHI boundary became auditable, and the platform cleared the path to HIPAA-aligned external review and BAA flow-downs.",
      lessons: [
        "The API attack surface is where health data leaks most often.",
        "Encrypt everywhere — the boundary is a posture, not a perimeter.",
        "BAA reviews catch obligations your platform did not plan for."
      ],
      timeline: [
        { phase: "Weeks 1–3", desc: "PHI flow mapping and cloud boundary review." },
        { phase: "Weeks 4–6", desc: "API hardening and encryption rollout." },
        { phase: "Weeks 7–9", desc: "RBAC, monitoring, and policy updates." },
        { phase: "Week 10", desc: "Risk analysis, BAA review, and sign-off." }
      ]
    },
    {
      id: "cs-sama",
      title: "SAMA CSF Implementation for a Regional Insurance Leader",
      client: "Regional Insurance Leader",
      industry: "Insurance",
      region: "Saudi Arabia",
      year: "2023",
      duration: "14 weeks",
      status: "Delivered",
      frameworks: ["SAMA CSF"],
      tags: ["Insurance", "Regulated", "Governance"],
      summary: "Designed and implemented a SAMA CSF-aligned governance program for a regional insurer, establishing risk management and closing central-bank compliance gaps by 70%.",
      challenge: "A regional insurance provider had no cybersecurity governance structure, no risk registers, and no evidence trail for SAMA CSF — leaving central-bank examinations a high-risk event.",
      assessment: "Assessed the control environment against SAMA CSF, baselined maturity across governance domains, and sequenced a program that built the missing management foundations first.",
      approach: [
        "Established the cybersecurity governance charter and reporting lines.",
        "Built risk registers aligned to SAMA CSF risk requirements.",
        "Drafted the policy framework and operational procedures for review.",
        "Implemented incident management and business continuity workflows.",
        "Compiled regulator-facing evidence and ran a pre-examination review."
      ],
      implementation: [
        "Delivered a structured cybersecurity governance program.",
        "Activated board-level risk reporting and management oversight.",
        "Implemented the policy and procedure framework end to end.",
        "Prepared the evidence file for central-bank examination."
      ],
      technologies: ["GRC Tooling", "Risk Registers", "SharePoint", "SIEM", "Policy Management"],
      outcomes: [
        "Reduced SAMA CSF compliance gaps by 70%.",
        "Gave leadership a defensible, exam-ready governance posture.",
        "Left a sustainability model that keeps the program current between exams."
      ],
      metrics: [
        { value: "70%", label: "Compliance gap reduction" },
        { value: "SAMA CSF", label: "Alignment delivered" },
        { value: "Exam-Ready", label: "Governance posture" }
      ],
      country: "Saudi Arabia",
      solution: "Built the missing governance foundation — charter, risk registers, policy framework, and incident management — aligned end to end with SAMA CSF requirements.",
      businessImpact: "SAMA compliance gaps dropped by 70%, leadership gained an exam-ready governance posture, and a sustainable model keeps the program current between examinations.",
      lessons: [
        "Governance is the foundation — controls fail without management structure.",
        "Regulators reward a coherent narrative, not a pile of policies.",
        "Board reporting turns compliance into a leadership program."
      ],
      timeline: [
        { phase: "Weeks 1\u20133", desc: "SAMA CSF assessment and maturity baseline." },
        { phase: "Weeks 4\u20137", desc: "Governance charter, risk registers, and policies." },
        { phase: "Weeks 8\u201312", desc: "Controls, incident management, and reporting rollout." },
        { phase: "Weeks 13\u201314", desc: "Evidence compilation and pre-examination review." }
      ]
    },
    {
      id: "cs-govt",
      title: "ISO 27001 ISMS & NCA ECC Alignment for a Government Agency",
      client: "Government Agency (Confidential)",
      industry: "Government",
      region: "Saudi Arabia",
      country: "Saudi Arabia",
      year: "2022",
      duration: "20 weeks",
      status: "Delivered",
      frameworks: ["ISO 27001", "NCA ECC"],
      tags: ["Government", "Critical Infrastructure", "ISMS"],
      summary: "Unified three disconnected security programs into one certifiable ISO/IEC 27001 ISMS while mapping controls to NCA ECC obligations — one management system, one regulator story.",
      challenge: "A government agency operated disconnected security programs with duplicated controls and no unified management system, leaving both ISO/IEC 27001 certification and NCA ECC reporting fragmented across teams.",
      assessment: "Baselined the three existing programs against ISO/IEC 27001:2013 Annex A and NCA ECC, reconciled overlapping controls, and designed a single ISMS that satisfies both mandates without duplicating effort.",
      approach: [
        "Baselined all three programs against ISO/IEC 27001 and NCA ECC obligations.",
        "Reconciled overlapping controls into a single control matrix.",
        "Designed the ISMS scope and statement of applicability.",
        "Built risk treatment and internal audit cycles into the operating rhythm.",
        "Prepared certification and regulator-facing evidence in one pass."
      ],
      implementation: [
        "Consolidated policies, procedures, and asset registers under one ISMS.",
        "Implemented risk assessment and treatment workflows across agencies.",
        "Deployed internal audit and management review cadences.",
        "Compiled the evidence file for ISO certification and NCA ECC reporting."
      ],
      technologies: ["GRC Tooling", "ServiceNow", "Microsoft 365", "SIEM", "Identity Management"],
      outcomes: [
        "One unified, certifiable ISMS replacing three fragmented programs.",
        "A single control mapping satisfies both ISO 27001 and NCA ECC.",
        "Regulator-facing reporting became a continuous, audit-ready process."
      ],
      metrics: [
        { value: "100%", label: "Control overlap resolved" },
        { value: "1", label: "Unified ISMS" },
        { value: "20 wks", label: "To certification-ready" }
      ],
      solution: "Consolidated three fragmented security programs into a single ISO/IEC 27001-aligned ISMS with one control matrix mapped to both Annex A and NCA ECC, plus embedded risk, audit, and review cycles.",
      businessImpact: "Certification and regulatory reporting now run from one management system, eliminating duplicated controls and giving leadership a single, exam-ready evidence trail.",
      lessons: [
        "One control matrix beats three siloed programs every time.",
        "Reconcile overlap before you design — duplication is pure waste.",
        "Internal audit cadence is what keeps certification alive between cycles."
      ],
      timeline: [
        { phase: "Weeks 1\u20134", desc: "Program baselining and control reconciliation." },
        { phase: "Weeks 5\u201310", desc: "ISMS scope, SoA, and control matrix design." },
        { phase: "Weeks 11\u201316", desc: "Policies, risk treatment, and audit cycles." },
        { phase: "Weeks 17\u201320", desc: "Evidence compilation and certification readiness." }
      ]
    },
    {
      id: "cs-iso",
      title: "ISO/IEC 27001:2022 ISMS Implementation for a Cloud Services Provider",
      client: "Cloud Services Provider",
      industry: "Cloud Infrastructure",
      region: "Middle East",
      country: "United Arab Emirates",
      year: "2022",
      duration: "24 weeks",
      status: "Delivered",
      frameworks: ["ISO 27001"],
      tags: ["Cloud", "ISO 27001", "Managed Services"],
      summary: "Built a certifiable ISO/IEC 27001:2022 ISMS for a cloud services provider, mapping the 2022 control set to a fast-moving delivery model and closing the certification gap.",
      challenge: "A cloud services provider needed ISO/IEC 27001:2022 certification to qualify for government and enterprise contracts, but had no ISMS, no documented control set, and a delivery model that resisted heavyweight process.",
      assessment: "Assessed the provider against the ISO/IEC 27001:2022 control set, prioritized by contract-facing risk, and designed an ISMS scaled to a lean cloud delivery organization.",
      approach: [
        "Mapped the ISO/IEC 27001:2022 controls to cloud delivery workflows.",
        "Scoped the ISMS to certification-critical services.",
        "Drafted lean policies that fit the delivery model.",
        "Configured evidence automation aligned to Annex A controls.",
        "Ran an internal audit to close the certification window clean."
      ],
      implementation: [
        "Implemented the ISMS scope, policies, and statement of applicability.",
        "Deployed access, change, and asset management controls.",
        "Automated logging and evidence collection for certification.",
        "Prepared the evidence library and internal audit report."
      ],
      outcomes: [
        "Delivered a certifiable ISO/IEC 27001:2022 ISMS within the 24-week engagement window.",
        "Closed the certification gap with evidence automation aligned to Annex A controls.",
        "Enabled the provider to qualify for government and enterprise contract tenders."
      ],
      metrics: [
        { value: "24", label: "Weeks to certification readiness" },
        { value: "2022", label: "ISO/IEC 27001:2022" }
      ],
      lessons: [
        "Lean, workflow-aligned ISMS design outperforms heavyweight process for cloud delivery teams.",
        "Evidence automation sustains certification across continuous release cycles."
      ],
      timeline: [
        { phase: "Weeks 1\u20136", desc: "ISO/IEC 27001:2022 scoping and control mapping." },
        { phase: "Weeks 7\u201312", desc: "ISMS policies, SoA, and control implementation." },
        { phase: "Weeks 13\u201318", desc: "Access, change, and asset management controls with evidence automation." },
        { phase: "Weeks 19\u201324", desc: "Evidence library, internal audit, and certification close-out." }
      ]
    }
  ]
};

// Escape user-facing strings before they enter rendered HTML.
function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
  grid.innerHTML = authorityData.techStack.map((cat, ci) => {
    const title = pickOr(`techStack:${cat.id}:title`, cat.category);
    const chips = cat.items.map((t) => {
      const name = pickOr(`techStack:${cat.id}:${t.id}:name`, t.name);
      const note = pickOr(`techStack:${cat.id}:${t.id}:note`, t.note || "");
      return `<span class="tech-chip" ${note ? `data-tip="${esc(note)}"` : ""}>${esc(name)}</span>`;
    }).join("");
    return `
    <section class="card tech-group reveal d${ci % 4}">
      <h3>${esc(title)}</h3>
      <div class="tech-chips">${chips}</div>
    </section>`;
  }).join("");
}

function renderCareer() {
  const grid = document.getElementById("career-timeline-grid");
  if (!grid || !authorityData.career.length) return;
  grid.innerHTML = authorityData.career.map((item, i) => {
    const period = pickOr(`career:${item.id}:period`, item.period);
    const role = pickOr(`career:${item.id}:role`, item.role);
    const org = pickOr(`career:${item.id}:org`, item.org);
    const achievement = pickOr(`career:${item.id}:achievement`, item.desc);
    return `
    <div class="timeline-item reveal">
      <div class="timeline-marker" aria-hidden="true">${esc(item.year)}</div>
      <div class="timeline-card">
        <span class="content-meta">${esc(period)}</span>
        <h3>${esc(role)}</h3>
        <p class="career-org">${esc(org)}</p>
        <p>${esc(achievement)}</p>
      </div>
    </div>`;
  }).join("");
}

// Render every homepage authority section into its container.
function setupAuthoritySections() {
  renderWhy();
  renderTechStack();
  renderCareer();
}

/* =============================================================================
   PROFESSIONAL CREDENTIALS SECTION (Premium)
   Renders a single-row infinite badge marquee from data/certifications.json.
   ============================================================================= */

// Embedded copy of data/certifications.json, used ONLY when fetch() is
// unavailable (file:// protocol or sandboxed contexts). Keeps the badge wall
// rendering even before the site is served over HTTP.
// data/certifications.json remains the canonical source whenever fetch works.
const CRED_BADGES_FALLBACK = [
  { id: "iso27001-la", title: "ISO/IEC 27001 Lead Auditor", issuer: "IRCA / PECB", badge: "img/cert-badges/iso-iec-27001-lead-auditor.1.png", featured: true },
  { id: "iso27001-sli", title: "ISO/IEC 27001 Senior Lead Implementer", issuer: "PECB", badge: "img/cert-badges/iso-iec-27001-senior-lead-implementer.png", featured: true },
  { id: "ceh", title: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", badge: "img/cert-badges/CEH_2E345519D3F7.png", featured: true },
  { id: "comptia-secplus", title: "CompTIA Security+", issuer: "CompTIA", badge: "img/cert-badges/comptia-security-ce-certification.png", featured: true },
  { id: "gcih", title: "GIAC Certified Incident Handler (GCIH)", issuer: "SANS SEC504: Hacker Tools, Techniques, Exploits & Incident Handling", badge: "img/cert-badges/giac-certified-incident-handler-gcih.png", featured: true },
  { id: "gcia", title: "GIAC Certified Intrusion Analyst (GCIA)", issuer: "SANS SEC503: Intrusion Detection In-Depth", badge: "img/cert-badges/giac-certified-intrusion-analyst-gcia.png", featured: true },
  { id: "mandiant-windows", title: "Windows Enterprise Incident Response", issuer: "Mandiant (Google Cloud)", badge: "img/cert-badges/Mandiant-Network-Traffic-Analysis-Badge_WEIR.png", featured: false },
  { id: "mandiant-nta", title: "Network Traffic Analysis", issuer: "Mandiant (Google Cloud)", badge: "img/cert-badges/Mandiant-Network-Traffic-Analysis-Badge_NTA.png", featured: false },
  { id: "ccna", title: "Cisco Certified Network Associate (CCNA)", issuer: "Cisco", badge: "img/cert-badges/ccna.png", featured: false },
  { id: "chfi", title: "Computer Hacking Forensic Investigator (CHFI)", issuer: "EC-Council", badge: "img/cert-badges/CHFI_EC3C17017B4E.png", featured: false },
  { id: "itil-v3", title: "ITIL V3 Foundation", issuer: "AXELOS / ITIL", badge: "img/cert-badges/ITIL-4-Foundation.png", featured: false },
  { id: "fortinet-nse", title: "The Threat Landscape", issuer: "Fortinet NSE Institute", badge: "img/cert-badges/FORTINET The Threat Landscape.png", featured: false },
  { id: "pmp-ca", title: "Project Management Professional (PMP)", issuer: "Canadian Academy", badge: "img/cert-badges/bb_-_logo-removebg-preview.png", featured: false }
];

// Embedded copy of data/gallery.json — same fallback purpose as the badge copy.
const GALLERY_ITEMS_FALLBACK = [
  { id: "conference-bali-2022", file: "img/gallery/conference-bali-2022-web.jpg", alt: "ControlCase Conference 2022 — Bali", title: "ControlCase Conference 2022", label: "Professional Conference", year: "2022", location: "Bali, Indonesia", description: "Focused on emerging best practices and frameworks for data security, data privacy, compliance, and secure implementation.", value: "Expanded my perspective on practical compliance implementation and evolving approaches to enterprise data security and privacy.", category: "professional", ratio: "4 / 3" },
  { id: "mcit-minister", file: "img/gallery/mcit-minister-web.jpg", alt: "Recognition at the Ministry of Communications and Information Technology (MCIT)", title: "Recognition — Ministry of Communications & Information Technology (MCIT)", label: "Professional Recognition", location: "Egypt", description: "Official recognition hosted by the Ministry of Communications and Information Technology (MCIT), Egypt.", value: "Recognition from Egypt's Ministry of Communications and Information Technology, reflecting professional standing in the national technology sector.", category: "professional", ratio: "3 / 4" },
  { id: "icatas-2019", file: "img/gallery/icatas-2019-web.jpg", alt: "4th ICaTAS 2019 — International Conference on Advanced Technology and Applied Sciences", title: "4th International Conference on Advanced Technology and Applied Sciences (ICaTAS)", label: "Academic Conference", year: "2019", description: "Presented research on MANET's Energy Consumption using proposed Ant-Colony Optimization and Integer Linear Programming Algorithms.", value: "Demonstrates the engineering and research foundation behind my cybersecurity and infrastructure advisory work.", category: "academic", ratio: "3 / 2" },
  { id: "nbe-pcidss-certificate", file: "img/gallery/nbe-pcidss-certificate-web.jpg", alt: "PCI DSS Certification — National Bank of Egypt", title: "PCI DSS Certification — National Bank of Egypt", label: "Professional Recognition", location: "Egypt", description: "Payment Card Industry Data Security Standard (PCI DSS) certification achieved during banking cybersecurity tenure at the National Bank of Egypt.", value: "Hands-on experience implementing and sustaining payment card security controls in a regulated banking environment.", category: "professional", ratio: "3 / 2" }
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
  initCredMarqueeToggle();
  const track = document.getElementById("credentials-marquee-track");
  if (!track) {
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
  initCredBadgeTooltip();
  updateHeroMetrics(credState.items);
  if (window.I18n && !credState.revealed) {
    credState.revealed = true;
    I18n.onChange(localizeCredentials);
  }
}

// Keep the hero "10+ / 13 / 6 / 9+" metrics aligned with the actual
// certification data instead of hardcoding counts that can drift. Frameworks
// and engagement counts are not derivable from the certification catalog, so
// they keep the approved figures while the certification count stays dynamic.
function updateHeroMetrics(items) {
  if (!items || !items.length) return;
  const certs = document.getElementById("hero-metric-certs");
  const frameworks = document.getElementById("hero-metric-frameworks");
  const engagements = document.getElementById("hero-metric-engagements");
  if (certs) certs.textContent = items.length;
  if (frameworks) frameworks.textContent = "6";
  if (engagements) engagements.textContent = "9+";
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
// the wall stays intact. Delegated on the track so re-renders keep working.
function watchCredImages() {
  const track = document.getElementById("credentials-marquee-track");
  if (!track) return;
  track.addEventListener("error", (e) => {
    const t = e.target;
    if (t && t.classList && t.classList.contains("cred-badge-img")) {
      const card = t.closest(".cred-badge-card");
      if (card) card.classList.add("is-missing");
    }
  }, true);
}

// ---------- Badge wall: single-row marquee ----------

function credBadgeHtml(cert, hiddenSet) {
  const title = pickOr("certifications:" + cert.id + ":title", cert.title);
  const tabIndex = hiddenSet ? "-1" : "0";
  return (
    '<div class="cred-badge-card" data-tip="' + esc(title) + '" tabindex="' + tabIndex + '">' +
      '<img class="cred-badge-img" src="' + esc(cert.badge) + '" alt="" loading="lazy" decoding="async">' +
      '<span class="cred-badge-title">' + esc(title) + "</span>" +
    "</div>"
  );
}

// Duplicate the set internally so the -50% translate loop never shows a gap.
function renderCredentialCards(items) {
  const track = document.getElementById("credentials-marquee-track");
  if (!track) return;
  const cards = items.map((c) => credBadgeHtml(c, false)).join("");
  const hiddenCards = items.map((c) => credBadgeHtml(c, true)).join("");
  track.innerHTML =
    '<div class="cred-badge-set" id="credentials-marquee-set-a">' + cards + "</div>" +
    '<div class="cred-badge-set" id="credentials-marquee-set-b" aria-hidden="true">' + hiddenCards + "</div>";

  const count = document.getElementById("credentials-marquee-count");
  const certWord = credT("ui.credentials.certWord", "certifications");
  if (count) count.textContent = items.length + " " + certWord;
  syncMarqueePause();
}

// Hover/focus tooltip for the badge wall. The marquee clips overflow, so the
// tooltip is rendered as a fixed-position layer on <body> instead of a CSS
// ::after, and the marquee is paused while it is visible.
function initCredBadgeTooltip() {
  const track = document.getElementById("credentials-marquee-track");
  if (!track || track.getAttribute("data-cred-tip-wired") === "true") return;
  track.setAttribute("data-cred-tip-wired", "true");

  let tip = null;

  function ensureTip() {
    if (tip) return tip;
    tip = document.createElement("div");
    tip.className = "cred-badge-tooltip";
    tip.setAttribute("role", "tooltip");
    document.body.appendChild(tip);
    return tip;
  }

  function show(card) {
    const text = card.getAttribute("data-tip");
    if (!text) return;
    const el = ensureTip();
    el.textContent = text;
    el.hidden = false;
    const rect = card.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    let top = rect.top - elRect.height - 10;
    if (top < 8) top = rect.bottom + 10;
    let left = rect.left + rect.width / 2 - elRect.width / 2;
    left = Math.min(Math.max(8, left), window.innerWidth - elRect.width - 8);
    el.style.top = top + "px";
    el.style.left = left + "px";
    track.classList.add("paused");
  }

  function hide() {
    if (tip) {
      tip.hidden = true;
      tip.textContent = "";
    }
    syncMarqueePause();
  }

  track.addEventListener("mouseover", (e) => {
    const card = e.target.closest(".cred-badge-card");
    if (card) show(card);
  });
  track.addEventListener("mouseleave", hide);
  track.addEventListener("focusin", (e) => {
    const card = e.target.closest(".cred-badge-card");
    if (card) show(card);
  });
  track.addEventListener("focusout", (e) => {
    const next = e.relatedTarget;
    if (next && track.contains(next)) return;
    hide();
  });
}

// Keep the pause state across re-renders (language switch re-renders the wall).
function syncMarqueePause() {
  const toggle = document.getElementById("credentials-marquee-toggle");
  const track = document.getElementById("credentials-marquee-track");
  if (!toggle || !track) return;
  track.classList.toggle("paused", toggle.getAttribute("aria-pressed") === "true");
}

// Accessible pause/play control for the marquee.
function initCredMarqueeToggle() {
  const toggle = document.getElementById("credentials-marquee-toggle");
  if (!toggle || toggle.getAttribute("data-cred-toggle-wired") === "true") return;
  toggle.setAttribute("data-cred-toggle-wired", "true");

  const pauseLabel = credT("ui.credentials.marqueePause", "Pause animation");
  const playLabel = credT("ui.credentials.marqueePlay", "Play animation");

  toggle.addEventListener("click", () => {
    const paused = toggle.getAttribute("aria-pressed") === "true";
    toggle.setAttribute("aria-pressed", String(!paused));
    toggle.setAttribute("aria-label", paused ? playLabel : pauseLabel);
    toggle.setAttribute("title", paused ? playLabel : pauseLabel);
    syncMarqueePause();
  });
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
  wireGalleryAutoRotate();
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

function galleryMetaText(item) {
  const year = pickOr("gallery:" + item.id + ":year", item.year || "");
  const location = pickOr("gallery:" + item.id + ":location", item.location || "");
  return [location, year].filter(Boolean).join(" \u00b7 ");
}

function galleryStageHtml(item, i) {
  const title = pickOr("gallery:" + item.id + ":title", item.title);
  const label = pickOr("gallery:" + item.id + ":label", item.label || "");
  const description = pickOr("gallery:" + item.id + ":description", item.description || "");
  const meta = galleryMetaText(item);
  const total = galleryState.items.length;
  const aria = credT("ui.credentials.highlightsOpen", "Open highlight");
  return (
    '<div class="gallery-stage">' +
      '<button type="button" class="gallery-card gallery-stage-open" data-gallery-index="' + i + '"' +
        ' aria-label="' + esc(aria + ": " + title) + '">' +
        '<span class="gallery-stage-media">' +
          '<img alt="" decoding="async">' +
          galleryFallbackSvg(title) +
        "</span>" +
        '<span class="gallery-stage-caption">' +
          (label ? '<span class="gallery-card-label">' + esc(label) + "</span>" : "") +
          "<strong>" + esc(title) + "</strong>" +
          (meta ? '<span class="gallery-card-meta">' + esc(meta) + "</span>" : "") +
          (description ? '<span class="gallery-card-desc">' + esc(description) + "</span>" : "") +
        "</span>" +
      "</button>" +
      '<div class="gallery-stage-controls">' +
        '<button type="button" class="gallery-stage-nav gallery-stage-prev" data-gallery-prev aria-label="' + esc(credT("ui.credentials.lbPrev", "Previous")) + '">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>' +
        "</button>" +
        '<button type="button" class="gallery-stage-nav gallery-stage-next" data-gallery-next aria-label="' + esc(credT("ui.credentials.lbNext", "Next")) + '">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>' +
        "</button>" +
      "</div>" +
    "</div>"
  );
}

function galleryThumbHtml(item, i) {
  const title = pickOr("gallery:" + item.id + ":title", item.title);
  const label = pickOr("gallery:" + item.id + ":label", item.label || "");
  const meta = galleryMetaText(item);
  const aria = credT("ui.credentials.highlightsOpen", "Open highlight");
  const active = i === galleryState.active;
  return (
    '<button type="button" class="gallery-thumb' + (active ? " is-active" : "") + '" data-gallery-index="' + i + '"' +
      ' aria-label="' + esc(aria + ": " + title) + '"' + (active ? ' aria-current="true"' : "") + '>' +
      '<span class="gallery-thumb-media">' +
        '<img alt="" loading="lazy" decoding="async">' +
        galleryFallbackSvg(title) +
      "</span>" +
      '<span class="gallery-thumb-caption">' +
        (label ? '<span class="gallery-card-label">' + esc(label) + "</span>" : "") +
        "<strong>" + esc(title) + "</strong>" +
        (meta ? '<span class="gallery-card-meta">' + esc(meta) + "</span>" : "") +
      "</span>" +
    "</button>"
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
  const active = galleryState.active >= 0 && galleryState.active < galleryState.items.length ? galleryState.active : 0;
  galleryState.active = active;
  grid.innerHTML =
    galleryStageHtml(galleryState.items[active], active) +
    '<div class="gallery-thumbs">' +
    galleryState.items.map(galleryThumbHtml).join("") +
    "</div>";
  loadStageImage(galleryState.items[active]);
  probeGalleryThumbs();
}

function probeGalleryThumbs() {
  const grid = document.getElementById("highlights-gallery");
  if (!grid) return;
  galleryState.items.forEach((item, i) => {
    const thumb = grid.querySelector('.gallery-thumb[data-gallery-index="' + i + '"]');
    const img = thumb && thumb.querySelector("img");
    if (!thumb || !img) return;
    const probe = new Image();
    probe.onload = () => {
      img.src = item.file;
      thumb.classList.remove("is-missing");
    };
    probe.onerror = () => {
      thumb.classList.add("is-missing");
    };
    probe.src = item.file;
  });
}

function loadStageImage(item) {
  const grid = document.getElementById("highlights-gallery");
  const stage = grid && grid.querySelector(".gallery-stage-open");
  if (!stage) return;
  const img = stage.querySelector(".gallery-stage-media img");
  const fallback = stage.querySelector(".gallery-card-fallback");
  if (!img) return;
  if (fallback) fallback.hidden = false;
  const probe = new Image();
  probe.onload = () => {
    img.src = item.file;
    img.style.animation = "none";
    void img.offsetWidth;
    img.style.animation = "";
    if (fallback) fallback.hidden = true;
    stage.classList.remove("is-missing");
  };
  probe.onerror = () => {
    if (fallback) fallback.hidden = false;
    stage.classList.add("is-missing");
  };
  probe.src = item.file;
}

function setGalleryActive(index, opts) {
  const items = galleryState.items;
  if (!items.length) return;
  const o = opts || {};
  if (index < 0) index = items.length - 1;
  if (index >= items.length) index = 0;
  if (index === galleryState.active && !o.force) {
    if (!o.silent) scheduleGalleryRotate();
    return;
  }
  galleryState.active = index;
  const item = items[index];
  const grid = document.getElementById("highlights-gallery");
  if (!grid) return;
  const open = grid.querySelector(".gallery-stage-open");
  if (open) {
    open.dataset.galleryIndex = String(index);
    const title = pickOr("gallery:" + item.id + ":title", item.title);
    const label = pickOr("gallery:" + item.id + ":label", item.label || "");
    const description = pickOr("gallery:" + item.id + ":description", item.description || "");
    const meta = galleryMetaText(item);
    const cap = open.querySelector(".gallery-stage-caption");
    if (cap) {
      const labelEl = cap.querySelector(".gallery-card-label");
      if (labelEl) labelEl.textContent = label;
      const titleEl = cap.querySelector("strong");
      if (titleEl) titleEl.textContent = title;
      const metaEl = cap.querySelector(".gallery-card-meta");
      if (metaEl) metaEl.textContent = meta;
      const descEl = cap.querySelector(".gallery-card-desc");
      if (descEl) descEl.textContent = description;
    }
    open.setAttribute("aria-label", credT("ui.credentials.highlightsOpen", "Open highlight") + ": " + title);
  }
  loadStageImage(item);
  grid.querySelectorAll(".gallery-thumb").forEach((th) => {
    const idx = Number(th.dataset.galleryIndex);
    const active = idx === index;
    th.classList.toggle("is-active", active);
    if (active) th.setAttribute("aria-current", "true");
    else th.removeAttribute("aria-current");
  });
  if (!o.silent) scheduleGalleryRotate();
}

/* ---- Studio auto-rotation ---- */
const GALLERY_ROTATE_MS = 5000;
let galleryRotateTimer = null;
let galleryRotatePaused = false;

function reducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function scheduleGalleryRotate() {
  if (galleryRotateTimer) {
    clearTimeout(galleryRotateTimer);
    galleryRotateTimer = null;
  }
  if (reducedMotion()) return;
  galleryRotateTimer = setTimeout(() => {
    galleryRotateTimer = null;
    if (!galleryRotatePaused && !document.hidden && !galleryState.lightboxOpen) {
      setGalleryActive(galleryState.active + 1, { silent: true });
    }
    scheduleGalleryRotate();
  }, GALLERY_ROTATE_MS);
}

function wireGalleryAutoRotate() {
  const grid = document.getElementById("highlights-gallery");
  if (!grid) return;
  grid.addEventListener("mouseenter", () => { galleryRotatePaused = true; });
  grid.addEventListener("mouseleave", () => { galleryRotatePaused = false; });
  grid.addEventListener("focusin", () => { galleryRotatePaused = true; });
  grid.addEventListener("focusout", (e) => {
    if (!grid.contains(e.relatedTarget)) galleryRotatePaused = false;
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) scheduleGalleryRotate();
  });
  scheduleGalleryRotate();
}

// ---------- Highlights lightbox ----------

function wireGalleryLightbox() {
  const lb = document.getElementById("gallery-lightbox");
  const grid = document.getElementById("highlights-gallery");
  if (!lb || !grid) return;

  grid.addEventListener("click", (e) => {
    if (e.target.closest("[data-gallery-prev]")) {
      setGalleryActive(galleryState.active - 1);
      return;
    }
    if (e.target.closest("[data-gallery-next]")) {
      setGalleryActive(galleryState.active + 1);
      return;
    }
    const thumb = e.target.closest(".gallery-thumb");
    if (thumb) {
      setGalleryActive(Number(thumb.dataset.galleryIndex));
      return;
    }
    const card = e.target.closest(".gallery-card");
    if (card) {
      galleryState.lastTrigger = card;
      openGalleryLightbox(Number(card.dataset.galleryIndex));
    }
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest(".gallery-card");
    if (card) {
      e.preventDefault();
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
      if (lb) lb.classList.add("is-missing");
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

  if (title) title.textContent = pickOr("gallery:" + item.id + ":title", item.title);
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
  galleryRotatePaused = true;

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
}

function closeGalleryLightbox() {
  const lb = document.getElementById("gallery-lightbox");
  if (!lb) return;
  lb.classList.remove("open");
  lb.hidden = true;
  galleryState.zoomed = false;
  galleryState.lightboxOpen = false;
  galleryRotatePaused = false;
  const stage = document.getElementById("gallery-lb-stage");
  if (stage) stage.classList.remove("zoomed", "is-missing");
  if (galleryState.lastTrigger && document.contains(galleryState.lastTrigger)) {
    galleryState.lastTrigger.focus({ preventScroll: true });
  }
  scheduleGalleryRotate();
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
  const focusables = lb.querySelectorAll("a[href], button, [tabindex]:not([tabindex='-1']), img[tabindex], [role='button']");
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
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
  const FALLBACK =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1273" viewBox="0 0 900 1273">' +
        '<rect width="900" height="1273" fill="#0B1220"/>' +
        '<rect x="40" y="40" width="820" height="1193" rx="30" fill="none" stroke="#22D3EE" stroke-opacity="0.5" stroke-width="3"/>' +
        '<circle cx="450" cy="430" r="74" fill="none" stroke="#22D3EE" stroke-opacity="0.4" stroke-width="3"/>' +
        '<text x="450" y="650" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="120" font-weight="800" fill="#22D3EE">MAA</text>' +
        '<text x="450" y="750" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="34" letter-spacing="6" fill="#94A3B8">CERTIFICATE</text>' +
      "</svg>"
    );
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!img || img.tagName !== "IMG") return;
      if (img.dataset.fallbackDone) return;
      img.dataset.fallbackDone = "1";
      img.onerror = null;
      img.removeAttribute("srcset");
      img.src = FALLBACK;
    },
    true
  );
}

// ---------- Resume download guard ----------
// Resume-download buttons stay hidden until the PDF actually exists on the
// server, so visitors never hit a dead download link.
function setupResumeLinks() {
  const links = document.querySelectorAll('a[href*="resume"][href$=".pdf"]');
  if (!links.length) return;
  const href = links[0].getAttribute("href");
  const apply = (visible) => {
    links.forEach((el) => {
      el.style.display = visible ? "" : "none";
    });
  };
  apply(false);
  fetch(href, { method: "HEAD", cache: "no-store" })
    .then((res) => {
      apply(res.ok);
    })
    .catch(() => {
      apply(false);
    });
}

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