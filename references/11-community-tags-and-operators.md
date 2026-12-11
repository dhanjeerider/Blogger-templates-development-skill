# Blogger tags and operators: community examples

Use these patterns as a companion to [official widget patterns](10-official-widget-patterns.md). Examples are design-neutral, and they belong in Theme XML, not in a post or generic HTML gadget. Blogger data is scope-sensitive.

## Coverage by source

| Guide | Implementation coverage |
| --- | --- |
| Conditional tags (mobile and desktop) | Route and scope matrix; boolean logic; exact page, search/label, mobile and Layout editor recipes |
| Switch, case and default | Literal keys, normalized boolean and numeric keys, fallback, and same-widget includables |
| Arithmetic | Precedence, number/string types, zero-based indexes, calculated ratios, counts and grouping |
| Elvis / ternary | Classes, active links, title fallbacks, nested choices and full ternary vs shorthand |
| Contains | Exact membership, title substring patterns, case tests, and URL/body pitfalls |
| b:with | Scoped aliases, nested calculations, URL construction, loop flags and passing data to an includable |

## Choose a branch by page or condition

On themes exposing the modern `data:view` flags, use `isHomepage` for the first homepage, `isPost` for articles, `isPage` for static pages, and `isSingleItem` for either. Use `isLabelSearch` for label listings, and `isSearch and not isLabelSearch` for keyword results (qualify both flags with `data:view.`). `isError` is useful for 404 layouts. Test `isLayoutMode` if a conditional gadget must remain visible in the Layout editor. Do not equate the legacy `index` page type with the homepage. For one exact page, compare canonical URLs in the theme's supported data scope rather than branching on `?m=1`.

```xml
<b:if cond='data:view.isHomepage'>
  <section aria-label='Top stories'>…</section>
<b:elseif cond='data:view.isPost'/>
  <aside aria-label='Article resources'>…</aside>
<b:else/>
  <section aria-label='Latest updates'>…</section>
</b:if>
```

