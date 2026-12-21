# GEO Audit Report: Time Business Group (TBG)

## Re-audit: 21 December 2026 (after the SEO release)

**Overall GEO Score: 49/100 (Poor, near Fair), up from 20/100 (Critical)**

I re-fetched every live page as GPTBot, a crawler that doesn't run JavaScript. Every public page now returns its full content, its own title, H1, canonical URL and JSON-LD.

| Category | Before | Now | Change |
|---|---|---|---|
| AI Citability | 25 | 60 | The three target pages have 1,100–1,200 words of crawlable copy, a definition-style intro and FAQs. |
| Brand Authority | 10 | 10 | No off-site profiles or mentions yet. |
| Content E-E-A-T | 35 | 45 | A real About page and consistent phone numbers. Still no named people or dated case studies. |
| Technical GEO | 20 | 80 | Pre-rendered HTML, robots.txt, sitemap and llms.txt are live. Canonicals, real 404s and 308 redirects for www, HTTP and old URLs all work. |
| Schema | 0 | 75 | Organization, WebSite, Service, FAQPage and BreadcrumbList are in place. No Person or VideoObject, and `sameAs` lists only Instagram. |
| Platform Optimization | 15 | 35 | All AI crawlers can read the site, but it isn't indexed yet and has no Google Business Profile. |

**Search visibility:** A `site:timebusinessgroup.org` search returned no indexed pages. A brand search for "Time Business Group" Dubai returned only similarly named companies. This is expected a few days after launch, and I can't check exact Google positions in Dubai without Search Console data.

**New issues found in this re-audit:**

1. **Google verification file now redirects (high).** `/googled922e6c4979fd598.html` returns a 308 redirect to `/googled922e6c4979fd598`. This happens because of `cleanUrls` in `vercel.json`. Google re-checks the file periodically, and the redirect may cause Search Console verification to fail.
   **Fix:** Replace `cleanUrls` with a rewrite from `/:path` to `/:path.html`, so real `.html` files are served as they are.
2. **Security headers are still missing (medium).** Only HSTS is set.
3. **No `og:image` (low).**
4. **`/admin` returns 200 (low).** It is marked noindex, so this is acceptable.

**Next score jumps** come from off-site work (see `OFFSITE-SEO-PLAN.md`): Google Business Profile, LinkedIn, Clutch, YouTube and client credit links. Named leadership on /about and real case studies with numbers also help. Together these should put the score at 60–65 or higher.

---

## Original audit: 18 December 2026

**Audit Date:** 18 December 2026
**URL:** https://timebusinessgroup.org/
**Business Type:** Agency / Services (software, AI pipelines, media production). It also has a local-business side: an office in Dubai.
**Pages Analyzed:** 9 routes. They resolve to 6 unique pages, because `/about`, `/services/content-creation` and `/services/real-estate` redirect.
**Method:** I fetched the live site as a plain HTTP client (how GPTBot, ClaudeBot and PerplexityBot see it). I also rendered it in a browser (how Googlebot sees it), read the `TBF-frontend` source, and searched the web for brand mentions.

---

## Executive Summary

**Overall GEO Score: 20/100 (Critical)**

The site's copy, client list and testimonials are reasonable, but AI systems can't see almost any of it. It is a client-side React app. Every URL returns the same 996-byte empty shell (`<div id="root"></div>`), so crawlers that don't run JavaScript see only a title and one meta description. There is no robots.txt, sitemap, llms.txt, structured data or per-page metadata. The brand also has almost no footprint on other sites, so AI models don't recognise "Time Business Group" as an entity.

### Score Breakdown

| Category | Score | Weight | Weighted Score |
|---|---|---|---|
| AI Citability | 25/100 | 25% | 6.3 |
| Brand Authority | 10/100 | 20% | 2.0 |
| Content E-E-A-T | 35/100 | 20% | 7.0 |
| Technical GEO | 20/100 | 15% | 3.0 |
| Schema & Structured Data | 0/100 | 10% | 0.0 |
| Platform Optimization | 15/100 | 10% | 1.5 |
| **Overall GEO Score** | | | **20/100** |

---

## Critical Issues (Fix Immediately)

