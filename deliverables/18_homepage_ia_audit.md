# Homepage Information Architecture — Audit & Restructuring Plan

Read-only IA audit of the executive portfolio homepage, covering the live 10-section structure, content duplication across sections, information-flow analysis, a proposed ordering, per-section scoring, and an executive summary with priorities. **Phase 1 (audit only) — no project files were modified during the audit.**

---

## 1. Current Information Architecture

Source of truth: `index.html` (748 lines). Sections in live order, with `app.js` data references.

| # | Section | Purpose | Primary Audience | Est. Reading | Value | Duplicates? |
|---|---|---|---|---|---|---|
| — | Header / Nav | Wayfinding + "Hire Me" CTA | Everyone | 5s | Yes | Repeats section titles (by design) |
| 1 | Hero (`#hero` incl. `#about`) | Identity, positioning, value prop, CTAs, portrait + badges, client ribbon, Executive Summary + Quick Profile | Recruiters + clients | ~60s | Yes — critical | Yes (badges, numbers, client names, summary recur) |
| 2 | Trust Metrics (`#trust-metrics`) | Instant credibility band: 10+ yrs, 17+ certs, 8-chip framework cloud | Clients | ~10s | Partial | **High** — mirrors hero + credentials stats |
| 3 | Why Work With Me (`#why`) | Differentiators | Clients | ~40s | Yes | Low |
| 4 | Advisory Expertise & Services (`#services`) | Full capability catalog — 4 groups / 21 services | Clients | ~2 min | Yes | Intro re-states hero value prop |
| 5 | Featured Engagements (`#projects`) | Proof: 8 case studies + search/filters | Clients (main proof) | ~90s | Yes — core | Client names recur elsewhere |
| 6 | Professional Credentials (`#credentials`) | 17 certs: stats, badge marquee, featured gallery, lightbox | Recruiters + clients | ~60s | Yes | **High** — stats duplicate Trust Metrics + hero |
| 7 | Professional Milestones (`#milestones`) | Academics + conferences + 2 future items | Recruiters | ~60s | Partial | Education recurs in hero Quick Profile |
| 8 | Technology Stack (`#tech-stack`) | Tooling — 5 groups / 27 items | Clients (vetting) | ~30s | Partial | **Internal duplication** (Cisco/Fortinet/Juniper ×2) |
| 9 | Career Timeline (`#career`) | Employment history — 4 roles | Recruiters | ~30s | Yes | Org names recur |
| 10 | Contact (`#contact`) | Form + CTAs + channels | Clients | ~20s + form | Yes — core | "Schedule a call" CTA recurs (by design) |
| — | Footer | CTA banner + navigation + standards links | Everyone | 10s | Yes | Standards links recur |

**Total ≈ 6–8 min fully read** (heavy for a portfolio; realistic skimming ≈ 2–3 min).

## 2. Content Duplication

| # | Duplicated content | Where it appears | Verdict |
|---|---|---|---|
| D1 | **"10+ years"** (×4) | Hero value prop, Hero summary P1, Trust Metrics stat, Credentials stat | Keep hero narrative + credentials stat; swap Trust Metrics number |
| D2 | **"17+ certifications"** (×5) | Hero summary P2, Trust Metrics, Credentials intro, Credentials stats, Gallery count | Keep hero + credentials stats + functional gallery label; drop from Trust Metrics |
| D3 | **Framework names** (×6 locations) | Hero badges, Trust Metrics chips, Services governance group, Footer standards, Case filters, Case studies | Keep all contextual instances; remove the pure-restatement chip cloud in Trust Metrics |
| D4 | **Client references** SNB / Diriyah / NBE / MCA (×4) | Hero trust ribbon, Why-3, Career-4, Case studies | Keep ribbon + cases; trim text mentions to one location (Career-4) |
| D5 | **Core value proposition** | Hero value prop, Hero summary P1, Services intro, Why-4, Why-5 | Keep hero + Why; shorten Services intro to one sentence |
| D6 | **EC-Council Instructor** (×2) | Hero summary P2, Career-3 | Keep both (different framing) |
| D7 | **Tech-stack internal overlap** | Cisco/Fortinet/Juniper listed twice (Security/Infra vs Networking) | Merge Networking into Infrastructure; drop duplicates |
| D8 | **"Schedule a briefing" CTAs** (×4) | Nav, Hero, Contact, Footer | Keep — repeated CTAs are conversion best practice |

## 3. Information Flow

- **Question mapping is sound:** Hero (who) → Trust (why trust) → Why (problems) → Services (offer) → Projects/Credentials (proof) → Contact. The order maps 1:1 to the visitor journey.
- **Weakness 1 — fragmented proof arc:** after Credentials (6) the narrative jumps Milestones (achievements) → Tech Stack (tools) → Career (history). Tooling interrupts the credibility story.
- **Weakness 2 — double counting:** Trust Metrics (2) and Credentials (6) open with the same two numbers, so the trust moment gives no new information at position 6.
- **Weakness 3 — claims before proof:** Why + Services deliver ~3 min of positioning before the first demonstration at Projects (5).

## 4. Proposed Structure (proposal only — not implemented)

Keep all 10 sections; reorder the proof arc into a contiguous story:

