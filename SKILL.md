---
name: blogger-theme-developer
description: Build, customize, debug and validate installable Google Blogger XML themes with native widgets, data tags, Page Elements, Theme Designer, SEO and optional Tailwind/Iconify. Activate for Blogger/Blogspot XML theme requests, native widget customization, dynamic homepage sections, post templates, Blogger feed integrations and theme QA.
---

# Blogger Theme Developer — WB Themes

## START HERE: what produces what?

| Desired output | Exact Blogger expression / source | Scope |
| --- | --- | --- |
| Website name | <data:blog.title/> | Global |
| Website URL | data:blog.homepageUrl with expr:href | Global |
| Current document title | <data:blog.pageTitle/> | Global |
| Page category | data:blog.pageType | Global |
| Dynamic post list | <b:loop values='data:posts' var='post'> | Blog widget |
| Post title | <data:post.title/> | Inside Blog post loop |
| Post URL | expr:href='data:post.url' | Inside Blog post loop |
| Post body | <data:post.body/> | Inside Blog post loop |
| Post labels | <b:loop values='data:post.labels' var='label'> | Inside Blog post loop |
| Label name / URL | <data:label.name/>, expr:href='data:label.url' | Inside label loop |
| Number of comments | <data:post.numComments/> | Blog widget, check version |
| Older/newer pages | data:olderPageUrl / data:newerPageUrl | Blog widget |
| Menu links | data:links list, link.title and link.href | PageList / LinkList, per widget |
| Gadget title | <data:title/> | Within current widget |
| Site colors/fonts | b:skin Variable / $variable | Theme Designer |
| Conditional content | <b:if cond='...'> / <b:elseif .../> / <b:else/> | Template |
| Reuse card markup | <b:includable id='postCard' var='post'> | Same widget |
| Call card renderer | <b:include name='postCard' data='post'/> | Same widget |
| Dynamic HTML attributes | expr:href, expr:src, expr:alt | Template |
| HTML snippet gadget | type='HTML' or Blogger UI HTML/JavaScript gadget | Widget |
| Search form | GET form targeting Blogger /search with input name q | Theme HTML |
| Custom labeled feed | /feeds/posts/default/-/LABEL?alt=json | External client; not data:posts |

CRITICAL: scope matters. The post object is not a global collection; data:posts exists in the Blog widget and post fields exist inside the proper loop/includable. A generic HTML widget cannot directly render the Blog widget post list. Distinguish Google-documented features from observed/undocumented v3 expressions.

## Official tag extensions

Read references/10-official-widget-patterns.md for conditional includes, zero-based indexes, numeric ranges, membership tests, ternaries and alias scope before composing custom widgets.

For modern view conditions, switch cases, arithmetic, ternaries, membership versus substring tests, and aliases, see [community tag and operator patterns](references/11-community-tags-and-operators.md). Check the source notes and test version-sensitive expressions on the target theme.

## Mission

Produce original, installable Blogger XML themes, not static HTML dressed as XML. Prioritize Blogger-native editor compatibility, admin-editable widgets, stable UI, mobile-first layout, light fast code, and a repeatable verification report. When the user selects Tailwind, compile it outside Blogger for production. When the user selects Iconify, preserve accessible labels and fallbacks. Neither library is mandatory.

## Required execution workflow

1. Read references/00-data-cheatsheet.md, references/01-xml-tags-expressions.md and references/03-data-scopes.md before authoring widgets.
2. For every requested dynamic block, identify its native widget type, scope, data variable, fallback, and edit path in Blogger Layout.
3. Preserve the native Blog widget unless intentionally replicating its important default includables such as comments/pagination. A header-like card implementation is not equivalent to the entire Blog widget.
4. Start from templates/starter.xml, then add sections with unique IDs and widgets with unique IDs. Follow official XML namespaces and CDATA rules.
5. Keep post cards, galleries, edition metadata and custom enhancements separate from unsupported claims of native Blogger post types. Use labels and optional post-specific HTML conventions.
6. Use native navigation/search/labels whenever possible; for extra category blocks, use official public feed endpoints (subject to availability, CORS and browser limits) or Blogger API v3 with API key. Don't expose secrets in frontend.
7. Package full XML plus source CSS, optional compiled CSS, icons, README, test checklist and demo content when requested. Demo content imports separately.
8. Run scripts/validate_blogger.py on XML, check JS syntax with node --check where available, then mobile browser interactions and install on a real test blog when access exists. Never claim live Blogger verification from local XML parsing.
9. Explicitly report unsupported features and identify feed-based versus truly native functionality.