1. **AI crawlers see no content.** `curl https://timebusinessgroup.org/` returns an empty `<div id="root"></div>` plus a script tag. GPTBot, ClaudeBot, PerplexityBot and most other AI crawlers don't execute JavaScript, so every page looks blank to them.
   **Fix:** Pre-render every route to static HTML at build time. Options: `vite-react-ssg` or `vite-plugin-prerender`, or migrate to Next.js or Astro. With only about 7 routes, pre-rendering is a small change that fixes the problem.
2. **No structured data anywhere.** There is no `application/ld+json` on any page.
   **Fix:** Add Organization/ProfessionalService schema site-wide, plus Service schema on the service pages (see the Schema deep dive).
3. **robots.txt, sitemap.xml and llms.txt all return the homepage HTML with status 200.** The Vercel rewrite `/(.*) → /index.html` catches them. Crawlers get HTML where they expect a text or XML file.
   **Fix:** Add `public/robots.txt`, `public/sitemap.xml` and `public/llms.txt`. Vercel serves real files before it applies the rewrite, the same way the Google verification file already works.

## High Priority Issues

4. **Every page has the same title and meta description.** All 9 routes return the title "TBG | Time Business Group, Software, AI and Media". To search engines and AI systems, the site looks like one page.
   **Fix:** Give each route its own `<title>`, description and canonical URL, for example with `react-helmet-async`, and pre-render them so they appear in the HTML.
5. **There are no canonical tags, and the www host doesn't redirect.** `https://www.timebusinessgroup.org/` returns 200 with no redirect, so every page exists on two hosts.
   **Fix:** Add a redirect from www to the apex domain in the Vercel domain settings or `vercel.json`, and add `<link rel="canonical">` to every page.
6. **Unknown URLs return 200 (soft 404s).** For example, `/this-page-does-not-exist` returns 200 with the homepage shell. Crawlers can index endless junk URLs.
   **Fix:** Once pages are pre-rendered, serve a real `404.html` with status 404 for unknown routes.
7. **There is no About page.** `/about` redirects to the homepage (`src/pages/About.tsx`). Nowhere on the site has a URL about who the company is, which is the page AI systems rely on most for entity facts.
   **Fix:** Build a real `/about` page with the founding story, founders and leadership (with names and photos), locations, legal entity name and milestones.
8. **The stats show "0+" to anything that doesn't scroll.** The "Years in business", "Clients served", "Team members" and "Projects delivered" counters animate up from 0 when scrolled into view. A non-scrolling renderer, which is what Googlebot and snapshot tools are, records "0+ clients served".
   **Fix:** Render the final number in the HTML and only animate it visually.
9. **There are no named people.** There's no founder, leadership team or author anywhere. Testimonials are the only names on the site.
   **Fix:** Add a team section with names, roles and LinkedIn links, and link those profiles from Organization schema (`founder`, `employee`).

## Medium Priority Issues

10. **The brand has almost no off-site footprint.** Web searches for "Time Business Group" and "timebusinessgroup" found no LinkedIn company page, Clutch or GoodFirms profile, Crunchbase entry, press coverage or Reddit mentions. The results were similarly named but unrelated companies (Time Agency Group, Time Technology, TIME Hotels). The only social link on the site is Instagram @timebusinessgroup.
11. **The site gives two phone numbers.** It displays +971 52 569 0062 as "Call or WhatsApp", but every WhatsApp button goes to +971 55 584 5567. AI models and Google cross-check NAP (name, address, phone) details, so the two need to agree.
12. **`/admin` is a public route.** It appears in the client bundle and returns 200. Add `Disallow: /admin` to robots.txt and a `noindex` tag, and make sure the admin side is protected server-side.
13. **There is little question-and-answer content.** The copy is mostly slogans ("We build your future.", "Software that works while you sleep."). There's no FAQ, pricing guidance or "how long does X take" content, which is what AI answers quote.
14. **No Open Graph or Twitter Card tags.** Links shared on LinkedIn or WhatsApp show no preview image.
15. **Only HSTS is set as a security header.** Content-Security-Policy, X-Content-Type-Options, Referrer-Policy and Permissions-Policy are all missing. Add them through `headers` in `vercel.json`.

## Low Priority Issues

16. **Missing alt text.** 29 of 54 images on the homepage, 17 of 18 on /services and 13 of 14 on /services/media have no alt attribute. The client logos should carry the client name as alt text.
17. **The homepage H1 renders as "Webuildyourfuture."** Animated word spans remove the spaces from the text. Put the full sentence in the H1, or add `aria-label="We build your future."`.
18. **`/services/content-creation` and `/services/real-estate` redirect on the client.** Crawlers that don't run JavaScript never see the redirect. Use server-side 301s in `vercel.json` instead.
19. **Google Fonts load from a third-party server and block rendering.** Self-host the fonts to speed up first paint.