1. Hero — identity + value prop + trust ribbon (unchanged)
2. Trust Metrics — quick-trust band (unique metrics, no duplicated numbers, no chip cloud)
3. Why Work With Me (unchanged)
4. Advisory Expertise & Services (intro trimmed)
5. Featured Engagements — proof first (unchanged position)
6. Professional Credentials (stats retained here)
7. **Career Timeline** ⬆ — employment story directly after credentials
8. **Professional Milestones** — academics/achievements supporting the career story
9. **Technology Stack** — tooling closes the credibility arc
10. Contact (unchanged)

Rationale: 7→8→9 becomes one contiguous "who I am / what I've done / what I use" arc for both personas; Tech Stack (a vetting detail) no longer splits the career narrative; zero sections added, merged, or removed.

## 5. Section Evaluation (1–10)

| Section | Clarity | Business Value | Trust | Conversion | Visual Weight | Redundancy* |
|---|---|---|---|---|---|---|
| Hero | 8 | 10 | 8 | 9 | 10 | 5 |
| Trust Metrics | 9 | 5 | 6 | 3 | 4 | **8** |
| Why Work With Me | 9 | 8 | 7 | 7 | 6 | 3 |
| Advisory Expertise & Services | 7 | 9 | 6 | 7 | 8 | 4 |
| Featured Engagements | 8 | 10 | 9 | 7 | 7 | 3 |
| Professional Credentials | 7 | 7 | 9 | 5 | 7 | **6** |
| Professional Milestones | 8 | 5 | 6 | 3 | 5 | 4 |
| Technology Stack | 8 | 5 | 5 | 3 | 5 | 3 (internal 6) |
| Career Timeline | 9 | 7 | 8 | 5 | 6 | 2 |
| Contact | 9 | 10 | 7 | 9 | 6 | 2 |

\*Redundancy: higher = more duplicated content. Highest leverage: Trust Metrics (8), Credentials (6), Technology Stack (internal 6).

## 6. Executive Summary

- **Strengths:** question-driven order, strong hero→contact conversion bookends, proof-rich middle with interactive depth, clean repeated-CTA pattern.
- **Weaknesses:** "10+ years" and "17 certs" each appear 4–5 times; the framework chip cloud adds no new information; the proof arc is interrupted by tooling; the middle (Why + Services) runs ~3 min of claims before proof.
- **Priorities:** (P1) reorder Career/Milestones/Tech-Stack; (P1) de-duplicate Trust Metrics vs Credentials stats; (P2) trim Services intro and the client name-drop echo; (P2) remove duplicated tech-stack items.
- **Quick wins:** merge Networking into Infrastructure; replace the Trust Metrics duplicated stats with unique metrics; one-sentence Services intro.

---

## Phase 2 — Approved changes (user sign-off)

Approved on execution: (1) save audit as this deliverable; (2) reorder sections to Credentials → Career → Milestones → Tech Stack → Contact; (3) de-duplicate Trust Metrics stats (D1/D2); (4) remove the Trust Metrics framework chip cloud (D3); (5) shorten the Services intro (D5); (6) merge Networking into Infrastructure (D7); (7) trim the client name-drop echo in Why-3 (D4).

---

## 7. Phase 2 — Implementation & verification

All approved changes were implemented and verified headlessly (Chrome CDP port 9228, static server 127.0.0.1:8099).

| Change | Detail | Verified |
|---|---|---|
| Section reorder | Live order now Hero → Trust Metrics → Why → Services → Projects → Credentials → **Career → Milestones → Tech Stack** → Contact. `section-alt` moved onto Tech Stack so the background alternation stays rhythmical | Pass (DOM order + alt flags: career alt, milestones plain, tech-stack alt) |
| D1/D2 — de-duplicated Trust Metrics | Old `10+ Years` / `17+ Certifications` (already in hero + credentials) replaced with unique stats: **21+ Advisory Services**, **60–80% Compliance Gap Reduction**, **8 Featured Engagements** | Pass (3 `.tm-stat`: 21+/60–80%/8, labels render EN + AR) |
| D3 — chip cloud removed | The 8-chip framework cloud (pure restatement of hero badges + services) deleted | Pass (0 `.tm-chip`, no `.tm-cloud`) |
| D5 — Services intro | Trimmed to one sentence: "Every service below is delivered end to end — from boardroom governance to the technical controls that make it auditable." (EN + AR) | Pass (121 chars, single sentence) |
| D7 — Tech stack merge | "Networking" group removed; all three of its items (Cisco, Fortinet, Juniper) already existed in Security/Infrastructure. Now **4 groups / 24 chips, zero duplicates** | Pass (Security, Compliance, Cloud, Infrastructure; 24 chips; no dupes) |
| D4 — name-drop echo | Why-3 no longer repeats "Saudi National Bank / Diriyah"; the names now live once, in Career-4 | Pass (why clean, career keeps names) |

Other regression checks: credential stats still resolve 17 / 13 / 10+ / 5; case grid shows "4 of 8" with Load More → 8 cards; **no horizontal overflow at 320/390/768/1024/1440/1920 (EN) or 390/1440 (AR RTL)**; **0 JS exceptions / console errors**.

Files changed: `index.html` (742 lines), `app.js` (2384 lines, braces 693/693), `translations/en.js` (1068 lines, braces 205/205), `translations/ar.js` (951 lines, braces 205/205). All pass `node --check`; i18n key audit now **167 store keys + 23 ui keys × EN/AR — ALL RESOLVE**. `styles.css` unchanged (6037 lines, braces 897/897).

**Open flags (unchanged):** WhatsApp number placeholder; resume PDF absent (both CTAs stay guarded/hidden until the real assets exist).
