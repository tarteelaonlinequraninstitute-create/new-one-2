# SEO, GEO and analytics implementation

## Technical SEO
- Static, server-rendered HTML for every page; clean URLs (`/courses/quran-with-tajweed/`, `/online-quran-classes/kuwait/`, `/blog/<slug>/`).
- Unique title and meta description on all pages; canonical, Open Graph, Twitter card; `noindex` on the 404 page only.
- `sitemap.xml` (49 URLs, lastmod) and `robots.txt` generated on every build; admin and API are disallowed.
- One H1 per page, ordered headings, breadcrumbs (visible + BreadcrumbList), heavy internal linking (courses <-> countries <-> articles <-> pricing).
- Performance: one small CSS file, one small deferred JS file, no frameworks, no web fonts, lazy-loaded images with dimensions, long-term caching of assets, gzip. Reduced-motion supported.
- Accessibility: skip link, labelled form fields, keyboard-operable menu and accordions (native `<details>`), focus styles, aria on breadcrumbs, alt text on images.
- Security headers: CSP, HSTS (over HTTPS), X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy.

## Keyword strategy (natural use)
Home: online Quran classes / qualified teachers. Course pages target their own phrase (Noorani Qaida online, Quran with Tajweed online, online Hifz classes, female Quran teacher online, Quran classes for kids/adults). Country pages: "Online Quran classes in Kuwait / Oman / Saudi Arabia / UAE / UK / USA / Canada / Australia", each with its own time-zone, timing, needs, fees and FAQs (not templated copies). Articles cover the 15 requested topics.

## GEO (AI search)
Answer-first "Quick answer" boxes on course, article and country pages; Q&A sections and a full FAQ page; consistent institute name, services and WhatsApp contact; crawlable HTML; named editorial author and a visible honesty statement (no invented reviews, ratings or student numbers). `robots.txt` explicitly allows OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Googlebot and Bingbot. Training crawlers (GPTBot, Google-Extended, CCBot, ClaudeBot) are allowed by default and can be blocked with one checkbox in Site settings without affecting search visibility. `llms.txt` is included as an optional plain-language site guide (not a ranking factor). **Check your host/CDN** (Cloudflare "Bot Fight Mode", "Block AI bots", WAF rules) is not blocking OAI-SearchBot or Bingbot, since robots.txt cannot override those. No ranking in any AI product can be promised.

## Structured data (JSON-LD, mirrors visible content)
EducationalOrganization + Organization (logo, WhatsApp contact point, areaServed), WebSite, WebPage (AboutPage/ContactPage/CollectionPage variants), BreadcrumbList, Course (9 course pages), Service (country pages), BlogPosting (articles), ItemList (home). `Person` is not output until real teacher profiles exist. `FAQPage` is off by default because Google limits FAQ rich results to a small set of sites; enable in Site settings if you want it for other engines (it matches the visible FAQs). Validate after deploying with Google's Rich Results Test and the Schema.org validator (these need internet access; the build's audit already verifies that all blocks parse and carry the required types).

## Analytics and tracking
Set IDs in Site settings: GA4, GTM (use one of the two), Meta Pixel, Search Console and Bing verification codes. Scripts load only after the visitor accepts the cookie banner. Events pushed to `dataLayer` / gtag: `whatsapp_click`, `cta_click` (header, mobile bar, plans, trial), `generate_lead` (form submit, with course and country). In GA4 mark `generate_lead` as a key event; filter Reports > Acquisition by "Organic Search" for organic traffic.

## First 30 days
1. Set the domain, submit the sitemap to Search Console and Bing.
2. Add teacher profiles, a real hero photo and genuine testimonials.
3. Create and verify a Google Business Profile / social pages and add their URLs (sameAs).
4. Publish one useful article per week; update dates when revised.
5. Review Search Console queries monthly and refine titles and FAQs.

## Extra SEO / AEO / GEO tags (added)

Already in every page, no ID needed:
- hreflang (en + x-default), canonical, meta author, format-detection
- Open Graph + Twitter cards with image width/height/alt
- Blog posts: article:published_time / modified_time / section / author, BlogPosting schema
- WebPage `dateModified`, Organization `knowsAbout`
- Pricing page: Service + OfferCatalog (USD per month) schema
- FAQPage schema (site.json `faq_schema: true`)
- RSS feed `/feed.xml` (linked in head)
- robots.txt allows OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Googlebot, Bingbot; llms.txt; sitemap.xml
- IndexNow: put any 8-64 char key in Admin > Site settings; `<key>.txt` is generated automatically