---

## Category Deep Dives

### AI Citability (25/100)

The rendered content is a reasonable base:

- **Homepage (≈690 words):** There's a strong, specific passage on the AI pipeline: "We build production lines that turn real footage into branded reels, write the captions, check every file and publish to every channel… Live today for businesses in Dubai." Its numbers ("7/7 days a week", "4+ channels", "100% of files checked") are quotable.
- **/services/software-development (≈900 words):** This is the most substantive page.

Problems:

- **Crawlers can't see it.** The content isn't in the HTML at all (Critical #1). That caps this score whatever the copy says.
- **The headings are slogans, not answers.** "Content that people stop for." and "Work that stops the scroll." don't tell an AI model what the company does, where, or for whom.
- **There are no self-contained definition blocks**, such as "Time Business Group is a Dubai-based…".

**Rewrite suggestion** for the homepage, a 2–3 sentence block under the H1:

> Time Business Group (TBG) is a Dubai-based software and media company founded in 2010, with teams in the UAE, Pakistan and the USA. We build AI automation pipelines, web platforms and mobile apps, and produce commercials, CGI and social content in-house for 150+ clients including ICNA Relief, Neo TV and Muslim Network TV.

Check every fact in that block before publishing it; I took them from the site's own stats and milestones.

Also add FAQ blocks to each service page. Examples: "How much does a custom AI pipeline cost?", "How long does a commercial take to produce?", "Do you work with businesses outside Dubai?"

### Brand Authority (10/100)

| Platform | Status |
|---|---|
| Wikipedia / Wikidata | Not found |
| LinkedIn company page | Not found in search |
| Clutch / GoodFirms / DesignRush | Not found |
| Google Business Profile | Not verified. The address "Single Business Tower, Sheikh Zayed Road" is on the site. |
| Instagram | @timebusinessgroup (linked from the Contact page) |
| YouTube / Vimeo (showreel) | Not found |
| Reddit / press | Not found |

On the positive side, the site links out to real client sites and to an IMDb Pro page (Artal Productions), which gives some authority by association. Asking those clients to link back, for example from a "production partner: Time Business Group" credit, would give AI models the corroboration they need.

### Content E-E-A-T (35/100)

| Signal | Rating | Notes |
|---|---|---|
| Experience | Moderate | Showreel, client logos, a "Systems we've built and run in production" section, and 6 named testimonials with organisations |
| Expertise | Weak | No named people, credentials or technical write-ups |
| Authoritativeness | Weak | No press, awards or third-party profiles |
| Trustworthiness | Moderate | Physical address and phone are shown. Undermined by the "0+" counters, the conflicting phone numbers and the missing About page. |
| Freshness | Unknown | No dates, blog or case-study timestamps |

### Technical GEO (20/100)

| Check | Result |
|---|---|
| HTTPS / HSTS | ✅ |
| HTTP → HTTPS | ✅ 308 |
| www → apex | ❌ Both return 200 |
| Server-side rendering / pre-render | ❌ Empty shell |
| robots.txt | ❌ Returns index.html |
| sitemap.xml | ❌ Returns index.html |
| llms.txt | ❌ Returns index.html |
| Unique titles and meta per page | ❌ All identical |
| Canonical tags | ❌ None |
| 404 handling | ❌ Soft 404 (200) |
| Security headers | ⚠️ HSTS only |
| Edge caching / speed | ✅ Vercel CDN, ~0.4–0.8 s TTFB |
| Google verification file | ✅ Live at `/googled922e6c4979fd598.html` |

**Starter `public/robots.txt`:**

```
User-agent: *
Allow: /
Disallow: /admin

User-agent: GPTBot
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Google-Extended
Allow: /

Sitemap: https://timebusinessgroup.org/sitemap.xml
```

### Schema & Structured Data (0/100)

The site has no schema at all. Recommended blocks:

- **Site-wide:** `Organization` + `ProfessionalService` with these fields: `name`, `alternateName: "TBG"`, `url`, `logo`, `foundingDate: "2010"`, `address` (Single Business Tower, Sheikh Zayed Road, Dubai), `telephone` (one number), `sameAs` (Instagram, LinkedIn, YouTube), `areaServed`, and `founder` once a person is named.
- **Each service page:** a `Service` block with `provider`, `serviceType` and `areaServed`, plus `FAQPage` once FAQs exist.
- **Every page:** `BreadcrumbList`. The `PageHero` component already renders breadcrumbs, so this is easy to add.
- **Homepage:** `Review` and `AggregateRating` from the 6 testimonials. Only add these if the testimonials are genuine and match what's shown.
- **Showreel:** `VideoObject` for each showreel item.

### Platform Optimization (15/100)

| Platform | Readiness | Main blocker |
|---|---|---|
| Google AI Overviews | Low | No schema, identical titles, no Q&A content (Google does render the JavaScript) |
| ChatGPT search / GPTBot | Very low | No content without JavaScript |
| Perplexity | Very low | No content without JavaScript, no third-party citations |
| Claude | Very low | No content without JavaScript |
| Gemini | Low | No entity in the Knowledge Graph, no Google Business Profile tie-in |
| Bing Copilot | Very low | No content without JavaScript, no sitemap or IndexNow |

---

## Quick Wins (Implement This Week)

1. **Add robots.txt, sitemap.xml and llms.txt to `public/`** (about 30 minutes). This ends the "file returns HTML" problem straight away.
2. **Add Organization + ProfessionalService JSON-LD to `index.html`** (about 30 minutes). It sits in the static shell, so even crawlers that don't run JavaScript get the entity facts.
3. **Write a real company description into `index.html`'s `<noscript>`, or a pre-rendered block** (about 1 hour). Crawlers then see a paragraph instead of an empty div.
4. **Pick one phone number and use it everywhere** (about 15 minutes), in `src/constants/contact.ts` and in the schema.
5. **Redirect www to the apex domain, and turn the content-creation and real-estate redirects into 301s in `vercel.json`** (about 15 minutes).

## 30-Day Action Plan

### Week 1: Make the site readable
- [ ] Add robots.txt, sitemap.xml and llms.txt
- [ ] Add Organization schema to `index.html`
- [ ] Redirect www to apex, and add server-side 301s
- [ ] Use one phone number everywhere
- [ ] Add security headers in `vercel.json`

### Week 2: Pre-rendering and metadata
- [ ] Add build-time pre-rendering for every route
- [ ] Give each page its own title, description, canonical and Open Graph tags
- [ ] Serve a real 404 with status 404
- [ ] Render final values in the stat counters

### Week 3: Entity and E-E-A-T content
- [ ] Build a real `/about` page with founders, team, locations and history
- [ ] Add 5–8 FAQs to each service page, with FAQPage schema
- [ ] Add Service, BreadcrumbList and VideoObject schema
- [ ] Fix missing alt text, starting with client logos

### Week 4: Off-site authority
- [ ] Create or complete the LinkedIn company page, Clutch profile and Google Business Profile
- [ ] Upload the showreel to YouTube with links back to the site
- [ ] Ask 3–5 clients for a credit link (ICNA Relief, Neo TV, Muslim Network TV)
- [ ] Publish 2 case studies with measurable outcomes and dates

---

## Appendix: Pages Analyzed

All routes return the same empty HTML shell to crawlers that don't run JavaScript. The table below is based on the browser-rendered page.

| URL | Rendered H1 | Words | Images missing alt | GEO Issues |
|---|---|---|---|---|
| / | "Webuildyourfuture." | ~690 | 29/54 | 9 |
| /about | (redirects to /) | n/a | n/a | 3 |
| /services | Everything you need to grow, under one roof. | ~280 | 17/18 | 7 |
| /services/software-development | Software that works while you sleep. | ~900 | 1/2 | 6 |
| /services/media | Content that people stop for. | ~490 | 13/14 | 7 |
| /services/content-creation | (client redirect to /services/media) | n/a | n/a | 2 |
| /services/real-estate | (client redirect to /services) | n/a | n/a | 2 |
| /contact | Let's talk about what's next. | ~110 | 1/2 | 7 |
| /careers | Build the future with us. | ~120 | 1/2 | 6 |

**Fetch notes:** There was no sitemap, so I took routes from `src/App.tsx`. `/robots.txt`, `/sitemap.xml` and `/llms.txt` all returned the index.html shell with status 200.
