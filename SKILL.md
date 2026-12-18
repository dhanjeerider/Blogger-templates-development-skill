---
name: blogger-theme-developer
description: Build, edit, debug and validate native Google Blogger XML templates, widgets, layout sections, post views and custom HTML/JS features.
---

# Blogger Theme Developer

## 1. Start here — open only the files needed

| Task | Read first |
|---|---|
| Build a new theme | [starter.xml](templates/starter.xml) |
| Native widgets: Blog, Header, Label, PopularPosts, etc. | [widgets/](widgets/README.md) |
| Layout locations and editable gadget slots | [sections/](sections/README.md) |
| Custom widgets: TTS, accessibility, AI summary, copy code, etc. | [custom-widgets/](custom-widgets/README.md) |
| Data tags and scope | [data cheat sheet](references/00-data-cheatsheet.md), [scope rules](references/03-data-scopes.md) |
| Conditions, XML expressions | [XML tags](references/01-xml-tags-expressions.md), [operator examples](references/11-community-tags-and-operators.md) |
| Debug and validate | [QA checklist](references/06-qa-debugging.md) |

## 2. Native widget quick links

- [Blog](widgets/Blog.xml)
- [BlogArchive](widgets/BlogArchive.xml)
- [BlogList](widgets/BlogList.xml)
- [BlogSearch](widgets/BlogSearch.xml)
- [ContactForm](widgets/ContactForm.xml)
- [FeaturedPost](widgets/FeaturedPost.xml)
- [Followers](widgets/Followers.xml)
- [HTML](widgets/HTML.xml)
- [Header](widgets/Header.xml)
- [Image](widgets/Image.xml)
- [Label](widgets/Label.xml)
- [LinkList](widgets/LinkList.xml)
- [PageList](widgets/PageList.xml)
- [PopularPosts](widgets/PopularPosts.xml)
- [Profile](widgets/Profile.xml)
- [Stats](widgets/Stats.xml)
- [Subscribe](widgets/Subscribe.xml)
- [Text](widgets/Text.xml)
- [TextList](widgets/TextList.xml)
- [Translate](widgets/Translate.xml)

These are original Blogger widget v2 export blocks, including settings and local includables. They are fragments, not standalone themes. Some depend on inherited Blogger includables and runtime scripts. Read the widget before modifying it; do not invent data variables. Reset source blog settings, preserve existing IDs when editing, and use unique IDs for new instances.

## 3. Custom widget quick links

- [Accessibility / TTS](custom-widgets/accessibility.html)
- [AI summary buttons](custom-widgets/ai-summary.html)
- [Copy code](custom-widgets/copy-code.html)
- [External link handling](custom-widgets/external-links.html)
- [No-JS notice](custom-widgets/noscript.html)
- [Country block — incomplete reference](custom-widgets/country-block.html)
- [Payment form — incomplete reference](custom-widgets/payment-form.html)

Read [requirements and status](custom-widgets/README.md) before copying. Custom snippets are HTML/JS, not new native widget types. Only include requested features; never enable incomplete integrations by default.

## 4. Section quick links

- [above-main](sections/above-main.xml)
- [below-main](sections/below-main.xml)
- [footer-bottom](sections/footer-bottom.xml)
- [footer-top](sections/footer-top.xml)
- [footer](sections/footer.xml)
- [header](sections/header.xml)
- [main-bottom](sections/main-bottom.xml)
- [main-top](sections/main-top.xml)
- [main](sections/main.xml)
- [navigation](sections/navigation.xml)
- [sidebar-bottom](sections/sidebar-bottom.xml)
- [sidebar](sections/sidebar.xml)
- [topbar](sections/topbar.xml)

For composed navigation, article, sidebar and footer sections see [all section examples](sections/README.md). Do not add both generic and composed versions of the same feature. Some example sections have maxwidgets limits; omit that attribute for unrestricted slots. Keep one Blog widget.

## 5. Decide, then build