You still need to provide (cannot be invented):
- Real domain (Admin > Site settings or SITE_URL)
- GA4 ID (G-...) or add GA4 inside GTM
- Google Search Console verification content + Bing Webmaster verification
- Google Ads ID (AW-...) if you run ads
- Social profile URLs (sameAs) once you have real pages
- Submit sitemap in Search Console and Bing Webmaster Tools

## Ranking checklist (what only the owner can do)
1. Google Search Console: add `https://tarteela.online`, verify, submit `https://tarteela.online/sitemap.xml`.
2. Bing Webmaster Tools: add site (import from Search Console), submit sitemap. Bing also feeds ChatGPT search and other AI tools.
3. Google Business Profile (if you have a real contact address/service area) and consistent name/phone everywhere.
4. Keep Facebook and Instagram active and linked (already in schema `sameAs`).
5. Collect REAL parent reviews and add them in Admin; they unlock review content without fabrication.
6. Get real backlinks: Islamic directories, local community pages, guest posts. Avoid paid link schemes.
7. Publish one useful article every week; update old ones.
8. Check Search Console after 2-4 weeks: Performance > queries, then improve titles/descriptions of pages with impressions but few clicks.

## Keyword map (added Dec 2026)
- Home: online Quran academy / classes / learn Quran online, plus "Find the right online Quran class" section linking each audience.
- Kids pages: /courses/quran-classes-for-kids/ (kids, children, Quran teacher for kids online)
- Adults: /courses/quran-classes-for-adults/ (adults, beginners, Quran tutor online)
- Female teacher: /courses/female-quran-teachers/
- Tajweed: /courses/quran-with-tajweed/ + /blog/how-to-learn-tajweed-online/
- Hifz: /courses/hifz-ul-quran-program/ + /blog/how-to-memorize-the-holy-quran/
- Noorani Qaida: /courses/noorani-qaida-classes/ + FAQ "What is Noorani Qaida?"
- Fees: /pricing/ + /blog/how-much-do-online-quran-classes-cost/
- Countries: /online-quran-classes/<country>/ for 11 countries
- Question keywords: /blog/how-to-learn-quran-online-from-home/, how-long-does-it-take-to-learn-quran, best-age-to-start-quran-classes, can-children-learn-quran-online, how-do-online-quran-classes-work, how-to-find-an-online-quran-teacher
- Not added without facts: "free trial" (needs owner's real trial policy).
- Note: the <meta keywords> tag is ignored by Google/Bing, so it is not used.

## Brand-name ranking (Tarteela)
- Home title starts with the brand; Organization `alternateName` lists Tarteela / Tarteela Quran / Tarteela Online Quran / Tarteela Institute; WebSite alternateName; About and FAQ answer "What is Tarteela Online Quran Institute?".
- Keep the same name, phone, email and links on Facebook, Instagram, YouTube, LinkedIn and Google Business Profile. Use "Tarteela Online Quran Institute" as the profile name everywhere.
- Note: "Tarteel" (without the final a) is a different, well-known app. Google may suggest it for the query "tarteela"; build the exact brand through profiles, reviews and backlinks.

## Audit against public SEO/GEO tools (Dec 2026)
Checked against the categories of claude-seo, geo-seo-claude, SEO-GEO-AEO-Skill and Agentic-SEO-Skill: crawlability, sitemap, robots (now explicit rules for GPTBot, ClaudeBot, Google-Extended, Applebot, Amazonbot and others), schema (FAQPage now also on Home and Pricing), llms.txt, hreflang, images, E-E-A-T pages, IndexNow key file, page weight (home HTML ~29 KB).
Not possible on GitHub Pages: custom security headers (HSTS/CSP). Use Cloudflare in front or a Node host if you need them.
IndexNow: after each big update open https://www.bing.com/indexnow?url=https://tarteela.online/&key=f7e51b9a33dba6d5854e45b0add1d7a5 once in a browser.
