<div align="center">

# Blogger Theme Developer Skill

**Build and validate Google Blogger (Blogspot) XML templates with native widgets and editable layouts.**

![Blogger Theme Developer Skill cover showing an XML code panel and a native widget layout](assets/blogger-theme-developer-skill.webp)

![Blogger](https://img.shields.io/badge/Blogger-XML-F57D00?logo=blogger&logoColor=white) ![Python](https://img.shields.io/badge/Validator-Python-3776AB?logo=python&logoColor=white) ![Design](https://img.shields.io/badge/Design-User%20Driven-111827)

[Start with SKILL.md](SKILL.md) · [Data cheat sheet](references/00-data-cheatsheet.md) · [Widget catalog](references/02-widget-catalog.md) · [Testing](TEST-RESULTS.md)

</div>

## Overview

Build Blogger themes with native editable gadgets, scoped dynamic data, reusable includables, conditional expressions and reliable XML structure. This skill is design-independent: follow the user's design prompt, not a fixed palette, layout, typography or framework.

## Quick navigation

- [Dynamic data quick reference](#dynamic-data-quick-reference)
- [Native widgets](#native-widgets)
- [Documentation index](#documentation-index)
- [Getting started](#getting-started)
- [Validation and compatibility](#validation-and-compatibility)
- [Sources](#sources)

## Dynamic data quick reference

| Output | Expression | Scope |
|---|---|---|
| Site title | `data:blog.title` | Global |
| Home URL | `data:blog.homepageUrl` | Global |
| Page title | `data:blog.pageTitle` | Global |
| Posts | `data:posts` | Blog widget |
| Post title, URL, body | `data:post.title`, `data:post.url`, `data:post.body` | Post context |
| Labels | `data:post.labels` | Post context |
| Pagination | `data:olderPageUrl`, `data:newerPageUrl` | Blog widget |
| Gadget title | `data:title` | Widget context |
| HTML gadget content | `data:content` | HTML widget |
| Conditional rendering | `b:if`, `b:switch` | Template |
| Reusable component | `b:includable`, `b:include` | Widget |
| Dynamic attributes | `expr:href`, `expr:src` | Valid data scope |

See the [complete cheat sheet](references/00-data-cheatsheet.md) and [scope guide](references/03-data-scopes.md).

## Native widgets

Header, Blog, PageList, LinkList, Label, PopularPosts, FeaturedPost, BlogArchive, HTML, Image, Profile, BlogSearch, Stats, ContactForm, Feed and AdSense. Exact availability and data fields depend on the target template version.

For each widget identify its data scope, Layout Editor controls, fallback behavior and default markup before overriding it. News tickers, market strips, web stories, galleries, podcasts and e-paper layouts are optional compositions, not native custom post types.

[Widget catalog](references/02-widget-catalog.md) · [Implementation blueprints](references/09-widget-blueprints.md) · [Dynamic recipes](references/04-recipes.md)

## Copyable widget examples

Browse [20 Layout sections and 27 gadgets](examples/widget-sections/README.md), with a [complete starter XML](examples/widget-sections/Blogger-20-Widget-Sections.xml) and separate snippets for building your own layout.

## Documentation index

| Reference | Coverage |
|---|---|
| [00-data-cheatsheet](references/00-data-cheatsheet.md) | Output-to-data mapping |
| [01-xml-tags-expressions](references/01-xml-tags-expressions.md) | XML tags and expressions |
| [02-widget-catalog](references/02-widget-catalog.md) | Native gadget inventory |
| [03-data-scopes](references/03-data-scopes.md) | Global and widget scopes |
| [04-recipes](references/04-recipes.md) | Reusable dynamic recipes |
| [05-seo-speed-security](references/05-seo-speed-security.md) | SEO, performance and security |
| [06-qa-debugging](references/06-qa-debugging.md) | Debugging and QA |
| [07-sources](references/07-sources.md) | Source reliability |
| [08-advanced-v3-cookbook](references/08-advanced-v3-cookbook.md) | Advanced v3 functions |
| [09-widget-blueprints](references/09-widget-blueprints.md) | Per-widget implementation blueprints |
| [10-official-widget-patterns](references/10-official-widget-patterns.md) | Official widget patterns |
| [11-community-tags-and-operators](references/11-community-tags-and-operators.md) | Community tags and operators |

### Development files

| File | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Main agent instructions |
| [Starter XML](templates/starter.xml) | Native gadget scaffold |
| [Custom blog cards](examples/custom-blog-cards.xml) | Educational widget fragment |
| [Validator](scripts/validate_blogger.py) | XML structural checks |
| [Unit tests](tests/test_validate_blogger.py) | Validator regression cases |
| [CI example](examples/ci-workflow.yml) | Optional GitHub Actions workflow |
| [Test report](TEST-RESULTS.md) | Verification scope and limitations |

## Getting started

```bash
git clone https://github.com/dhanjeerider/Blogger-templates-development-skill.git
cd Blogger-templates-development-skill
python3 scripts/validate_blogger.py templates/starter.xml
python3 -m unittest discover -s tests -v
```

For an AI coding agent, provide SKILL.md and its references along with your own design brief. Ask for an installable XML theme, editable native widgets, responsive behavior and a verification report. Tailwind and Iconify are optional.

## Validation and compatibility

Local XML validation is not equivalent to live Blogger installation. Back up the existing theme, upload to a disposable test blog, verify Layout Editor controls, homepage, article, static page, label, archive, search, comments and pagination. Test mobile layouts and missing data. Undocumented v3 fields require live verification.

The CI file is an example, not an activated workflow. See [QA guide](references/06-qa-debugging.md) and [test report](TEST-RESULTS.md).

## Sources

- [Google Blogger widget tags](https://support.google.com/blogger/answer/46995)
- [Google Blogger data tags](https://support.google.com/blogger/answer/47270)
- [Blogger API v3](https://developers.google.com/blogger/docs/3.0/using)
- [WB Themes knowledge base](https://wbthemes.com/blogger-template-knowledge/)
- [Source classifications](references/07-sources.md)
- [Community reference and operator notes](references/11-community-tags-and-operators.md)

---

Maintained in [Blogger-templates-development-skill](https://github.com/dhanjeerider/Blogger-templates-development-skill) · [WB Themes](https://wbthemes.com)