## Design independence — mandatory

This skill supplies technical Blogger knowledge, not a visual design brief. Follow the user's current design prompt, reference, layout, typography, palette, framework and interaction requirements. Do not impose magazine layouts, colors, fonts, Tailwind, Iconify, dark mode or any other aesthetic. If no design is specified, choose only minimal neutral scaffolding or ask when the design choice is essential. Technical requirements such as valid XML, accessibility, responsive behavior, native widget scope and safe rendering still apply. Tailwind and Iconify guidance is optional and applies only when selected.

## Non-negotiable rules

- XML special characters in attribute text: &amp; (including boolean AND if encoded as symbols), &lt;, &gt;; CDATA for b:skin and embedded JS.
- Do not place arbitrary HTML directly inside b:section: direct child elements must be b:widget.
- Each b:widget has unique alphanumeric ID; b:section IDs are unique alphanumeric, with documented constraints.
- Every fully customized widget declares main b:includable. Reuse only through b:include in the same widget.
- Do not invent universally supported expressions or assume an undocumented property works everywhere.
- Provide defaults/fallbacks when thumbnail, label, description or author field is empty.
- Never publish public API secrets, pretend that a manifest or service worker can be hosted at Blogger root, or promise custom /news-sitemap.xml paths on native Blogger hosting.
- Escaped visible text and schema JSON need appropriate sanitization; never interpolate raw post HTML into JSON-LD.
- Do not merge arbitrary remote HTML into DOM; avoid unsafe innerHTML for API/feed data.
- Respect accessibility: focus, aria-label, accessible menu state, keyboard interaction, contrast and reduced motion.
- Mark untested code as untested and separate syntax lint from real Blogger rendering.

## Included resources

- references/00-data-cheatsheet.md: output-to-expression index and copyable minimal code.
- references/01-xml-tags-expressions.md: XML template language and conditional syntax.
- references/02-widget-catalog.md: default gadgets with source data, UI and edit paths.
- references/03-data-scopes.md: global/Blog/Header/LinkList/PageList/Labels/PopularPosts scopes.
- references/04-recipes.md: reusable recipes for cards, labels, pagers, search, dropdowns and sidebar.
- references/05-seo-speed-security.md: SEO, performance, CSS, tailwind, Iconify, feed and API concerns.
- references/06-qa-debugging.md: checks, errors, repairs and verification stages.
- references/07-sources.md: first-party links and reliability classification.
- references/08-advanced-v3-cookbook.md: b:tag, b:attr, b:class, modern functions and version caveats.
- references/09-widget-blueprints.md: per-gadget implementation workflow and source mappings.
- templates/starter.xml: parseable XML scaffold preserving Blog defaults.
- examples/custom-blog-cards.xml: illustrative widget fragment, not a fully equivalent Blog widget.
- scripts/validate_blogger.py: linter for XML structure and IDs.
- tests/test_validate_blogger.py: regression tests.

## Completion gate

Pass a parsable UTF-8 document, unique IDs, acceptable section structure, a declared skin, a retained Blog widget, optional JS checks, and a documented Blogger editor installation test. Passing the local linter does not establish deployability.

## Native Blogger widget export reference

Before customizing native gadgets, consult [original v2 widget XML and section notes](extras/section-widgets/README.md). The collection contains 20 native widget blocks with settings and includables, 13 section scaffolds and per-widget compatibility notes. Prefer these source patterns over browser-rendered HTML; preserve inherited runtime dependencies, reset sample settings and test legacy integrations separately.
