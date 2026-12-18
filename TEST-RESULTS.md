
Perform a comprehensive production-readiness audit of this Blogger theme using your live browser, developer tools and available online testing services.

Do not rely on visual inspection alone. Actually interact with the website, inspect rendered HTML, network requests, computed CSS, JavaScript console and browser storage.

01. PAGE COVERAGE

Discover and test homepage, single articles, static pages, label archives, date archives, search results, empty search results, pagination, 404 pages, ?m=1 and ?m=0 versions.

Test at least five different articles where available.

02. RESPONSIVE DESIGN

Test viewport widths 320, 360, 384, 390, 412, 480, 768, 1024, 1366, 1440, 1920 and 2560px.

Detect horizontal overflow, overlapping elements, clipped text, broken grids, excessive spacing, incorrect aspect ratios, sticky positioning problems, z-index conflicts and inaccessible controls.

Test portrait and landscape orientations.

03. FUNCTIONAL TESTING

Discover every interactive component and test its actual behavior.

Test navigation, dropdowns, mobile menus, search, sliders, tabs, accordions, dark mode, bookmarks, sharing, copy buttons, TTS, font controls, comments, pagination, AJAX widgets, related posts, lazy loading and back-to-top buttons wherever implemented.

Test repeated clicks, rapid interactions, refresh, browser back/forward navigation and persistence.

04. BLOGGER SPECIFIC

Check Blogger feed requests, label encoding, thumbnail URLs, missing images, empty widgets, duplicate posts, conditional rendering, author links, comments, pagination parameters and mobile URL handling.

If XML source and authorized test-blog access are available, validate template installation, widget IDs, sections, includables, Layout editor compatibility and customizer settings.

05. PERFORMANCE

Run available tests using:

https://pagespeed.web.dev/
https://gtmetrix.com/
https://www.webpagetest.org/

Audit critical rendering path, LCP image, CLS, INP where field data exists, unused CSS, unnecessary JavaScript, render-blocking assets, duplicate resources, font loading, image dimensions, caching and third-party scripts.

Check whether above-the-fold images are unnecessarily lazy-loaded.

06. TECHNICAL SEO

Run:

https://search.google.com/test/rich-results
https://validator.schema.org/
https://validator.w3.org/nu/
https://jigsaw.w3.org/css-validator/
https://metatags.io/

Check titles, descriptions, canonical URLs, robots directives, headings, structured data, breadcrumbs, social metadata, author URLs, image alt attributes, internal links, sitemap.xml and robots.txt.

Compare original HTML source with rendered DOM.

07. ACCESSIBILITY

Run WAVE and Lighthouse where available.

Test keyboard navigation, visible focus, contrast, ARIA attributes, form labels, accessible button names, semantic HTML, touch targets, reduced motion and 200% browser zoom.

08. EDGE CASE TESTING

Test long headlines, Hindi and English content, missing images, articles without labels, multiple labels, long URLs, tables, embedded videos, code blocks, slow networks, failed feed requests, disabled JavaScript and blocked third-party resources.

Use temporary local DOM or network simulations where necessary and label simulated findings.

09. BROWSER COMPATIBILITY

Test Chromium, Firefox and WebKit where available.

Clearly distinguish real browser testing from viewport emulation.

10. CODE AND NETWORK QUALITY

Inspect console errors, failed requests, duplicate IDs, invalid HTML, broken links, mixed content, unnecessary API calls, event listener duplication and memory growth during repeated interactions.

11. VISUAL QUALITY

Audit typography, alignment, spacing, color consistency, icon sizes, card layouts, image quality, dark mode readability, navigation hierarchy and overall premium appearance.

Capture screenshots of major pages and reproducible visual defects.

12. REPORTING

Create a detailed QA report containing:

- Executive summary
- Pages and devices tested
- Online tool results
- Screenshots and evidence
- Passed and failed checklist
- Critical, High, Medium and Low priority issues
- Exact affected URLs
- CSS selectors and affected elements
- Steps to reproduce
- Expected versus actual behavior
- Root cause where verified
- Recommended code fixes
- Blogger platform limitations
- Untested or blocked checks
- Final production readiness verdict

Never fabricate scores, screenshots or test results.
Do not mark untested features as passed.
Separate theme bugs from Blogger-generated issues.
Do not modify the live website, submit comments, click advertisements or change publisher settings.

If source code is provided, suggest precise Blogger-compatible XML, CSS and JavaScript corrections.

Don't Deliver QA-Report.md and a prioritized bug list. Just fix them
