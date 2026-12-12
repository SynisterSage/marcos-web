# SEO Roadmap: Marcos A. DeJesus

Audit date: 2026-12-11

Verdict: Artwork pages are prerendered with one H1 each. Crawl files and structured data are in place; production URL checks remain for launch.

| # | Tier | Issue | Impact | First action | Owner | Status |
|---|---|---|---|---|---|---|
| 1 | LAUNCH | Confirm production domain and crawl output | Search engines need stable canonical URLs and a sitemap | Check canonical, sitemap, robots, and HTTP status on the Vercel production URL | Agent | Build logic complete; live check pending |
| 2 | LAUNCH | Verify unknown routes return HTTP 404 | Soft 404s can add duplicate indexable pages | Request a nonexistent URL after deployment and inspect its status | Agent | Pending deployment |
| 3 | COMPLETE | Generic category metadata and headings | Category context was weak in search results | Updated titles, descriptions, and H1s; empty Ceramics page is noindex | Agent | Shipped |
| 4 | COMPOUNDING | No Search Console or backlink data available | Cannot prioritize queries or measure visibility and link gaps | Verify domain in Search Console; inspect query and indexation data | Site owner | Next |
| 5 | COMPOUNDING | Artwork details are sparse or incomplete | Search and image results have limited verified context | Confirm titles, years, materials, dimensions, and descriptions against artist records | Artist | Needs source facts |

## Fluff

- Favicon and social image metadata were excluded from this audit as requested.
- The on-page skill's generic Q&A and table structure is not appropriate for this visual art portfolio. Do not add filler FAQs or tables to artwork pages.