Use `and`, `or`, `not` and parentheses for compound tests. Put the more specific branches first. Use `==` and `!=` for equality; encode XML-sensitive characters in attributes (e.g. `&lt;` and `&amp;`). Conditional rendering avoids outputting the unused markup, unlike CSS hiding. [Conditional tags](https://webxanupam.blogspot.com/2026/12/blogger-conditional-tags-complete-guide.html).

### Page routing recipes and expected behavior

| Destination | Primary predicate | Check before shipping |

| --- | --- | --- |

| Homepage hero or exclusive strip | `data:view.isHomepage` | Should not appear on a paginated list |

| Any listing surface | `data:view.isMultipleItems` | Confirm home, older posts, archive, label, and keyword search |

| Article-only body, ads or related posts | `data:view.isPost` | Must not appear on About/Contact |

| Static page | `data:view.isPage` | Preserve the page's actual content and layout |

| Both single content types | `data:view.isSingleItem` | Add another condition if posts and pages differ |

| Label results | `data:view.isLabelSearch` | Do not show keyword-search copy |

| Keyword results | `data:view.isSearch and not data:view.isLabelSearch` | Test a search that returns no posts |

| Archive | `data:view.isArchive` | Verify on the theme version, including year/month output |

| Missing page | `data:view.isError` | Confirm the correct HTTP status as well as the visible layout |

| Layout editor | `data:view.isLayoutMode` | Ensure the gadget remains editable |

| Mobile-template request | `data:blog.isMobileRequest` | Request mode is different from viewport width |

**One fixed page.** Prefer a canonical comparison to avoid matching URL fragments or treating a mobile parameter as a different article. Replace the sample domain with the blog's actual canonical domain.

```xml
<b:if cond='data:view.url.canonical == "https://example.blogspot.com/p/contact.html"'>
  <section class='contact-details' aria-label='Contact details'>…</section>
</b:if>
```

**Show an article widget and keep it editable.** Put the rendering condition inside the widget's includable, or use a tested widget condition. Do not wrap arbitrary HTML directly inside `b:section`.

```xml
<b:if cond='data:view.isPost or data:view.isLayoutMode'>
  <aside class='reading-extras' aria-label='More to read'>…</aside>
</b:if>
```

**Use branch order to avoid overlapping search conditions.** `isSearch` can also match a label view, so check labels first.

```xml
<b:if cond='data:view.isLabelSearch'>
  <h1>Topic archive</h1>
<b:elseif cond='data:view.isSearch'/>
  <h1>Search results</h1>
<b:elseif cond='data:view.isArchive'/>
  <h1>Archive</h1>
</b:if>
```

**Mobile request and error handling.** Use CSS media queries for actual screen widths. Only use the mobile-request flag when you want behavior tied to Blogger's request mode. A not-found route can omit nonessential markup without affecting other routes.

```xml
<b:if cond='data:blog.isMobileRequest and not data:view.isError'>
  <p class='mobile-note'>Use the menu to jump to a section.</p>
</b:if>
```

Keep `b:if` paired with its closing tag, keep `b:elseif` before `b:else`, and use `not` or XML-escaped symbols instead of raw `&&`. Do not vary the substantive article copy for search crawlers.

## Switch on one value

Use `b:switch` for fixed alternatives of the same expression. `b:case` and `b:default` are self-closing markers; branch markup follows them. The optional default goes last. Use `b:if` instead for unrelated predicates or range checks. Do not mix literal legacy page types with modern view flags.

```xml
<b:switch var='data:blog.pageType'>
  <b:case value='item'/>
    <span class='edition-tag'>Report</span>
  <b:case value='static_page'/>
    <span class='edition-tag'>Information</span>
  <b:default/>
    <span class='edition-tag'>News desk</span>
</b:switch>
```

[Switch and case examples](https://webxanupam.blogspot.com/2026/12/blogger-b-switch-b-case-b-default-tags.html).

### Switch recipes: lookup tables, booleans, numbers and fallbacks

- `var` receives the expression being evaluated; `value` belongs to each case. The fallback matches no explicit case and does not take a `value` attribute.

- Pick a single output per value and avoid duplicate cases. Do not add a `break` tag, JavaScript braces, or closing `</b:case>` tags.

- For booleans or computed numbers, normalize to a text key if the theme's literal typing is uncertain. For a simple two-way boolean use `b:if` or a ternary; a switch is useful when the normalized key can have more outcomes.

```xml
<b:switch var='data:view.isHomepage ? "front" : (data:view.isPost ? "story" : "other")'>
  <b:case value='front'/>
    <span>Front page</span>
  <b:case value='story'/>
    <span>Story</span>
  <b:default/>
    <span>Explore the site</span>
</b:switch>
```

**Calculated branch key.** In an existing Blog widget post loop, evaluate a numeric index, map it to a text key, then use that key for the branch. To keep a single shared DOM structure, prefer a ternary on `expr:class`.

```xml
<b:switch var='data:position == 0 ? "lead" : (data:position &lt; 4 ? "support" : "standard")'>
  <b:case value='lead'/>
    <b:include name='leadCard' data='post'/>
  <b:case value='support'/>
    <b:include name='supportCard' data='post'/>
  <b:default/>
    <b:include name='standardCard' data='post'/>
</b:switch>
```

Define all three card includables in that same widget and use a declared loop index `position`. For modern view-type switches, inspect the actual values of `data:view.type` on the theme; do not assume they equal legacy `data:blog.pageType` values. Use the boolean flags when you need to distinguish types the coarse key groups together.

## Arithmetic within expressions

`+` adds numbers or joins strings, `-` subtracts, `*` multiplies, `/` divides, and `%` gives the remainder in the community examples. `*`, `/` and `%` bind more tightly than `+` and `-`; use parentheses to make intent obvious. Avoid relying on integer truncation or dividing by zero. A zero-based loop index supports alternating cards and a one-based display number. Blogger Help shows multiplication/division in an evaluated attribute example; verify modulo in the target template before relying on it. CSS `:nth-child()` is often simpler if alternation is purely visual.

```xml
<b:loop values='data:posts' var='post' index='position'>
  <article expr:class='data:position % 2 == 0 ? "story-card story-card--even" : "story-card"'>
    <span><b:eval expr='data:position + 1'/></span>
    <a expr:href='data:post.url'><data:post.title/></a>
  </article>
</b:loop>
```

Keep the loop in the Blog widget or an includable that receives the list. [Arithmetic guide](https://webxanupam.blogspot.com/2026/12/blogger-arithmetic-operators-guide.html?m=1).

### Arithmetic recipes: positions, dimensions, counts and complete rows

| Operator | Sanity check | Typical use |

| --- | --- | --- |

| `+` | `8 + 3` gives `11` | One-based display index; joins text when used for concatenation |

| `-` | `8 - 3` gives `5` | Remaining slots; fixed offsets |

| `*` | `8 * 3` gives `24` | Scale an existing value |

| `/` | `9 / 4` is not an integer-rounding operation | Calculate a ratio; guard the divisor |

| `%` | `14 % 4` gives `2` in the documented community pattern | Group indices and find leftovers |

Use the computed value in `cond`, `expr:*`, `b:eval`, or `b:with`. Put calculation in parentheses before concatenating units. Do not use JavaScript `Math.*`, exponentiation, or an unverified rounding function in template attributes.

**Fixed-ratio image frame.** This constant example demonstrates multiplication before division; use CSS `aspect-ratio` when the behavior is visual only. For a dynamic source ratio, check the original width is positive before dividing.

```xml
<b:with var='thumbHeight' value='(320 * 9) / 16'>
  <div class='thumb' expr:style='"min-height:" + data:thumbHeight + "px"'>…</div>
</b:with>
```

**A count-based decision.** Use a verified numeric field in the correct widget version. Guard presence when the source may omit it.

```xml
<b:if cond='data:post.numComments &gt; 0'>
  <span class='discussion-count'><b:eval expr='data:post.numComments'/> comments</span>
</b:if>
```

**Complete rows, without dropping content by default.** If you have a confirmed numeric count, `count - (count % columns)` gives the number of cards in full rows for a positive column count. Display the remainder in a fallback grid unless the design explicitly calls for trimming. Keep one outer grid instead of opening and closing HTML tags in different conditional branches: the template itself must be well-formed XML.

```xml
<b:with var='slotsInFullRows' value='14 - (14 % 4)'>
  <b:eval expr='data:slotsInFullRows'/>
</b:with>
```

For a pagination widget, a loop index is local to that loop/page. It does not produce a global rank or increase the number of results fetched.

## Select a value with the full ternary

`condition ? valueIfTrue : valueIfFalse` produces one value for `expr:*`, `b:eval` or `b:with`. Use a conditional branch for distinct markup. The community guide uses “Elvis” informally; use the verified full ternary, not the abbreviated `value ?: fallback` found in other languages.

```xml
<span expr:class='data:view.isHomepage ? "nav-home is-active" : "nav-home"'>Home</span>
```

[Ternary guide](https://webxanupam.blogspot.com/2026/11/elvis-operator-blogger-templates-guide.html?m=1).

### Ternary recipes: active navigation, fallback text and three outcomes

Keep both branches compatible with the output context: a CSS class should be text, and a link should resolve to a usable URL. Parenthesize nested decisions. Avoid a ternary that emits a raw HTML string; use a branch with native markup instead.

```xml
<a expr:href='data:blog.homepageUrl'
   expr:class='data:view.isHomepage ? "menu-link is-active" : "menu-link"'
   expr:aria-current='data:view.isHomepage ? "page" : "false"'>Home</a>
```

In a native PageList loop, use its verified `data:link.isCurrentPage` rather than comparing arbitrary URL strings. If a custom link needs an exact URL comparison, normalize mobile parameters, aliases and canonical hosts first.

```xml
<b:eval expr='data:view.isPost ? "Article" : (data:view.isPage ? "Page" : "Browse")'/>
```

**Widget title fallback.** Use the widget's `data:title` only inside its scope. The check for empty text makes the fallback explicit instead of relying on a shorthand or JavaScript's truthiness.

```xml
<b:with var='panelTitle' value='data:title ? data:title : "Latest updates"'>
  <h2><data:panelTitle/></h2>
</b:with>
```

Check empty, present, and unexpected values before adopting a truthiness test. If the available field is guaranteed to be a string, use `data:title != ""` when that distinction matters. A single value repeated elsewhere is a good candidate for a scoped alias.

## Differentiate membership and substring matching

Google documents `value in collection` and `collection contains value` for membership. Use exact label equality or collection membership for categorization. The community guide also demonstrates substring checks such as `data:post.title contains "Exclusive"`; verify string behavior and casing in a test blog before adopting it. Use the documented infix form rather than assuming a `contains(...)` function. Keep post fields within the appropriate post scope.

```xml
<b:if cond='data:blog.pageType in {"item", "static_page"}'>
  <a expr:href='data:blog.homepageUrl'>Back to home</a>
</b:if>
```

[Contains guide](https://webxanupam.blogspot.com/2026/12/blogger-contains-operator-guide.html?m=1).

### Contains recipes: keywords, exact labels and URL/body caveats

| Goal | Prefer | Avoid |

| --- | --- | --- |

| Exact page type or fixed label | Collection membership, or exact per-label equality | Searching a substring for an identity check |

| Editorial title hint | String `contains` only after target-theme verification | Assuming case folding or word boundaries |

| Canonical path or year | Compare canonical URL or a verified date field | Matching a year fragment in a host, query or unrelated path |

| Content category | Native label or a vetted data convention | Scanning `data:post.body` for arbitrary text |

Combine tests with `and`/`or`; `contains` does not mean “matches regex” or “search across every term.” The community string examples describe a case-sensitive substring test. Test an exact fragment, a differently cased fragment, an unrelated title, and a missing value. Use explicit variants if matching is required and no supported normalizer has been verified.

```xml
<b:if cond='data:view.isPost and (data:post.title contains "Explainer" or data:post.title contains "explainer")'>
  <span class='story-kicker'>Explainer</span>
</b:if>
```

Use the string example only where `data:post` exists and Blogger renders the expression correctly. A substring also matches part of a word. A body can include markup, embeds or escaped entities, so a text fragment can misclassify it and the field may be absent outside the single-post view.

```xml
<b:loop values='data:post.labels' var='topic'>
  <b:if cond='data:topic.name == "Explainer"'>
    <span class='story-kicker'>Explainer</span>
  </b:if>
</b:loop>
```

This exact-label approach is more reliable for an editor-controlled badge. Do not use a string match as an access-control or security check.

## Reuse an expression with b:with

`b:with` evaluates a value expression into an alias available only to its descendants. Read it as `data:alias`; a nested alias can refer to an outer one, and `b:include` can take it as `data` for an includable in the same widget. Use `b:eval` for one-off text output and `expr:*` for attributes.

```xml
<b:with var='editionName' value='data:view.isHomepage ? "Top stories" : "News desk"'>
  <section expr:aria-label='data:editionName'>
    <h2><data:editionName/></h2>
  </section>
</b:with>
```

[b:with guide](https://webxanupam.blogspot.com/2026/12/blogger-b-with-tag-guide.html?m=1).

### Alias recipes: nested values, URL construction, loop scope and reusable cards

| Need | Use |

| --- | --- |

| Display a field | `<data:field/>` |

| Print a computed result once | `<b:eval expr='…'/>` |

| Set an HTML attribute | `expr:href`, `expr:class`, `expr:alt`, etc. |

| Name and reuse a computed result | `<b:with var='alias' value='…'>` |

| Pass a value to reusable markup | `<b:include name='…' data='alias'/>` |

**Build a URL once.** Bind the computed value in two places within the same scope. This assumes the verified home URL ends with `/`; otherwise adapt the join to your theme. Encode XML-significant query separators as `&amp;` in attributes.

```xml
<b:with var='updatesUrl' value='data:blog.homepageUrl + "feeds/posts/default"'>
  <a expr:href='data:updatesUrl'>Posts feed</a>
  <code><data:updatesUrl/></code>
</b:with>
```

For an Atom discovery `<link>`, use the appropriate head context and avoid duplicating the link already emitted by Blogger. If two uses are in separate widgets or head/body, use a separate alias in each scope.

**Nested aliases.** The inner value can read the outer alias, but neither leaks beyond its closing tag. Use unique alias names instead of obscuring an existing widget field.

```xml
<b:with var='baseWidth' value='320'>
  <b:with var='frameHeight' value='(data:baseWidth * 9) / 16'>
    <span><b:eval expr='data:baseWidth'/> × <b:eval expr='data:frameHeight'/></span>
  </b:with>
</b:with>
```

**Alias inside a loop and pass it explicitly.** Define `compactCard` in the same widget with `var='entry'`, and read `data:entry.title` in that includable. Use the loop index only within the loop.

```xml
<b:loop values='data:posts' var='story' index='i'>
  <b:with var='entryForCard' value='data:story'>
    <b:with var='initialBatch' value='data:i &lt; 4'>
      <b:include name='compactCard' data='entryForCard' cond='data:initialBatch'/>
    </b:with>
  </b:with>
</b:loop>
```

If an alias seems blank, check whether the source field exists, the expression works on its own, and the reference is nested inside the alias scope. `var` declares the bare name; `data:alias` references it in expressions.

## Verification

### Debugging by symptom

| Symptom | First check |
| --- | --- |
| Blogger refuses to save | Check quotes, raw XML characters, unclosed blocks, and whether a branch marker is outside its parent |
| Tag appears literally or has no effect | Put the logic in Theme XML, outside CDATA, JavaScript strings and the post editor |
| Wrong switch branch | Inspect the resolved value and type; normalize explicitly or use an equality condition |
| A formatted number joins text | Check the input type and calculate with numeric inputs before adding units |
| Home logic appears on archive or pagination | Check the exact view flag rather than treating every legacy index page as home |
| String lookup misses or matches the wrong article | Test capitalization, token boundaries and field presence; use an exact label when possible |
| Reusable card or alias is blank | Check includable `var`, passed `data`, current widget and enclosing alias block |

When troubleshooting, introduce one small probe in a disposable theme and remove it after confirming the evaluated value. If the output still does not match, revert that change rather than stacking more conditions.

### Release test matrix

| Check | Expected result |
| --- | --- |
| Home vs older listing | Only home gets the homepage-only blocks; normal listings keep native navigation |
| Article vs static page | Article-only related posts/helpers never appear on static pages |
| Label vs search vs no results | Correct heading, results count/fallback, and navigation |
| 404 | Error layout; nonessential content omitted; correct status |
| Layout editor | Gadgets are discoverable and editable |
| `?m=1` vs a narrow viewport | Intended behavior for both; one correct canonical link |
| Missing title, labels, comments or images | Appropriate fallback; no empty/broken UI |
| Odd/even, group boundaries and zero divisors | Correct class/math output; no division by zero |
| Scope, switch default and keyword casing | Alias only within its block; fallback renders; string cases match expectations |

Back up the theme. Test home, post, static page, label, keyword search, archive, 404, the Layout editor, and a mobile URL with `?m=1`. Check preview and actual rendered markup, the active navigation state, and the canonical on the mobile variant. If using compiled Tailwind, make sure every possible class is in the build input. XML parsing checks markup, not Blogger's expression engine or data availability.

The six individual WebXAnupam posts above were retrieved through the requested HTML fetcher. The [mobile conditional-tag URL](https://webxanupam.blogspot.com/2026/12/blogger-conditional-tags-complete-guide.html?m=1) and its desktop counterpart contain the same guide; the category archive is not covered by this review. Cross-check syntax with [Blogger Help](https://support.google.com/blogger/answer/46995?hl=en), [Google's expression announcement](https://blogger.googleblog.com/2015/05/adding-new-expressions-to-blogger.html) and [Google's tag announcement](https://blogger.googleblog.com/2015/06/even-more-expansions-to-blogger.html).
