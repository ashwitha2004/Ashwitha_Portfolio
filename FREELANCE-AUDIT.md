# Freelance Presence — Master Audit (14 Dec 2026)

Scope: what I could verify directly — portfolio code and live site, public GitHub (API), and every demo URL (HTTP check).
Not verified (no access): LinkedIn (blocks automated reads), Fiverr, Upwork, any other platform. Nothing below about those is assumed.

---

## 1. Platform inventory

| Platform | Status | Verified? |
|---|---|---|
| Portfolio — ashwitha-portfolio-blue.vercel.app | Live (200) | Yes |
| GitHub — ashwitha2004 (53 repos, 2 followers) | Live | Yes |
| LinkedIn — /in/kavvam-ashwitha | Exists per portfolio link | **No — need screenshots** |
| Fiverr | Unknown | **No — need link** |
| Upwork | Unknown | **No — need link** |
| Resume PDF | In portfolio `/public` | Present, not re-read |
| Project demos | 6 of 10 URLs live, 4 dead (see below) | Yes |

## 2. Strengths (real ones)
- Genuinely strong project substance: RAG chatbot with cited sources, a 10-layer document-verification platform, payments (Razorpay), real-time (Socket.IO), CI-scheduled automation. This is above the typical junior-freelancer portfolio.
- Full-time role in the exact stack you want to sell — credible.
- Clean portfolio code, content centralised in `portfolioData.js`, Open Graph image and canonical tag already present.
- 4 working live demos on the site (Placement, LMS, ASH y SAZÓN, Zomato) plus the Streamlit RAG app.

## 3. Findings

### CRITICAL — these directly block client conversion
1. **The portfolio is written for recruiters, not clients.** "Services" is actually a "My Process" section; there is no list of what you sell. The CTAs are "View My Work / Contact Me" with a *"Hiring Inquiry"* mailto, and the footer says "Available for opportunities". No "Start a Project", no project types, no engagement model, no "who I build for".
2. **The contact form may not deliver.** EmailJS falls back to opening the visitor's mail app unless three `VITE_EMAILJS_*` variables are set in Vercel. Visitors without a configured mail client (most) silently lose their message. Needs checking in your Vercel env settings.
3. **Four demo links are dead (Vercel 404):** `pinit-vault-app`, `pinit-image-detection`, `ai-powered-stock-intelligence-dashb`, `smarttask-productivity-manager`. They are set as the homepage of those GitHub repos, so a client clicking from GitHub hits an error page.
4. **Your flagship has no proof.** PINIT Vault & DNA: no demo, and its GitHub button points at your profile root, not a repo. The most impressive project is the least verifiable. The Job-Search-Bot project also has no demo.
5. **Deployed site is stale.** Live HTML still says "Six shipped"; the Zomato project and count fixes made today exist only locally.

### HIGH
6. **GitHub reads as a student account.** 53 repos, **0 descriptions** on all but the profile repo, no homepage on most. ~20 are coursework noise (`week1`, `week3`, `devoopsexp1`, `JqueryW4`, `HTMLFILE`…), plus duplicates (`Neftlix_Analysis` ×2, `DB-Book-Record-Management` ×3, six separate PINIT repos). Profile README says "Data Science student", contradicting "AI Full-Stack Developer", and relies on a third-party typing-SVG service.
7. **Projects have no case studies.** No problem → solution → your contribution → architecture → screenshots. Clients can't tell what *you* built vs. what a team built. (Particularly PINIT — be explicit about your share.)
8. **SEO is a single client-rendered page.** One URL, no robots.txt / sitemap.xml (both 404), no JSON-LD, and the `keywords` meta tag is ignored by Google. You can only rank for your own name until there are crawlable pages for services/case studies.
9. **Employer name conflict.** Portfolio says "TCT Projects (The Career Tech)"; you said PINIT Hub. Must be one story across portfolio, LinkedIn, resume and platform profiles. (Open question to you, below.)

### MEDIUM
10. Phone number is public on the page — expect spam; consider contact form + email only.
11. Primary and secondary email are identical; a domain-based email adds trust but is optional.
12. "Soft Skills" and a long certificate list dilute a client pitch; condense or move below the contact CTA.
13. Preloader delays first paint — not measured; run Lighthouse before deciding.
14. No "available for freelance / typical response time" signal, no pricing guidance, no FAQ.

### OPTIONAL
15. Custom domain; Plausible/GA to measure visits; short demo videos (60–90s) per project; a "Process" page for the build → deploy steps already described.

## 4. Positioning opportunity
Most freelance competitors in "AI developer" are generic ("ChatGPT integration, any website"). Your credible niche: **document-heavy and retrieval-based AI apps** (RAG chatbots over a client's PDFs, OCR/document verification, secure sharing) built on FastAPI + React, delivered as a working MVP. Lead with 2–3 service lines, not a skills list:
1. RAG chatbot / AI assistant over your documents
2. MVP / SaaS web app (React + FastAPI/Node + Postgres/Supabase)
3. Document & verification workflows (OCR, secure sharing, dashboards/admin panels)

(Competitor price/volume research on Fiverr/Upwork needs live marketplace access — I'll do it when we reach those platforms.)

## 5. Client-acquisition gaps
- No place for a client to say "here's my idea" (no structured inquiry form: budget, timeline, type).
- No outbound activity visible anywhere; waiting for inbound discovery with no searchable pages is why inquiries are low.
- No proof loop: no testimonials (don't fake any — ask your employer, internship mentors, or classmates you built things for), no short demo videos.

## 6. Quick wins (≤ 1 day total, high return)
1. Set the three EmailJS env vars in Vercel and test the form end to end.
2. Add short descriptions + homepage + topics to your 8 best repos; set 6 pins; **archive** the coursework repos (archiving keeps them, hides the noise).
3. Fix/remove the 4 dead demo links (redeploy or drop the homepage field).
4. Fix PINIT's GitHub link on the portfolio to the right repo.
5. Redeploy the portfolio so the live site matches the code.
6. Rewrite GitHub README intro (drop "student").

## 7. Prioritised roadmap (next steps, one platform at a time)
1. **Portfolio** — add a real Services section (3 offers), "Start a Project" inquiry form + CTA, case-study pages for PINIT, MedAssist, Placement System; robots/sitemap/JSON-LD; remove the "Hiring Inquiry" framing.
2. **GitHub** — cleanup, descriptions, pins, profile README, READMEs with screenshots for the top 4.
3. **LinkedIn** — headline/about/featured/posting plan (need your screenshots).
4. **Fiverr / Upwork** — profile + 3 gigs / specialised profile + proposal templates (need your links; I'll research live competitor listings then).
5. **Outreach system** — prospect list criteria, templates, follow-ups.
6. **30-day daily plan** — built after steps 1–3 so it reflects what's actually done.

## 8. What I need from you
- LinkedIn: screenshots of headline/about/experience/featured (or paste the text).
- Fiverr and Upwork profile URLs (or "not created yet").
- Which is correct: employer = PINIT Hub, or TCT Projects (or are they the same)? And is any part of PINIT work done as a team?
- Whether you want to keep the phone number public.
- Any real client feedback you've received (even from internships) that you're allowed to quote.