1. Read the user brief and latest attached XML. For edits, use that XML as baseline; preserve working widget IDs, settings, and behavior. For new themes start from starter.xml.
2. List the requested pages/features and map each to a native widget, an editable section, or an optional custom snippet. Open only relevant source files.
3. Build semantic HTML wrappers with b:section slots and valid native b:widget declarations. Preserve Blogger defaults when full customization is not required.
4. Customize the smallest necessary includables. Keep native comments, pagination, metadata, labels, share actions, and ads unless explicitly changed. Distinguish built-in inherited includes from local ones.
5. Follow the actual design brief; do not impose colors, libraries, branding, layout, or a news niche. Use neutral styling by default. If Tailwind is requested, compile CSS for production; icons must have accessible labels and fallbacks.
6. Validate XML, structure, unique IDs, scripts, responsive layout, and live behavior when access exists. Return installable XML, requested assets/docs, and factual test results.

## 6. Essential Blogger rules

- Root namespaces: XHTML, b, data, expr. Use defaultwidgetversion=2 and layoutsVersion=3 for the modern starter. Include all-head-content and b:skin.
- A b:section is an editable location; only b:widget elements are direct children. Place arbitrary HTML outside sections or inside widget includables.
- Every section/widget ID must be unique. Prefer alphanumeric IDs in new themes. Preserve imported IDs on edits. Keep showaddelement='yes' and omit maxwidgets when unlimited slots are needed.
- Every fully customized widget needs a main includable. Native shorthand declarations let Blogger supply defaults. Use b:include with correct scope; inherited includables are not guaranteed in every version.
- Escape XML attributes (&amp;, &lt;, &gt;) and put raw JS/CSS in CDATA where appropriate. Never paste browser-generated HTML, iframe tokens, or private API keys into the XML.
- data:posts belongs to Blog scope; data:post is available in the appropriate loop/includable. HTML gadgets cannot access it as a global collection.
- LinkList uses link.target/name; PageList uses link.href/title. Label uses label.url/name/count. Read the source before using widget-specific settings.
- Use dynamic canonical metadata, meaningful alt text, accessible controls, safe DOM text rendering, responsive media, and fallback states. Do not fabricate native post types; use labels or documented post conventions.
- Do not claim a static frontend verifies payments, blocks countries reliably, hosts root service workers, or provides custom server endpoints.
- Do not claim live Blogger installation from XML parsing. Test actual gadget editing, comments, page types, native scripts, external integrations and mobile behavior when possible.

## 7. Small data lookup

| Need | Expression / source |
|---|---|
| Blog name / homepage | data:blog.title / data:blog.homepageUrl |
| Page title | data:view.title.escaped |
| Homepage / single post | data:view.isHomepage / data:view.isPost |
| Post title / URL / body | data:post.title / data:post.url / data:post.body |
| Post labels | data:post.labels in post scope |
| Older / newer links | data:olderPageUrl / data:newerPageUrl in Blog scope |
| Search | GET data:blog.searchUrl, input name q |
| Custom category feed | /feeds/posts/default/-/LABEL?alt=json (public feed; verify availability) |

## 8. Extra technical references

- [Widget catalog](references/02-widget-catalog.md)
- [Recipes](references/04-recipes.md)
- [SEO, speed and security](references/05-seo-speed-security.md)
- [Sources](references/07-sources.md)
- [Advanced v3 cookbook](references/08-advanced-v3-cookbook.md)
- [Widget blueprints](references/09-widget-blueprints.md)
- [Official widget patterns](references/10-official-widget-patterns.md)
- [Custom blog card example](examples/custom-blog-cards.xml) — fragment only
- [20-section full example](examples/widget-sections/Blogger-20-Widget-Sections.xml) — optional, not the default starter

## 9. Done means

Return a complete UTF-8 XML document, native Blog widget, editable locations, working requested features, and clear validation status. Run XML parsing and JS syntax checks using available tools. If Blogger or browser access is unavailable, say exactly what was not tested. Do not fabricate tests or install results.
