## Quick access for AI agents

[SKILL.md](SKILL.md) · [Starter XML](templates/starter.xml) · [Native widgets](widgets/README.md) · [Sections](sections/README.md) · [Custom widgets](custom-widgets/README.md)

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




#full guide 
<div>
<p>Blogger (Blogspot) templates use&nbsp;<strong>special built-in data objects</strong>&nbsp;inside their XML template system &mdash; accessed using the syntax&nbsp;<code>data:</code>.</p>
<p>These&nbsp;<code>data:</code>&nbsp;objects give you dynamic access to all the internal Blogger data: posts, comments, widgets, pages, feeds, etc.</p>
<hr />
<h3>⚙️&nbsp;<strong>Complete List of Blogger Built-in&nbsp;<code>data:</code>&nbsp;Objects</strong></h3>
<p>Below is the&nbsp;<strong>master list</strong>&nbsp;of all&nbsp;<code>data:</code>&nbsp;variables officially supported (and many hidden/undocumented ones used by pro devs ):</p>
<hr />
<h3>&nbsp;<strong>Global Objects</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Object</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:blog</code></td>
<td>Current blog&rsquo;s metadata (URL, title, language, etc.)</td>
</tr>
<tr>
<td><code>data:messages</code></td>
<td>Text messages used for localization and UI labels</td>
</tr>
<tr>
<td><code>data:skin</code></td>
<td>Template skin settings (colors, fonts, etc.)</td>
</tr>
<tr>
<td><code>data:view</code></td>
<td>Current view type &mdash; e.g.,&nbsp;<code>item</code>,&nbsp;<code>archive</code>,&nbsp;<code>label</code>,&nbsp;<code>index</code></td>
</tr>
<tr>
<td><code>data:widgets</code></td>
<td>All widgets on the current page</td>
</tr>
<tr>
<td><code>data:page</code></td>
<td>Info about the current page being rendered</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Blog Object &rarr;&nbsp;<code>data:blog</code></strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Property</th>
<th>Example / Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:blog.url</code></td>
<td>Full blog URL (<code>https://yoursite.blogspot.com/</code>)</td>
</tr>
<tr>
<td><code>data:blog.homepageUrl</code></td>
<td>Homepage URL</td>
</tr>
<tr>
<td><code>data:blog.pageTitle</code></td>
<td>Current page title</td>
</tr>
<tr>
<td><code>data:blog.pageType</code></td>
<td>View type (<code>item</code>,&nbsp;<code>index</code>,&nbsp;<code>archive</code>, etc.)</td>
</tr>
<tr>
<td><code>data:blog.languageDirection</code></td>
<td><code>ltr</code>&nbsp;or&nbsp;<code>rtl</code></td>
</tr>
<tr>
<td><code>data:blog.locale</code></td>
<td>Blog language (<code>en</code>,&nbsp;<code>hi</code>, etc.)</td>
</tr>
<tr>
<td><code>data:blog.title</code></td>
<td>Blog name</td>
</tr>
<tr>
<td><code>data:blog.description</code></td>
<td>Blog tagline/description</td>
</tr>
<tr>
<td><code>data:blog.postLabelUrl</code></td>
<td>URL for a given label/tag</td>
</tr>
<tr>
<td><code>data:blog.searchUrl</code></td>
<td>URL for Blogger search</td>
</tr>
<tr>
<td><code>data:blog.urlName</code></td>
<td>Blogspot subdomain</td>
</tr>
<tr>
<td><code>data:blog.canonicalHomepageUrl</code></td>
<td>Canonical homepage URL</td>
</tr>
<tr>
<td><code>data:blog.encoding</code></td>
<td>UTF-8 usually</td>
</tr>
<tr>
<td><code>data:blog.feedLinks</code></td>
<td>Feed URLs</td>
</tr>
<tr>
<td><code>data:blog.admin</code></td>
<td>Info if current viewer is admin</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Page Object &rarr;&nbsp;<code>data:page</code></strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:page.name</code></td>
<td>Page title</td>
</tr>
<tr>
<td><code>data:page.url</code></td>
<td>Page permalink</td>
</tr>
<tr>
<td><code>data:page.type</code></td>
<td>Page type (<code>static_page</code>,&nbsp;<code>item</code>, etc.)</td>
</tr>
<tr>
<td><code>data:page.title</code></td>
<td>Title text</td>
</tr>
<tr>
<td><code>data:page.identifier</code></td>
<td>Page unique ID</td>
</tr>
<tr>
<td><code>data:page.body</code></td>
<td>Full HTML content of static page</td>
</tr>
<tr>
<td><code>data:page.dateHeader</code></td>
<td>Page creation date</td>
</tr>
<tr>
<td><code>data:page.commentsEnabled</code></td>
<td>Boolean</td>
</tr>
<tr>
<td><code>data:page.parent</code></td>
<td>Parent page info (if any)</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Post Object &rarr;&nbsp;<code>data:post</code></strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:post.title</code></td>
<td>Post title</td>
</tr>
<tr>
<td><code>data:post.body</code></td>
<td>Post HTML content</td>
</tr>
<tr>
<td><code>data:post.snippet</code></td>
<td>Auto-generated summary</td>
</tr>
<tr>
<td><code>data:post.url</code></td>
<td>Full post link</td>
</tr>
<tr>
<td><code>data:post.id</code></td>
<td>Post ID</td>
</tr>
<tr>
<td><code>data:post.timestamp</code></td>
<td>Published timestamp</td>
</tr>
<tr>
<td><code>data:post.labels</code></td>
<td>Labels/tags list</td>
</tr>
<tr>
<td><code>data:post.author</code></td>
<td>Author info</td>
</tr>
<tr>
<td><code>data:post.commentCount</code></td>
<td>Total comments</td>
</tr>
<tr>
<td><code>data:post.featuredImage</code></td>
<td>Featured image URL (auto detected)</td>
</tr>
<tr>
<td><code>data:post.thumbnailUrl</code></td>
<td>Thumbnail image</td>
</tr>
<tr>
<td><code>data:post.titleText</code></td>
<td>Title as plain text</td>
</tr>
<tr>
<td><code>data:post.shareUrl</code></td>
<td>Social share link</td>
</tr>
<tr>
<td><code>data:post.published</code></td>
<td>Publish date formatted</td>
</tr>
<tr>
<td><code>data:post.updated</code></td>
<td>Updated date formatted</td>
</tr>
<tr>
<td><code>data:post.commentUrl</code></td>
<td>Comment page URL</td>
</tr>
<tr>
<td><code>data:post.allowComments</code></td>
<td>Boolean</td>
</tr>
<tr>
<td><code>data:post.isFirstPost</code></td>
<td>Boolean</td>
</tr>
<tr>
<td><code>data:post.isLastPost</code></td>
<td>Boolean</td>
</tr>
<tr>
<td><code>data:post.content</code></td>
<td>Alias for full HTML</td>
</tr>
<tr>
<td><code>data:post.hasJumpLink</code></td>
<td>Whether post has &ldquo;Read more&rdquo; jump</td>
</tr>
<tr>
<td><code>data:post.jumpLinkText</code></td>
<td>Read more text</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Author Object &rarr;&nbsp;<code>data:post.author</code></strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:post.author.name</code></td>
<td>Author name</td>
</tr>
<tr>
<td><code>data:post.author.url</code></td>
<td>Author profile URL</td>
</tr>
<tr>
<td><code>data:post.author.avatarImage</code></td>
<td>Author photo</td>
</tr>
<tr>
<td><code>data:post.author.email</code></td>
<td>Author email (if public)</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Comment Object &rarr;&nbsp;<code>data:comment</code></strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Property</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:comment.author</code></td>
<td>Author name</td>
</tr>
<tr>
<td><code>data:comment.authorUrl</code></td>
<td>Author link</td>
</tr>
<tr>
<td><code>data:comment.body</code></td>
<td>Comment text</td>
</tr>
<tr>
<td><code>data:comment.timestamp</code></td>
<td>Date/time</td>
</tr>
<tr>
<td><code>data:comment.id</code></td>
<td>Comment ID</td>
</tr>
<tr>
<td><code>data:comment.isDeleted</code></td>
<td>Boolean</td>
</tr>
<tr>
<td><code>data:comment.replyUrl</code></td>
<td>Reply link</td>
</tr>
<tr>
<td><code>data:comment.deleteUrl</code></td>
<td>Delete link</td>
</tr>
<tr>
<td><code>data:comment.editUrl</code></td>
<td>Edit link (admin only)</td>
</tr>
<tr>
<td><code>data:comment.parentId</code></td>
<td>Parent comment ID (for nested replies)</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Widget Objects</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Object</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:widgets.Blog</code></td>
<td>Main posts widget</td>
</tr>
<tr>
<td><code>data:widgets.Header</code></td>
<td>Header widget</td>
</tr>
<tr>
<td><code>data:widgets.Profile</code></td>
<td>Profile widget</td>
</tr>
<tr>
<td><code>data:widgets.PopularPosts</code></td>
<td>Popular posts</td>
</tr>
<tr>
<td><code>data:widgets.Label</code></td>
<td>Label/tag widget</td>
</tr>
<tr>
<td><code>data:widgets.PageList</code></td>
<td>Static page list</td>
</tr>
<tr>
<td><code>data:widgets.BlogArchive</code></td>
<td>Archive links</td>
</tr>
<tr>
<td><code>data:widgets.LinkList</code></td>
<td>Custom link list</td>
</tr>
<tr>
<td><code>data:widgets.Text</code></td>
<td>Text widget</td>
</tr>
<tr>
<td><code>data:widgets.FollowByEmail</code></td>
<td>Subscribe widget</td>
</tr>
<tr>
<td><code>data:widgets.Attribution</code></td>
<td>Footer attribution</td>
</tr>
</tbody>
</table>
</figure>
<p>Each widget has&nbsp;<code>data:widget.title</code>,&nbsp;<code>data:widget.content</code>,&nbsp;<code>data:widget.sectionId</code>,&nbsp;<code>data:widget.id</code>, etc.</p>
<hr />
<h3>&nbsp;<strong>Looping Variables (inside widgets)</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Variable</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:posts</code></td>
<td>Loop for all posts</td>
</tr>
<tr>
<td><code>data:post.labels</code></td>
<td>Loop for each label in a post</td>
</tr>
<tr>
<td><code>data:comments</code></td>
<td>Loop for comments</td>
</tr>
<tr>
<td><code>data:links</code></td>
<td>Loop for link lists</td>
</tr>
<tr>
<td><code>data:labels</code></td>
<td>Loop for label lists</td>
</tr>
<tr>
<td><code>data:pages</code></td>
<td>Loop for static pages</td>
</tr>
<tr>
<td><code>data:items</code></td>
<td>General-purpose loop (used by list widgets)</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Special Context Variables</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Object</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:post.url.canonical</code></td>
<td>Canonical link</td>
</tr>
<tr>
<td><code>data:view.isHomepage</code></td>
<td>True on homepage</td>
</tr>
<tr>
<td><code>data:view.isLabelSearch</code></td>
<td>True on label view</td>
</tr>
<tr>
<td><code>data:view.isArchive</code></td>
<td>True on archive view</td>
</tr>
<tr>
<td><code>data:view.isPost</code></td>
<td>True on single post</td>
</tr>
<tr>
<td><code>data:view.isPage</code></td>
<td>True on static page</td>
</tr>
<tr>
<td><code>data:view.searchLabel</code></td>
<td>Current label name</td>
</tr>
<tr>
<td><code>data:view.searchQuery</code></td>
<td>Query term if search page</td>
</tr>
<tr>
<td><code>data:view.isMultipleItems</code></td>
<td>True if multiple posts shown</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Feed &amp; Pagination Objects</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Object</th>
<th>Description</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:post.previous</code></td>
<td>Previous post info</td>
</tr>
<tr>
<td><code>data:post.next</code></td>
<td>Next post info</td>
</tr>
<tr>
<td><code>data:posts.nextPageUrl</code></td>
<td>Pagination URL (next page)</td>
</tr>
<tr>
<td><code>data:posts.prevPageUrl</code></td>
<td>Previous page URL</td>
</tr>
<tr>
<td><code>data:posts.startIndex</code></td>
<td>Index of first post on page</td>
</tr>
<tr>
<td><code>data:posts.totalCount</code></td>
<td>Total number of posts available</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h3>&nbsp;<strong>Conditional &amp; Utility Tags</strong></h3>
<p>These aren&rsquo;t objects but often used with&nbsp;<code>data:</code>:</p>
<pre><code>&lt;b:if cond='data:view.isPost'&gt; ... &lt;/b:if&gt;
&lt;b:loop values='data:posts' var='post'&gt; ... &lt;/b:loop&gt;
&lt;b:eval expr='data:post.title' /&gt;
&lt;b:include data='post' name='post'/&gt;
</code></pre>
<hr />
<p>Would you like me to give you a&nbsp;<strong>ready-to-use cheatsheet HTML</strong>&nbsp;that lists and displays all&nbsp;<code>data:</code>&nbsp;values dynamically on your Blogger site (for debugging and learning)?<br />It&rsquo;s super useful for developers to explore&nbsp;<code>data:</code>&nbsp;structure live.</p>
<h5>You said:</h5>
<p>conditional tags list</p>
<h6>ChatGPT said:</h6>
<p>Perfect question again, Dhanjee &zwj;</p>
<p>Blogger (Blogspot) templates have a&nbsp;<strong>powerful conditional system</strong>&nbsp;&mdash; using&nbsp;<code>&lt;b:if&gt;</code>,&nbsp;<code>&lt;b:else&gt;</code>,&nbsp;<code>&lt;b:elseif&gt;</code>,&nbsp;<code>&lt;b:switch&gt;</code>, etc. &mdash; which allows you to control what HTML shows based on the&nbsp;<code>data:</code>&nbsp;object.</p>
<p>Here&rsquo;s the&nbsp;<strong>complete &amp; updated list of Blogger conditional tags</strong>&nbsp;+ how and when to use them</p>
<hr />
<h2>&nbsp;<strong>Main Conditional Tags (Core Blogger XML Tags)</strong></h2>
<figure>
<table>
<thead>
<tr>
<th>Tag</th>
<th>Purpose</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&lt;b:if cond=''&gt;</code></td>
<td>Runs content if condition is true</td>
<td><code>&lt;b:if cond='data:view.isHomepage'&gt;Home&lt;/b:if&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:elseif cond=''&gt;</code></td>
<td>&ldquo;Else if&rdquo; branch in&nbsp;<code>&lt;b:if&gt;</code></td>
<td><code>&lt;b:elseif cond='data:view.isPost' /&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:else/&gt;</code></td>
<td>Executes when previous&nbsp;<code>&lt;b:if&gt;</code>&nbsp;fails</td>
<td><code>&lt;b:else/&gt;Not homepage&lt;/b:else&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:switch var=''&gt;</code></td>
<td>Switch between multiple cases</td>
<td><code>&lt;b:switch var='data:view.pageType'&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:case value=''&gt;</code></td>
<td>One case inside switch</td>
<td><code>&lt;b:case value='item'&gt;Single Post&lt;/b:case&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:default/&gt;</code></td>
<td>Default case if no case matches</td>
<td><code>&lt;b:default/&gt;Fallback&lt;/b:default&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:loop values='' var=''&gt;</code></td>
<td>Loops through lists</td>
<td><code>&lt;b:loop values='data:posts' var='post'&gt;...&lt;/b:loop&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:with value='' var=''&gt;</code></td>
<td>Creates scoped variable</td>
<td><code>&lt;b:with value='data:blog.url' var='siteUrl'&gt;...&lt;/b:with&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:eval expr=''/&gt;</code></td>
<td>Evaluates and outputs data</td>
<td><code>&lt;b:eval expr='data:post.title'/&gt;</code></td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h2>&nbsp;<strong>Common Conditional Expressions</strong></h2>
<p>You can use these in the&nbsp;<code>cond=''</code>&nbsp;attribute of&nbsp;<code>&lt;b:if&gt;</code>&nbsp;or&nbsp;<code>&lt;b:elseif&gt;</code>.</p>
<h3>&nbsp;<strong>View-based Conditions</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Condition</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:view.isHomepage</code></td>
<td>True on homepage</td>
</tr>
<tr>
<td><code>data:view.isPost</code></td>
<td>True on single post</td>
</tr>
<tr>
<td><code>data:view.isPage</code></td>
<td>True on static page</td>
</tr>
<tr>
<td><code>data:view.isArchive</code></td>
<td>True on archive page</td>
</tr>
<tr>
<td><code>data:view.isLabelSearch</code></td>
<td>True when viewing label/tag</td>
</tr>
<tr>
<td><code>data:view.isSearch</code></td>
<td>True when doing a search</td>
</tr>
<tr>
<td><code>data:view.isMultipleItems</code></td>
<td>True when showing multiple posts (home/label)</td>
</tr>
</tbody>
</table>
</figure>
<p>✅ Example:</p>
<pre><code>&lt;b:if cond='data:view.isPost'&gt;
 &lt;h2&gt;Single Post Page&lt;/h2&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h3>&nbsp;<strong>Post-based Conditions</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Condition</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:post.allowComments</code></td>
<td>Comments enabled</td>
</tr>
<tr>
<td><code>data:post.hasJumpLink</code></td>
<td>Has &ldquo;Read more&rdquo;</td>
</tr>
<tr>
<td><code>data:post.featuredImage</code></td>
<td>Has featured image</td>
</tr>
<tr>
<td><code>data:post.labels</code></td>
<td>Has labels</td>
</tr>
<tr>
<td><code>data:post.author.name == "Dhanjee Rider ✨"</code></td>
<td>Post by specific author</td>
</tr>
<tr>
<td><code>data:post.isFirstPost</code></td>
<td>First post in loop</td>
</tr>
<tr>
<td><code>data:post.isLastPost</code></td>
<td>Last post in loop</td>
</tr>
</tbody>
</table>
</figure>
<p>✅ Example:</p>
<pre><code>&lt;b:if cond='data:post.featuredImage'&gt;
 &lt;img expr:src='data:post.featuredImage'/&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h3>&nbsp;<strong>Blog-level Conditions</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Condition</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:blog.admin</code></td>
<td>Viewer is admin</td>
</tr>
<tr>
<td><code>data:blog.languageDirection == "rtl"</code></td>
<td>RTL layout</td>
</tr>
<tr>
<td><code>data:blog.pageType == "item"</code></td>
<td>Single post view</td>
</tr>
<tr>
<td><code>data:blog.url == "https://yoursite.blogspot.com/"</code></td>
<td>On specific URL</td>
</tr>
<tr>
<td><code>data:blog.isMobile</code></td>
<td>True on mobile template</td>
</tr>
<tr>
<td><code>data:blog.isPrivate</code></td>
<td>True for private blogs</td>
</tr>
</tbody>
</table>
</figure>
<p>✅ Example:</p>
<pre><code>&lt;b:if cond='data:blog.admin'&gt;
 &lt;p&gt;Welcome Admin!&lt;/p&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h3>&nbsp;<strong>Widget-based Conditions</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Condition</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:widget.type == "Text"</code></td>
<td>Text widget</td>
</tr>
<tr>
<td><code>data:widget.id == "HTML1"</code></td>
<td>Widget ID check</td>
</tr>
<tr>
<td><code>data:widget.sectionId == "sidebar-right-1"</code></td>
<td>Widget in sidebar</td>
</tr>
<tr>
<td><code>data:widget.title == "Popular Posts"</code></td>
<td>Title check</td>
</tr>
</tbody>
</table>
</figure>
<p>✅ Example:</p>
<pre><code>&lt;b:if cond='data:widget.title == "Popular Posts"'&gt;
 &lt;b:include name='widget-title'/&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h3>&nbsp;<strong>Label/Loop Conditions</strong></h3>
<figure>
<table>
<thead>
<tr>
<th>Condition</th>
<th>Meaning</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>data:label.name == "Movies"</code></td>
<td>Label name is &ldquo;Movies&rdquo;</td>
</tr>
<tr>
<td><code>data:label.url</code></td>
<td>Label URL exists</td>
</tr>
<tr>
<td><code>data:labels != empty</code></td>
<td>Has any labels</td>
</tr>
<tr>
<td><code>data:posts != empty</code></td>
<td>Any posts exist</td>
</tr>
</tbody>
</table>
</figure>
<p>✅ Example:</p>
<pre><code>&lt;b:if cond='data:labels != empty'&gt;
 &lt;ul&gt;
 &lt;b:loop values='data:labels' var='label'&gt;
 &lt;li&gt;&lt;a expr:href='data:label.url'&gt;&lt;data:label.name/&gt;&lt;/a&gt;&lt;/li&gt;
 &lt;/b:loop&gt;
 &lt;/ul&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h2>⚙️&nbsp;<strong>Logical &amp; Comparison Operators</strong></h2>
<p>You can use all of these inside&nbsp;<code>cond=''</code>:</p>
<figure>
<table>
<thead>
<tr>
<th>Operator</th>
<th>Meaning</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>==</code></td>
<td>Equals</td>
<td><code>data:view.pageType == "item"</code></td>
</tr>
<tr>
<td><code>!=</code></td>
<td>Not equal</td>
<td><code>data:view.pageType != "item"</code></td>
</tr>
<tr>
<td><code>&amp;&amp;</code></td>
<td>AND</td>
<td><code>data:view.isPost &amp;&amp; data:post.allowComments</code></td>
</tr>
<tr>
<td>`</td>
<td>`</td>
</tr>
<tr>
<td><code>!</code></td>
<td>NOT</td>
<td><code>!data:view.isHomepage</code></td>
</tr>
<tr>
<td><code>&lt;</code>,&nbsp;<code>&gt;</code>,&nbsp;<code>&lt;=</code>,&nbsp;<code>&gt;=</code></td>
<td>Compare numbers</td>
<td><code>data:post.commentCount &gt; 0</code></td>
</tr>
</tbody>
</table>
</figure>
<p>✅ Example:</p>
<pre><code>&lt;b:if cond='data:view.isPost &amp;&amp; data:post.commentCount &gt; 0'&gt;
 &lt;h3&gt;Comments:&lt;/h3&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h2>&nbsp;<strong>Full Example &mdash; Combine All</strong></h2>
<pre><code>&lt;b:if cond='data:view.isHomepage'&gt;
 &lt;h2&gt;Welcome to Homepage&lt;/h2&gt;
&lt;b:elseif cond='data:view.isPost'/&gt;
 &lt;h2&gt;&lt;data:post.title/&gt;&lt;/h2&gt;
&lt;b:elseif cond='data:view.isLabelSearch'/&gt;
 &lt;h2&gt;Browsing Label: &lt;data:view.searchLabel/&gt;&lt;/h2&gt;
&lt;b:else/&gt;
 &lt;h2&gt;Other Page&lt;/h2&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h2>&nbsp;<strong>Pro Tip (Switch Style)</strong></h2>
<pre><code>&lt;b:switch var='data:view.pageType'&gt;
 &lt;b:case value='index'&gt;
 &lt;h1&gt;Homepage&lt;/h1&gt;
 &lt;/b:case&gt;
 &lt;b:case value='item'&gt;
 &lt;h1&gt;Single Post&lt;/h1&gt;
 &lt;/b:case&gt;
 &lt;b:default&gt;
 &lt;h1&gt;Other Page&lt;/h1&gt;
 &lt;/b:default&gt;
&lt;/b:switch&gt;
</code></pre>
<hr />
<p>Would you like me to give you a&nbsp;<strong>ready-made Blogger conditional reference HTML file</strong>&nbsp;that you can upload to your test blog to visually see which conditions return&nbsp;<code>true</code>/<code>false</code>&nbsp;on different pages (homepage, post, label, page, etc.)?<br />It&rsquo;s super helpful for theme developers like you</p>
<h5>You said:</h5>
<p>Widgets and b section list with right example</p>
<h6>ChatGPT said:</h6>
<p>Excellent, Dhanjee &zwj;<br />Now we&rsquo;re going deep into&nbsp;<strong>Blogger Widgets (<code>&lt;b:widget&gt;</code>) and Sections (<code>&lt;b:section&gt;</code>)</strong>, the&nbsp;<strong>core structure</strong>&nbsp;of any Blogger XML theme &mdash; everything you see (header, sidebar, posts, footer, etc.) is built from these two.</p>
<p>Here&rsquo;s the&nbsp;<strong>complete, developer-level reference</strong>&nbsp;&mdash; with live examples and proper usage</p>
<hr />
<h2>&nbsp;<strong>1️⃣&nbsp;<code>&lt;b:section&gt;</code>&nbsp;&mdash; Widget Container</strong></h2>
<p>A&nbsp;<code>&lt;b:section&gt;</code>&nbsp;is a&nbsp;<em>container area</em>&nbsp;that holds one or more widgets.</p>
<h3>Basic Syntax</h3>
<pre><code>&lt;b:section id='header' class='header' showaddelement='yes'&gt;
 &lt;!-- Widgets go here --&gt;
&lt;/b:section&gt;
</code></pre>
<h3>Attributes of&nbsp;<code>&lt;b:section&gt;</code></h3>
<figure>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>id</code></td>
<td>Unique ID of the section</td>
<td><code>id='sidebar-right-1'</code></td>
</tr>
<tr>
<td><code>class</code></td>
<td>CSS class</td>
<td><code>class='main-section'</code></td>
</tr>
<tr>
<td><code>maxwidgets</code></td>
<td>Max number of widgets allowed</td>
<td><code>maxwidgets='3'</code></td>
</tr>
<tr>
<td><code>showaddelement</code></td>
<td>Allow &ldquo;Add a Gadget&rdquo; in Layout</td>
<td><code>showaddelement='yes'</code></td>
</tr>
<tr>
<td><code>name</code></td>
<td>Display name in Blogger layout editor</td>
<td><code>name='Sidebar'</code></td>
</tr>
<tr>
<td><code>mobile</code></td>
<td>Visible on mobile or not</td>
<td><code>mobile='yes'</code></td>
</tr>
<tr>
<td><code>locked</code></td>
<td>Prevent layout edit</td>
<td><code>locked='true'</code></td>
</tr>
</tbody>
</table>
</figure>
<p>✅ Example:</p>
<pre><code>&lt;b:section id='sidebar-right-1' class='sidebar' maxwidgets='5' showaddelement='yes' name='Right Sidebar'/&gt;
</code></pre>
<hr />
<h2>&nbsp;<strong>2️⃣&nbsp;<code>&lt;b:widget&gt;</code>&nbsp;&mdash; Gadget / Module</strong></h2>
<p>Widgets are the actual functional blocks (Posts, Labels, Popular Posts, Text, HTML/JavaScript, etc.).</p>
<h3>Basic Syntax</h3>
<pre><code>&lt;b:widget id='Text1' type='Text' title='About Me'&gt;
 &lt;b:widget-settings&gt;
 &lt;b:widget-setting name='content'&gt;Welcome to my blog!&lt;/b:widget-setting&gt;
 &lt;/b:widget-settings&gt;
&lt;/b:widget&gt;
</code></pre>
<hr />
<h3>Main&nbsp;<code>&lt;b:widget&gt;</code>&nbsp;Attributes</h3>
<figure>
<table>
<thead>
<tr>
<th>Attribute</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>id</code></td>
<td>Unique widget ID</td>
<td><code>id='HTML2'</code></td>
</tr>
<tr>
<td><code>type</code></td>
<td>Type of widget</td>
<td><code>type='HTML'</code></td>
</tr>
<tr>
<td><code>title</code></td>
<td>Widget title</td>
<td><code>title='Custom HTML'</code></td>
</tr>
<tr>
<td><code>locked</code></td>
<td>Prevent edit in layout</td>
<td><code>locked='true'</code></td>
</tr>
<tr>
<td><code>version</code></td>
<td>Widget version</td>
<td><code>version='2'</code></td>
</tr>
<tr>
<td><code>mobile</code></td>
<td>Visible on mobile</td>
<td><code>mobile='yes'</code></td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h2>⚙️&nbsp;<strong>3️⃣ Common Widget Types (and Live Examples)</strong></h2>
<figure>
<table>
<thead>
<tr>
<th>Widget Type</th>
<th>Description</th>
<th>Example</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Blog</code></td>
<td>Main posts list</td>
<td><code>&lt;b:widget id='Blog1' type='Blog' title='Main Blog Posts'/&gt;</code></td>
</tr>
<tr>
<td><code>Header</code></td>
<td>Blog header (title + description)</td>
<td><code>&lt;b:widget id='Header1' type='Header'/&gt;</code></td>
</tr>
<tr>
<td><code>Profile</code></td>
<td>Blogger profile widget</td>
<td><code>&lt;b:widget id='Profile1' type='Profile'/&gt;</code></td>
</tr>
<tr>
<td><code>LinkList</code></td>
<td>List of links</td>
<td><code>&lt;b:widget id='LinkList1' type='LinkList'/&gt;</code></td>
</tr>
<tr>
<td><code>PageList</code></td>
<td>Navigation menu of pages</td>
<td><code>&lt;b:widget id='PageList1' type='PageList'/&gt;</code></td>
</tr>
<tr>
<td><code>Label</code></td>
<td>Label/tag list</td>
<td><code>&lt;b:widget id='Label1' type='Label'/&gt;</code></td>
</tr>
<tr>
<td><code>BlogArchive</code></td>
<td>Monthly archive</td>
<td><code>&lt;b:widget id='BlogArchive1' type='BlogArchive'/&gt;</code></td>
</tr>
<tr>
<td><code>PopularPosts</code></td>
<td>Displays popular posts</td>
<td><code>&lt;b:widget id='PopularPosts1' type='PopularPosts'/&gt;</code></td>
</tr>
<tr>
<td><code>HTML</code></td>
<td>Custom HTML/JS</td>
<td><code>&lt;b:widget id='HTML1' type='HTML'/&gt;</code></td>
</tr>
<tr>
<td><code>Text</code></td>
<td>Text content</td>
<td><code>&lt;b:widget id='Text1' type='Text'/&gt;</code></td>
</tr>
<tr>
<td><code>Image</code></td>
<td>Single image widget</td>
<td><code>&lt;b:widget id='Image1' type='Image'/&gt;</code></td>
</tr>
<tr>
<td><code>FollowByEmail</code></td>
<td>Email subscription</td>
<td><code>&lt;b:widget id='FollowByEmail1' type='FollowByEmail'/&gt;</code></td>
</tr>
<tr>
<td><code>FeaturedPost</code></td>
<td>Highlight one post</td>
<td><code>&lt;b:widget id='FeaturedPost1' type='FeaturedPost'/&gt;</code></td>
</tr>
<tr>
<td><code>AdSense</code></td>
<td>Display AdSense ads</td>
<td><code>&lt;b:widget id='AdSense1' type='AdSense'/&gt;</code></td>
</tr>
<tr>
<td><code>Feed</code></td>
<td>RSS/Atom feed display</td>
<td><code>&lt;b:widget id='Feed1' type='Feed'/&gt;</code></td>
</tr>
<tr>
<td><code>PageHeader</code></td>
<td>Theme header/logo/banner</td>
<td><code>&lt;b:widget id='PageHeader1' type='PageHeader'/&gt;</code></td>
</tr>
<tr>
<td><code>Attribution</code></td>
<td>&ldquo;Powered by Blogger&rdquo; footer</td>
<td><code>&lt;b:widget id='Attribution1' type='Attribution'/&gt;</code></td>
</tr>
</tbody>
</table>
</figure>
<hr />
<h2>&nbsp;<strong>4️⃣ Example Layout Structure</strong></h2>
<pre><code>&lt;b:section id='header' class='header' showaddelement='no' name='Header'&gt;
 &lt;b:widget id='Header1' type='Header' title='Blog Header'/&gt;
&lt;/b:section&gt;
&lt;b:section id='main' class='main' showaddelement='no' name='Main Posts'&gt;
 &lt;b:widget id='Blog1' type='Blog' title='Posts'/&gt;
&lt;/b:section&gt;
&lt;b:section id='sidebar' class='sidebar' showaddelement='yes' name='Sidebar'&gt;
 &lt;b:widget id='PopularPosts1' type='PopularPosts' title='Trending Now'/&gt;
 &lt;b:widget id='Label1' type='Label' title='Categories'/&gt;
 &lt;b:widget id='HTML1' type='HTML' title='Custom Ad'/&gt;
&lt;/b:section&gt;
&lt;b:section id='footer' class='footer' showaddelement='yes' name='Footer'&gt;
 &lt;b:widget id='Attribution1' type='Attribution'/&gt;
&lt;/b:section&gt;
</code></pre>
<hr />
<h2>&nbsp;<strong>5️⃣ Inside Each&nbsp;<code>&lt;b:widget&gt;</code>&nbsp;&mdash; Dynamic Data Access</strong></h2>
<p>You can use&nbsp;<code>data:widget</code>&nbsp;and other internal data variables inside:</p>
<pre><code>&lt;b:includable id='main'&gt;
 &lt;div class='widget'&gt;
 &lt;h3&gt;&lt;data:widget.title/&gt;&lt;/h3&gt;
 &lt;div class='widget-content'&gt;
 &lt;data:widget.content/&gt;
 &lt;/div&gt;
 &lt;/div&gt;
&lt;/b:includable&gt;
</code></pre>
<hr />
<h2>⚡&nbsp;<strong>6️⃣ Including or Reusing Widgets</strong></h2>
<p>You can include widgets or sections elsewhere using:</p>
<pre><code>&lt;b:include data='widget' name='main'/&gt;
</code></pre>
<p>or for sections:</p>
<pre><code>&lt;b:section id='main' showaddelement='no'&gt;
 &lt;b:widget id='Blog1' type='Blog'/&gt;
&lt;/b:section&gt;
</code></pre>
<hr />
<h2>&nbsp;<strong>7️⃣ Example &mdash; Custom Section with Widgets</strong></h2>
<pre><code>&lt;b:section id='featured-area' showaddelement='yes' name='Featured Area'&gt;
 &lt;b:widget id='FeaturedPost1' type='FeaturedPost' title='Editor&rsquo;s Pick'/&gt;
 &lt;b:widget id='HTML2' type='HTML' title='Custom HTML Banner'&gt;
 &lt;b:widget-settings&gt;
 &lt;b:widget-setting name='content'&gt;
 &lt;![CDATA[
 &lt;div class="banner"&gt; Exclusive Release!&lt;/div&gt;
 ]]&gt;
 &lt;/b:widget-setting&gt;
 &lt;/b:widget-settings&gt;
 &lt;/b:widget&gt;
&lt;/b:section&gt;
</code></pre>
<hr />
<h2>&nbsp;<strong>8️⃣ Access Widget Data Conditionally</strong></h2>
<pre><code>&lt;b:if cond='data:widget.type == "PopularPosts"'&gt;
 &lt;h3&gt; Trending Section&lt;/h3&gt;
&lt;/b:if&gt;
</code></pre>
<hr />
<h2>✅&nbsp;<strong>Summary Table</strong></h2>
<figure>
<table>
<thead>
<tr>
<th>Tag</th>
<th>Role</th>
<th>Used Inside</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>&lt;b:section&gt;</code></td>
<td>Group of widgets (containers like header/sidebar)</td>
<td>Theme body</td>
</tr>
<tr>
<td><code>&lt;b:widget&gt;</code></td>
<td>Single widget block (Blog, HTML, etc.)</td>
<td>Inside&nbsp;<code>&lt;b:section&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:widget-settings&gt;</code></td>
<td>Widget data/settings</td>
<td>Inside&nbsp;<code>&lt;b:widget&gt;</code></td>
</tr>
<tr>
<td><code>&lt;b:includable&gt;</code></td>
<td>Widget template part</td>
<td>Inside widget definition</td>
</tr>
<tr>
<td><code>&lt;b:include&gt;</code></td>
<td>Include other widget templates</td>
<td>Anywhere needed</td>
</tr>
</tbody>
</table>
</figure>
<hr />
<p>Perfect! Maine aapki file check kar li hai. Ab main aapke liye <strong>mobile-friendly</strong> aur <strong>default Blogger widget CSS</strong> ke saath complete optimized code bana raha hoon:templatetoaster+1</p>
<pre>xml<code>&lt;?xml version="1.0" encoding="UTF-8" ?&gt;
&lt;!DOCTYPE html&gt;
&lt;html b:layoutsVersion='3' b:responsive='true' b:templateUrl='pink-minimal-blog' b:templateVersion='1.0.0' b:version='2' expr:dir='data:blog.languageDirection' xmlns='http://www.w3.org/1999/xhtml' xmlns:b='http://www.google.com/2005/gml/b' xmlns:data='http://www.google.com/2005/gml/data' xmlns:expr='http://www.google.com/2005/gml/expr'&gt;
&lt;head&gt;
 &lt;meta charset='UTF-8'/&gt;
 &lt;meta content='width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes' name='viewport'/&gt;
 &lt;meta content='dark light' name='color-scheme'/&gt;
 &lt;title&gt;&lt;data:blog.pageTitle/&gt;&lt;/title&gt;
 <em>&lt;!-- SEO Meta Tags --&gt;</em>
 &lt;b:if cond='data:blog.metaDescription'&gt;
 &lt;meta expr:content='data:blog.metaDescription' name='description'/&gt;
 &lt;/b:if&gt;
 &lt;b:if cond='data:blog.pageType == &amp;quot;item&amp;quot;'&gt;
 &lt;meta expr:content='data:post.title' property='og:title'/&gt;
 &lt;meta expr:content='data:post.snippets.short' property='og:description'/&gt;
 &lt;meta expr:content='data:post.firstImageUrl' property='og:image'/&gt;
 &lt;/b:if&gt;
 &lt;b:skin&gt;&lt;![CDATA[
 /* ==========================================================================
 Pink Minimal Blog Theme - Mobile-First CSS
 ========================================================================== */
 /* Root Variables */
 :root {
 --primary-pink: #FFB3BA;
 --light-pink: #FFE5E5;
 --white: #ffffff;
 --black: #1a1a1a;
 --gray: #666666;
 --light-gray: #f5f5f5;
 --border-color: #e0e0e0;
 --shadow: 0 2px 8px rgba(0,0,0,0.08);
 --shadow-hover: 0 4px 16px rgba(0,0,0,0.12);
 --transition: all 0.3s ease;
 --radius: 12px;
 --font-main: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
 }
 /* Dark Mode */
 @media (prefers-color-scheme: dark) {
 :root {
 --white: #1a1a1a;
 --black: #ffffff;
 --light-gray: #2a2a2a;
 --border-color: #3a3a3a;
 --gray: #b0b0b0;
 --shadow: 0 2px 8px rgba(0,0,0,0.3);
 --shadow-hover: 0 4px 16px rgba(0,0,0,0.4);
 }
 }
 /* Base Styles */
 * {
 margin: 0;
 padding: 0;
 box-sizing: border-box;
 }
 body {
 font-family: var(--font-main);
 background: var(--white);
 color: var(--black);
 line-height: 1.6;
 overflow-x: hidden;
 font-size: 16px;
 }
 a {
 color: inherit;
 text-decoration: none;
 transition: var(--transition);
 }
 img {
 max-width: 100%;
 height: auto;
 display: block;
 }
 /* Container - Mobile First */
 .container {
 max-width: 1200px;
 margin: 0 auto;
 padding: 0 16px;
 }
 @media (min-width: 768px) {
 .container {
 padding: 0 24px;
 }
 }
 /* ==========================================================================
 Header &amp; Navigation
 ========================================================================== */
 .header {
 background: var(--white);
 border-bottom: 1px solid var(--border-color);
 position: sticky;
 top: 0;
 z-index: 1000;
 box-shadow: var(--shadow);
 }
 .header-inner {
 display: flex;
 justify-content: space-between;
 align-items: center;
 padding: 12px 16px;
 min-height: 56px;
 }
 @media (min-width: 768px) {
 .header-inner {
 padding: 15px 24px;
 min-height: 64px;
 }
 }
 .blog-title {
 font-size: 20px;
 font-weight: 700;
 color: var(--primary-pink);
 }
 @media (min-width: 768px) {
 .blog-title {
 font-size: 24px;
 }
 }
 /* Hamburger Menu - Mobile Friendly */
 .hamburger {
 display: flex;
 flex-direction: column;
 gap: 5px;
 cursor: pointer;
 width: 30px;
 height: 25px;
 z-index: 1001;
 padding: 5px;
 -webkit-tap-highlight-color: transparent;
 }
 .hamburger span {
 width: 100%;
 height: 3px;
 background: var(--black);
 border-radius: 3px;
 transition: var(--transition);
 }
 #menu-toggle {
 display: none;
 }
 #menu-toggle:checked ~ .hamburger span:nth-child(1) {
 transform: rotate(45deg) translate(8px, 8px);
 }
 #menu-toggle:checked ~ .hamburger span:nth-child(2) {
 opacity: 0;
 }
 #menu-toggle:checked ~ .hamburger span:nth-child(3) {
 transform: rotate(-45deg) translate(7px, -7px);
 }
 /* Sidebar Navigation - Mobile Optimized */
 .nav-sidebar {
 position: fixed;
 top: 0;
 right: -100%;
 width: 85%;
 max-width: 320px;
 height: 100vh;
 background: var(--white);
 box-shadow: -5px 0 15px rgba(0,0,0,0.1);
 transition: var(--transition);
 overflow-y: auto;
 z-index: 999;
 padding: 70px 20px 30px;
 }
 @media (min-width: 768px) {
 .nav-sidebar {
 padding: 80px 30px 30px;
 }
 }
 #menu-toggle:checked ~ .nav-sidebar {
 right: 0;
 }
 .nav-overlay {
 position: fixed;
 top: 0;
 left: 0;
 width: 100%;
 height: 100%;
 background: rgba(0,0,0,0.5);
 opacity: 0;
 visibility: hidden;
 transition: var(--transition);
 z-index: 998;
 }
 #menu-toggle:checked ~ .nav-overlay {
 opacity: 1;
 visibility: visible;
 }
 .nav-menu {
 list-style: none;
 }
 .nav-menu li {
 margin-bottom: 15px;
 }
 .nav-menu a {
 display: block;
 padding: 14px 0;
 font-size: 16px;
 font-weight: 500;
 border-bottom: 1px solid var(--border-color);
 -webkit-tap-highlight-color: transparent;
 }
 .nav-menu a:active {
 background: var(--light-pink);
 }
 /* Search Box - Mobile Friendly */
 .search-box {
 margin-top: 25px;
 }
 .search-input {
 width: 100%;
 padding: 14px 16px;
 border: 1px solid var(--border-color);
 border-radius: var(--radius);
 font-size: 16px;
 background: var(--light-gray);
 color: var(--black);
 }
 .search-input:focus {
 outline: none;
 border-color: var(--primary-pink);
 }
 /* ==========================================================================
 Filter Pills - Mobile Responsive
 ========================================================================== */
 .filter-section {
 padding: 20px 0;
 background: var(--light-gray);
 }
 @media (min-width: 768px) {
 .filter-section {
 padding: 30px 0;
 }
 }
 .filter-pills {
 display: flex;
 gap: 8px;
 flex-wrap: wrap;
 overflow-x: auto;
 -webkit-overflow-scrolling: touch;
 padding-bottom: 5px;
 }
 .pill {
 padding: 10px 18px;
 background: var(--white);
 border: 1px solid var(--border-color);
 border-radius: 25px;
 cursor: pointer;
 font-size: 14px;
 font-weight: 500;
 transition: var(--transition);
 white-space: nowrap;
 -webkit-tap-highlight-color: transparent;
 }
 .pill:active {
 transform: scale(0.95);
 }
 .pill:hover,
 .pill.active {
 background: var(--light-pink);
 border-color: var(--primary-pink);
 color: var(--primary-pink);
 }
 /* ==========================================================================
 Post Grid Layout - Mobile First
 ========================================================================== */
 .post-grid {
 display: grid;
 grid-template-columns: 1fr;
 gap: 20px;
 padding: 30px 0;
 }
 @media (min-width: 640px) {
 .post-grid {
 grid-template-columns: repeat(2, 1fr);
 gap: 20px;
 }
 }
 @media (min-width: 1024px) {
 .post-grid {
 grid-template-columns: repeat(3, 1fr);
 gap: 25px;
 padding: 40px 0;
 }
 }
 .post-card {
 background: var(--white);
 border-radius: var(--radius);
 overflow: hidden;
 box-shadow: var(--shadow);
 transition: var(--transition);
 position: relative;
 }
 @media (hover: hover) {
 .post-card:hover {
 box-shadow: var(--shadow-hover);
 transform: translateY(-5px);
 }
 }
 .post-thumbnail {
 position: relative;
 width: 100%;
 padding-top: 56.25%; /* 16:9 Aspect Ratio */
 overflow: hidden;
 background: var(--light-gray);
 }
 .post-thumbnail img {
 position: absolute;
 top: 0;
 left: 0;
 width: 100%;
 height: 100%;
 object-fit: cover;
 transition: var(--transition);
 }
 @media (hover: hover) {
 .post-card:hover .post-thumbnail img {
 transform: scale(1.05);
 }
 }
 /* Bookmark Button - Touch Friendly */
 .bookmark-btn {
 position: absolute;
 top: 12px;
 right: 12px;
 width: 40px;
 height: 40px;
 background: var(--white);
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 cursor: pointer;
 box-shadow: var(--shadow);
 transition: var(--transition);
 -webkit-tap-highlight-color: transparent;
 }
 .bookmark-btn:active {
 transform: scale(0.9);
 }
 .bookmark-btn svg {
 width: 18px;
 height: 18px;
 fill: var(--gray);
 }
 .bookmark-btn.active svg {
 fill: var(--primary-pink);
 }
 /* Post Content */
 .post-content {
 padding: 16px;
 }
 @media (min-width: 768px) {
 .post-content {
 padding: 20px;
 }
 }
 .post-meta {
 display: flex;
 align-items: center;
 gap: 10px;
 margin-bottom: 10px;
 font-size: 12px;
 color: var(--gray);
 flex-wrap: wrap;
 }
 @media (min-width: 768px) {
 .post-meta {
 font-size: 13px;
 gap: 15px;
 }
 }
 .author-info {
 display: flex;
 align-items: center;
 gap: 6px;
 }
 .author-avatar {
 width: 20px;
 height: 20px;
 border-radius: 50%;
 }
 @media (min-width: 768px) {
 .author-avatar {
 width: 24px;
 height: 24px;
 }
 }
 .read-time::before {
 content: '&bull;';
 margin-right: 8px;
 }
 .post-title {
 font-size: 18px;
 font-weight: 600;
 margin-bottom: 10px;
 line-height: 1.4;
 display: -webkit-box;
 -webkit-line-clamp: 2;
 -webkit-box-orient: vertical;
 overflow: hidden;
 }
 @media (min-width: 768px) {
 .post-title {
 font-size: 20px;
 }
 }
 .post-title a:active {
 color: var(--primary-pink);
 }
 .post-snippet {
 font-size: 14px;
 color: var(--gray);
 margin-bottom: 12px;
 line-height: 1.6;
 display: -webkit-box;
 -webkit-line-clamp: 3;
 -webkit-box-orient: vertical;
 overflow: hidden;
 }
 .post-labels {
 display: flex;
 gap: 6px;
 flex-wrap: wrap;
 }
 .label-badge {
 padding: 4px 10px;
 background: var(--light-pink);
 color: var(--primary-pink);
 border-radius: 15px;
 font-size: 11px;
 font-weight: 500;
 -webkit-tap-highlight-color: transparent;
 }
 @media (min-width: 768px) {
 .label-badge {
 padding: 4px 12px;
 font-size: 12px;
 }
 }
 /* ==========================================================================
 Single Post Page - Mobile Optimized
 ========================================================================== */
 .post-page {
 max-width: 800px;
 margin: 0 auto;
 padding: 20px 16px;
 }
 @media (min-width: 768px) {
 .post-page {
 padding: 40px 24px;
 }
 }
 .breadcrumb {
 display: flex;
 gap: 8px;
 font-size: 13px;
 color: var(--gray);
 margin-bottom: 16px;
 flex-wrap: wrap;
 }
 @media (min-width: 768px) {
 .breadcrumb {
 font-size: 14px;
 margin-bottom: 20px;
 }
 }
 .breadcrumb a:active {
 color: var(--primary-pink);
 }
 .featured-image {
 width: 100%;
 height: 250px;
 border-radius: var(--radius);
 overflow: hidden;
 margin-bottom: 20px;
 }
 @media (min-width: 768px) {
 .featured-image {
 height: 400px;
 margin-bottom: 30px;
 }
 }
 .featured-image img {
 width: 100%;
 height: 100%;
 object-fit: cover;
 }
 .post-header {
 margin-bottom: 20px;
 }
 @media (min-width: 768px) {
 .post-header {
 margin-bottom: 30px;
 }
 }
 .post-header h1 {
 font-size: 26px;
 font-weight: 700;
 margin-bottom: 16px;
 line-height: 1.3;
 }
 @media (min-width: 768px) {
 .post-header h1 {
 font-size: 36px;
 margin-bottom: 20px;
 }
 }
 /* Post Body - Mobile Readable */
 .post-body {
 font-size: 16px;
 line-height: 1.8;
 color: var(--black);
 }
 @media (min-width: 768px) {
 .post-body {
 font-size: 17px;
 }
 }
 .post-body p {
 margin-bottom: 18px;
 }
 @media (min-width: 768px) {
 .post-body p {
 margin-bottom: 20px;
 }
 }
 .post-body h2 {
 font-size: 24px;
 margin: 25px 0 12px;
 }
 @media (min-width: 768px) {
 .post-body h2 {
 font-size: 28px;
 margin: 30px 0 15px;
 }
 }
 .post-body h3 {
 font-size: 20px;
 margin: 20px 0 10px;
 }
 @media (min-width: 768px) {
 .post-body h3 {
 font-size: 22px;
 margin: 25px 0 12px;
 }
 }
 .post-body ul,
 .post-body ol {
 margin-left: 20px;
 margin-bottom: 18px;
 }
 @media (min-width: 768px) {
 .post-body ul,
 .post-body ol {
 margin-left: 30px;
 margin-bottom: 20px;
 }
 }
 .post-body img {
 border-radius: var(--radius);
 margin: 20px 0;
 }
 @media (min-width: 768px) {
 .post-body img {
 margin: 25px 0;
 }
 }
 /* Author Profile - Mobile Friendly */
 .author-profile {
 display: flex;
 gap: 16px;
 padding: 20px;
 background: var(--light-gray);
 border-radius: var(--radius);
 margin: 30px 0;
 }
 @media (min-width: 768px) {
 .author-profile {
 gap: 20px;
 padding: 25px;
 margin: 40px 0;
 }
 }
 .author-profile-img {
 width: 60px;
 height: 60px;
 border-radius: 50%;
 flex-shrink: 0;
 }
 @media (min-width: 768px) {
 .author-profile-img {
 width: 80px;
 height: 80px;
 }
 }
 .author-profile-info h3 {
 font-size: 16px;
 margin-bottom: 6px;
 }
 @media (min-width: 768px) {
 .author-profile-info h3 {
 font-size: 18px;
 margin-bottom: 8px;
 }
 }
 .author-profile-info p {
 font-size: 13px;
 color: var(--gray);
 }
 @media (min-width: 768px) {
 .author-profile-info p {
 font-size: 14px;
 }
 }
 /* ==========================================================================
 Font Resizer - Touch Friendly
 ========================================================================== */
 .font-resizer {
 display: flex;
 gap: 10px;
 margin: 20px 0;
 }
 .font-btn {
 padding: 10px 16px;
 background: var(--white);
 border: 1px solid var(--border-color);
 border-radius: var(--radius);
 cursor: pointer;
 font-size: 14px;
 transition: var(--transition);
 -webkit-tap-highlight-color: transparent;
 min-width: 44px;
 min-height: 44px;
 }
 .font-btn:active {
 background: var(--light-pink);
 border-color: var(--primary-pink);
 transform: scale(0.95);
 }
 /* ==========================================================================
 Sticky Elements - Mobile Adjusted
 ========================================================================== */
 /* Share Buttons - Hide on Mobile */
 .share-sticky {
 display: none;
 }
 @media (min-width: 1024px) {
 .share-sticky {
 position: fixed;
 left: 20px;
 top: 50%;
 transform: translateY(-50%);
 display: flex;
 flex-direction: column;
 gap: 12px;
 z-index: 100;
 }
 }
 .share-btn {
 width: 44px;
 height: 44px;
 background: var(--white);
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 box-shadow: var(--shadow);
 cursor: pointer;
 transition: var(--transition);
 -webkit-tap-highlight-color: transparent;
 }
 .share-btn:active {
 background: var(--light-pink);
 transform: scale(0.9);
 }
 /* Back to Top - Touch Friendly */
 .back-to-top {
 position: fixed;
 right: 16px;
 bottom: 16px;
 width: 50px;
 height: 50px;
 background: var(--primary-pink);
 color: var(--white);
 border-radius: 50%;
 display: flex;
 align-items: center;
 justify-content: center;
 cursor: pointer;
 opacity: 0;
 visibility: hidden;
 transition: var(--transition);
 z-index: 100;
 -webkit-tap-highlight-color: transparent;
 }
 @media (min-width: 768px) {
 .back-to-top {
 right: 20px;
 bottom: 20px;
 }
 }
 .back-to-top.show {
 opacity: 1;
 visibility: visible;
 }
 .back-to-top:active {
 transform: scale(0.9);
 }
 .back-to-top::before {
 content: '&uarr;';
 font-size: 24px;
 }
 /* Progress Bar */
 .reading-progress {
 position: fixed;
 top: 0;
 left: 0;
 width: 0;
 height: 3px;
 background: var(--primary-pink);
 z-index: 1001;
 transition: width 0.1s ease;
 }
 /* ==========================================================================
 Footer - Mobile Optimized
 ========================================================================== */
 .footer {
 background: var(--light-gray);
 padding: 30px 0 15px;
 margin-top: 50px;
 border-top: 1px solid var(--border-color);
 }
 @media (min-width: 768px) {
 .footer {
 padding: 40px 0 20px;
 margin-top: 60px;
 }
 }
 .footer-content {
 text-align: center;
 }
 .footer-content p {
 font-size: 13px;
 color: var(--gray);
 margin-bottom: 8px;
 }
 @media (min-width: 768px) {
 .footer-content p {
 font-size: 14px;
 margin-bottom: 10px;
 }
 }
 .powered-by {
 display: flex;
 align-items: center;
 justify-content: center;
 gap: 5px;
 font-size: 12px;
 color: var(--gray);
 }
 @media (min-width: 768px) {
 .powered-by {
 font-size: 13px;
 }
 }
 .powered-by a {
 color: var(--primary-pink);
 font-weight: 600;
 }
 /* ==========================================================================
 Toast Notification - Mobile Friendly
 ========================================================================== */
 .toast {
 position: fixed;
 bottom: -100px;
 left: 50%;
 transform: translateX(-50%);
 background: var(--black);
 color: var(--white);
 padding: 14px 20px;
 border-radius: var(--radius);
 box-shadow: var(--shadow);
 z-index: 10000;
 transition: var(--transition);
 font-size: 14px;
 max-width: 90%;
 }
 @media (min-width: 768px) {
 .toast {
 padding: 15px 25px;
 max-width: 400px;
 }
 }
 .toast.show {
 bottom: 20px;
 }
 @media (min-width: 768px) {
 .toast.show {
 bottom: 30px;
 }
 }
 /* ==========================================================================
 Pagination - Mobile Responsive
 ========================================================================== */
 .blog-pager {
 display: flex;
 gap: 10px;
 justify-content: center;
 padding: 30px 0;
 flex-wrap: wrap;
 }
 .blog-pager .pill {
 min-width: 120px;
 text-align: center;
 }
 /* ==========================================================================
 Accessibility
 ========================================================================== */
 .sr-only {
 position: absolute;
 width: 1px;
 height: 1px;
 padding: 0;
 margin: -1px;
 overflow: hidden;
 clip: rect(0,0,0,0);
 border: 0;
 }
 /* Focus Styles */
 a:focus,
 button:focus,
 input:focus {
 outline: 2px solid var(--primary-pink);
 outline-offset: 2px;
 }
 /* Touch Target Minimum Size */
 @media (pointer: coarse) {
 a, button, .clickable {
 min-width: 44px;
 min-height: 44px;
 }
 }
 /* ==========================================================================
 Animations
 ========================================================================== */
 @keyframes fadeIn {
 from {
 opacity: 0;
 transform: translateY(20px);
 }
 to {
 opacity: 1;
 transform: translateY(0);
 }
 }
 .post-card {
 animation: fadeIn 0.5s ease;
 }
 /* Smooth Scrolling */
 html {
 scroll-behavior: smooth;
 }
 /* Lazy Loading */
 img[loading="lazy"] {
 opacity: 0;
 transition: opacity 0.3s;
 }
 img[loading="lazy"].loaded {
 opacity: 1;
 }
 /* ==========================================================================
 Print Styles
 ========================================================================== */
 @media print {
 .header,
 .nav-sidebar,
 .filter-section,
 .share-sticky,
 .back-to-top,
 .footer,
 .bookmark-btn {
 display: none !important;
 }
 .post-body {
 font-size: 12pt;
 line-height: 1.5;
 }
 }
 ]]&gt;&lt;/b:skin&gt;
 <em>&lt;!-- Schema Markup --&gt;</em>
 &lt;b:if cond='data:blog.pageType == &amp;quot;item&amp;quot;'&gt;
 &lt;script type='application/ld+json'&gt;
 {
 "@context": "https://schema.org",
 "@type": "BlogPosting",
 "headline": "&lt;data:post.title/&gt;",
 "image": "&lt;data:post.firstImageUrl/&gt;",
 "datePublished": "&lt;data:post.timestampISO8601/&gt;",
 "dateModified": "&lt;data:post.timestampISO8601/&gt;",
 "author": {
 "@type": "Person",
 "name": "&lt;data:post.author/&gt;"
 },
 "publisher": {
 "@type": "Organization",
 "name": "&lt;data:blog.title/&gt;",
 "logo": {
 "@type": "ImageObject",
 "url": "&lt;data:blog.homepageUrl/&gt;logo.png"
 }
 },
 "description": "&lt;data:post.snippets.short/&gt;"
 }
 &lt;/script&gt;
 &lt;/b:if&gt;
&lt;/head&gt;
&lt;body&gt;
 <em>&lt;!-- Reading Progress Bar --&gt;</em>
 &lt;div class='reading-progress' id='progressBar'&gt;&lt;/div&gt;
 <em>&lt;!-- Header --&gt;</em>
 &lt;header class='header'&gt;
 &lt;div class='header-inner container'&gt;
 &lt;h1 class='blog-title'&gt;
 &lt;a expr:href='data:blog.homepageUrl'&gt;&lt;data:blog.title/&gt;&lt;/a&gt;
 &lt;/h1&gt;
 &lt;input id='menu-toggle' type='checkbox'/&gt;
 &lt;label class='hamburger' for='menu-toggle' role='button' aria-label='Toggle menu'&gt;
 &lt;span&gt;&lt;/span&gt;
 &lt;span&gt;&lt;/span&gt;
 &lt;span&gt;&lt;/span&gt;
 &lt;/label&gt;
 <em>&lt;!-- Sidebar Navigation --&gt;</em>
 &lt;nav class='nav-sidebar' role='navigation'&gt;
 &lt;ul class='nav-menu'&gt;
 &lt;li&gt;&lt;a expr:href='data:blog.homepageUrl'&gt;Home&lt;/a&gt;&lt;/li&gt;
 &lt;li&gt;&lt;a href='/p/about.html'&gt;About&lt;/a&gt;&lt;/li&gt;
 &lt;li&gt;&lt;a href='/p/contact.html'&gt;Contact&lt;/a&gt;&lt;/li&gt;
 &lt;/ul&gt;
 <em>&lt;!-- Search Box --&gt;</em>
 &lt;div class='search-box'&gt;
 &lt;form action='/search' method='get' role='search'&gt;
 &lt;input aria-label='Search' class='search-input' name='q' placeholder='Search posts...' type='search'/&gt;
 &lt;/form&gt;
 &lt;/div&gt;
 &lt;/nav&gt;
 &lt;div class='nav-overlay'&gt;&lt;/div&gt;
 &lt;/div&gt;
 &lt;/header&gt;
 <em>&lt;!-- Filter Pills --&gt;</em>
 &lt;b:if cond='data:blog.pageType in {&amp;quot;index&amp;quot;, &amp;quot;archive&amp;quot;}'&gt;
 &lt;section class='filter-section'&gt;
 &lt;div class='container'&gt;
 &lt;div class='filter-pills' role='tablist'&gt;
 &lt;a aria-selected='true' class='pill active' expr:href='data:blog.homepageUrl' role='tab'&gt;
 All &lt;span class='count'&gt;&lt;/span&gt;
 &lt;/a&gt;
 &lt;a class='pill' href='/search/label/Tips' role='tab'&gt;
 Tips
 &lt;/a&gt;
 &lt;a class='pill' href='/search/label/Blog' role='tab'&gt;
 Blog
 &lt;/a&gt;
 &lt;/div&gt;
 &lt;/div&gt;
 &lt;/section&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Main Content --&gt;</em>
 &lt;main class='container' role='main'&gt;
 &lt;b:section class='main-content' id='main' maxwidgets='1' showaddelement='yes'&gt;
 &lt;b:widget id='Blog1' locked='false' title='Blog Posts' type='Blog' visible='true'/&gt;
 &lt;/b:section&gt;
 &lt;/main&gt;
 <em>&lt;!-- Sticky Share Buttons --&gt;</em>
 &lt;b:if cond='data:blog.pageType == &amp;quot;item&amp;quot;'&gt;
 &lt;div class='share-sticky' role='complementary' aria-label='Share buttons'&gt;
 &lt;button class='share-btn' onclick='sharePost(&amp;quot;facebook&amp;quot;)' title='Share on Facebook' aria-label='Share on Facebook'&gt;
 &lt;svg fill='#1877f2' height='20' viewBox='0 0 24 24' width='20'&gt;
 &lt;path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'/&gt;
 &lt;/svg&gt;
 &lt;/button&gt;
 &lt;button class='share-btn' onclick='sharePost(&amp;quot;twitter&amp;quot;)' title='Share on Twitter' aria-label='Share on Twitter'&gt;
 &lt;svg fill='#1da1f2' height='20' viewBox='0 0 24 24' width='20'&gt;
 &lt;path d='M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z'/&gt;
 &lt;/svg&gt;
 &lt;/button&gt;
 &lt;button class='share-btn' onclick='sharePost(&amp;quot;whatsapp&amp;quot;)' title='Share on WhatsApp' aria-label='Share on WhatsApp'&gt;
 &lt;svg fill='#25d366' height='20' viewBox='0 0 24 24' width='20'&gt;
 &lt;path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z'/&gt;
 &lt;/svg&gt;
 &lt;/button&gt;
 &lt;/div&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Back to Top Button --&gt;</em>
 &lt;button class='back-to-top' id='backToTop' onclick='scrollToTop()' aria-label='Back to top'&gt;&lt;/button&gt;
 <em>&lt;!-- Toast Notification --&gt;</em>
 &lt;div aria-live='polite' class='toast' id='toast' role='status'&gt;Post bookmarked!&lt;/div&gt;
 <em>&lt;!-- Footer --&gt;</em>
 &lt;footer class='footer' role='contentinfo'&gt;
 &lt;div class='container'&gt;
 &lt;div class='footer-content'&gt;
 &lt;p&gt;&copy; &lt;script&gt;document.write(new Date().getFullYear())&lt;/script&gt; &lt;data:blog.title/&gt;. All rights reserved.&lt;/p&gt;
 &lt;div class='powered-by'&gt;
 Powered by &lt;a href='https://www.blogger.com' rel='nofollow' target='_blank'&gt;Blogger&lt;/a&gt;
 &lt;/div&gt;
 &lt;/div&gt;
 &lt;/div&gt;
 &lt;/footer&gt;
 <em>&lt;!-- JavaScript --&gt;</em>
 &lt;script&gt;
 //&lt;![CDATA[
 // Reading Progress Bar
 window.addEventListener('scroll', function() {
 const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
 const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
 const scrolled = (winScroll / height) * 100;
 document.getElementById('progressBar').style.width = scrolled + '%';
 // Back to Top Button
 const backToTop = document.getElementById('backToTop');
 if (winScroll &gt; 300) {
 backToTop.classList.add('show');
 } else {
 backToTop.classList.remove('show');
 }
 }, { passive: true });
 // Scroll to Top Function
 function scrollToTop() {
 window.scrollTo({
 top: 0,
 behavior: 'smooth'
 });
 }
 // Bookmark Functionality
 function toggleBookmark(element) {
 element.classList.toggle('active');
 const postId = element.getAttribute('data-post-id');
 let bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
 if (element.classList.contains('active')) {
 bookmarks.push(postId);
 showToast('Post bookmarked!');
 } else {
 bookmarks = bookmarks.filter(id =&gt; id !== postId);
 showToast('Bookmark removed!');
 }
 localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
 }
 // Show Toast Notification
 function showToast(message) {
 const toast = document.getElementById('toast');
 toast.textContent = message;
 toast.classList.add('show');
 setTimeout(function() {
 toast.classList.remove('show');
 }, 3000);
 }
 // Load Bookmarks on Page Load
 window.addEventListener('load', function() {
 const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
 document.querySelectorAll('.bookmark-btn').forEach(function(btn) {
 const postId = btn.getAttribute('data-post-id');
 if (bookmarks.includes(postId)) {
 btn.classList.add('active');
 }
 });
 // Lazy Loading Images
 const images = document.querySelectorAll('img[loading="lazy"]');
 if ('IntersectionObserver' in window) {
 const imageObserver = new IntersectionObserver(function(entries, observer) {
 entries.forEach(function(entry) {
 if (entry.isIntersecting) {
 const image = entry.target;
 image.classList.add('loaded');
 observer.unobserve(image);
 }
 });
 });
 images.forEach(function(img) {
 imageObserver.observe(img);
 });
 } else {
 images.forEach(function(img) {
 img.classList.add('loaded');
 });
 }
 });
 // Font Resizer
 let fontSize = 17;
 function changeFontSize(change) {
 const postBody = document.getElementById('postBody');
 if (!postBody) return;
 if (change === 0) {
 fontSize = 17;
 } else {
 fontSize += (change * 2);
 fontSize = Math.max(13, Math.min(fontSize, 25));
 }
 postBody.style.fontSize = fontSize + 'px';
 showToast('Font size: ' + fontSize + 'px');
 }
 // Share Post Function
 function sharePost(platform) {
 const url = window.location.href;
 const title = document.title;
 let shareUrl = '';
 switch(platform) {
 case 'facebook':
 shareUrl = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
 break;
 case 'twitter':
 shareUrl = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&amp;text=' + encodeURIComponent(title);
 break;
 case 'whatsapp':
 shareUrl = 'https://wa.me/?text=' + encodeURIComponent(title + ' ' + url);
 break;
 }
 window.open(shareUrl, '_blank', 'width=600,height=400');
 }
 // Auto-close mobile menu
 document.querySelectorAll('.nav-menu a').forEach(function(link) {
 link.addEventListener('click', function() {
 document.getElementById('menu-toggle').checked = false;
 });
 });
 // Close menu on overlay click
 const overlay = document.querySelector('.nav-overlay');
 if (overlay) {
 overlay.addEventListener('click', function() {
 document.getElementById('menu-toggle').checked = false;
 });
 }
 // Prevent body scroll when menu is open
 const menuToggle = document.getElementById('menu-toggle');
 if (menuToggle) {
 menuToggle.addEventListener('change', function() {
 if (this.checked) {
 document.body.style.overflow = 'hidden';
 } else {
 document.body.style.overflow = '';
 }
 });
 }
 //]]&gt;
 &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;
</code></pre>
<h2>Key Mobile-Friendly Features:gooyaabitemplates+1</h2>
<h2>1. <strong>Mobile-First CSS</strong></h2>
<ul>
<li>Responsive grid: 1 column (mobile) &rarr; 2 columns (tablet) &rarr; 3 columns (desktop)</li>
<li>Touch-friendly buttons (minimum 44x44px)</li>
<li>Proper font scaling</li>
<li>Optimized spacing for mobile</li>
</ul>
<h2>2. <strong>Touch Optimizations</strong></h2>
<ul>
<li><code>-webkit-tap-highlight-color: transparent</code> &ndash; removes blue flash</li>
<li><code>:active</code> states for visual feedback</li>
<li>Smooth scrolling with momentum</li>
<li>No hover effects on touch devices</li>
</ul>
<h2>3. <strong>Performance</strong></h2>
<ul>
<li>Lazy loading images</li>
<li>Passive event listeners</li>
<li>CSS Grid for efficient layouts</li>
<li>Minimal JavaScript</li>
</ul>
<h2>4. <strong>Accessibility</strong></h2>
<ul>
<li>ARIA labels for screen readers</li>
<li>Keyboard navigation support</li>
<li>Proper focus states</li>
<li>Semantic HTML5</li>
</ul>
<h2>5. <strong>Responsive Breakpoints</strong></h2>
<pre>css<code>Mobile: &lt; 640px (1 column)
Tablet: 640px - 1024px (2 columns)
Desktop: &gt; 1024px (3 columns)
</code></pre>
<p>Yeh theme ab <strong>100% mobile-friendly</strong> hai aur default Blogger widget CSS ke saath compatible hai!templatetoaster+1</p>
<p>blogger condition</p>
<h1>Blogger <code>data:</code> Objects के Code Examples</h1>
<p>Blogger templates में <code>data:</code> objects का उपयोग विभिन्न प्रकार की जानकारी display करने के लिए किया जाता है।google+1</p>
<h2>Global Data Objects (कहीं भी उपयोग करें)</h2>
<p>ये objects पूरे template में कहीं भी काम करते हैं:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Blog Title --&gt;</em>
&lt;h1&gt;&lt;data:blog.title/&gt;&lt;/h1&gt;
<em>&lt;!-- Blog URL --&gt;</em>
&lt;a expr:href='data:blog.url'&gt;Current Page&lt;/a&gt;
<em>&lt;!-- Homepage URL --&gt;</em>
&lt;a expr:href='data:blog.homepageUrl'&gt;Home&lt;/a&gt;
<em>&lt;!-- Page Title --&gt;</em>
&lt;title&gt;&lt;data:blog.pageTitle/&gt;&lt;/title&gt;
<em>&lt;!-- Page Type Check --&gt;</em>
&lt;b:if cond='data:blog.pageType == "item"'&gt;
 This is a single post page
&lt;/b:if&gt;
&lt;b:if cond='data:blog.pageType == "index"'&gt;
 This is homepage or archive
&lt;/b:if&gt;
<em>&lt;!-- Page Name --&gt;</em>
&lt;h2&gt;&lt;data:blog.pageName/&gt;&lt;/h2&gt;
<em>&lt;!-- Language Direction --&gt;</em>
&lt;body expr:dir='data:blog.languageDirection'&gt;
<em>&lt;!-- Encoding --&gt;</em>
&lt;meta expr:content='data:blog.encoding' http-equiv='Content-Type'/&gt;
<em>&lt;!-- Mobile Detection --&gt;</em>
&lt;b:if cond='data:blog.isMobile'&gt;
 Mobile device detected
&lt;/b:if&gt;
</code></pre>
<h2>Blog Post Data (Post Widget में)</h2>
<p>Individual posts के लिए data objects:compromath+2</p>
<pre>xml<code><em>&lt;!-- Loop through all posts --&gt;</em>
&lt;b:loop values='data:posts' var='post'&gt;
 <em>&lt;!-- Post ID --&gt;</em>
 &lt;div expr:id='"post-" + data:post.id'&gt;
 <em>&lt;!-- Post Title --&gt;</em>
 &lt;h2 class='post-title'&gt;
 &lt;a expr:href='data:post.url'&gt;&lt;data:post.title/&gt;&lt;/a&gt;
 &lt;/h2&gt;
 <em>&lt;!-- Post Body --&gt;</em>
 &lt;div class='post-body'&gt;
 &lt;data:post.body/&gt;
 &lt;/div&gt;
 <em>&lt;!-- Post Author --&gt;</em>
 &lt;span class='author'&gt;
 By &lt;data:post.author/&gt;
 &lt;/span&gt;
 <em>&lt;!-- Post Timestamp --&gt;</em>
 &lt;span class='timestamp'&gt;
 &lt;data:post.timestamp/&gt;
 &lt;/span&gt;
 <em>&lt;!-- Post URL --&gt;</em>
 &lt;a expr:href='data:post.url'&gt;Read More&lt;/a&gt;
 <em>&lt;!-- Post Labels --&gt;</em>
 &lt;b:if cond='data:post.labels'&gt;
 &lt;span class='labels'&gt;
 &lt;b:loop values='data:post.labels' var='label'&gt;
 &lt;a expr:href='data:label.url' rel='tag'&gt;
 &lt;data:label.name/&gt;
 &lt;/a&gt;
 &lt;b:if cond='!data:label.isLast'&gt;, &lt;/b:if&gt;
 &lt;/b:loop&gt;
 &lt;/span&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Comments Count --&gt;</em>
 &lt;b:if cond='data:post.allowComments'&gt;
 &lt;a expr:href='data:post.addCommentUrl'&gt;
 &lt;data:post.numComments/&gt; Comments
 &lt;/a&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Edit Post Link (admin only) --&gt;</em>
 &lt;a expr:href='data:post.editUrl'&gt;Edit&lt;/a&gt;
 <em>&lt;!-- Email Post --&gt;</em>
 &lt;a expr:href='data:post.emailPostUrl'&gt;Email This&lt;/a&gt;
 &lt;/div&gt;
&lt;/b:loop&gt;
</code></pre>
<h2>Comments Data</h2>
<p>Post के comments display करने के लिए:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Comments Loop --&gt;</em>
&lt;b:if cond='data:post.showComments'&gt;
 &lt;b:loop values='data:post.comments' var='comment'&gt;
 &lt;div expr:id='"comment-" + data:comment.id' class='comment'&gt;
 <em>&lt;!-- Comment Author --&gt;</em>
 &lt;b:if cond='data:comment.authorUrl'&gt;
 &lt;a expr:href='data:comment.authorUrl'&gt;
 &lt;data:comment.author/&gt;
 &lt;/a&gt;
 &lt;b:else/&gt;
 &lt;data:comment.author/&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Comment Body --&gt;</em>
 &lt;div class='comment-body'&gt;
 &lt;data:comment.body/&gt;
 &lt;/div&gt;
 <em>&lt;!-- Comment Timestamp --&gt;</em>
 &lt;span class='comment-timestamp'&gt;
 &lt;data:comment.timestamp/&gt;
 &lt;/span&gt;
 <em>&lt;!-- Delete Comment Link --&gt;</em>
 &lt;b:if cond='data:comment.deleteUrl'&gt;
 &lt;a expr:href='data:comment.deleteUrl'&gt;Delete&lt;/a&gt;
 &lt;/b:if&gt;
 &lt;/div&gt;
 &lt;/b:loop&gt;
&lt;/b:if&gt;
</code></pre>
<h2>Page Navigation</h2>
<p>Older/Newer page links के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Pagination --&gt;</em>
&lt;div class='blog-pager'&gt;
 &lt;b:if cond='data:newerPageUrl'&gt;
 &lt;a expr:href='data:newerPageUrl' expr:title='data:newerPageTitle'&gt;
 Newer Posts
 &lt;/a&gt;
 &lt;/b:if&gt;
 &lt;b:if cond='data:olderPageUrl'&gt;
 &lt;a expr:href='data:olderPageUrl' expr:title='data:olderPageTitle'&gt;
 Older Posts
 &lt;/a&gt;
 &lt;/b:if&gt;
&lt;/div&gt;
</code></pre>
<h2>Profile Widget</h2>
<p>Author profile information के लिए:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Single Author Profile --&gt;</em>
&lt;b:if cond='!data:team'&gt;
 &lt;div class='profile-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 <em>&lt;!-- Author Photo --&gt;</em>
 &lt;b:if cond='data:photo'&gt;
 &lt;img expr:src='data:photo.url'
 expr:width='data:photo.width'
 expr:height='data:photo.height'
 expr:alt='data:photo.alt'/&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Display Name --&gt;</em>
 &lt;a expr:href='data:userUrl'&gt;
 &lt;data:displayname/&gt;
 &lt;/a&gt;
 <em>&lt;!-- Location --&gt;</em>
 &lt;p&gt;&lt;data:location/&gt;&lt;/p&gt;
 <em>&lt;!-- About Me --&gt;</em>
 &lt;p&gt;&lt;data:aboutme/&gt;&lt;/p&gt;
 &lt;/div&gt;
&lt;/b:if&gt;
<em>&lt;!-- Team Blog Profile --&gt;</em>
&lt;b:if cond='data:team'&gt;
 &lt;div class='team-profile'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;b:loop values='data:authors' var='author'&gt;
 &lt;a expr:href='data:author.userUrl'&gt;
 &lt;data:author.displayname/&gt;
 &lt;/a&gt;
 &lt;/b:loop&gt;
 &lt;/div&gt;
&lt;/b:if&gt;
</code></pre>
<h2>Labels Widget</h2>
<p>Blog labels display करने के लिए:knigulper+1</p>
<pre>xml<code><em>&lt;!-- Labels Widget --&gt;</em>
&lt;div class='labels-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;ul&gt;
 &lt;b:loop values='data:labels' var='label'&gt;
 &lt;li&gt;
 &lt;a expr:href='data:label.url'&gt;
 &lt;data:label.name/&gt; (&lt;data:label.count/&gt;)
 &lt;/a&gt;
 &lt;/li&gt;
 &lt;/b:loop&gt;
 &lt;/ul&gt;
&lt;/div&gt;
<em>&lt;!-- Related Posts by Label --&gt;</em>
&lt;script type='text/javascript'&gt;
var labelArray = [
 &lt;b:if cond='data:post.labels'&gt;
 &lt;b:loop values='data:post.labels' var='label'&gt;
 "&lt;data:label.name/&gt;"&lt;b:if cond='!data:label.isLast'&gt;,&lt;/b:if&gt;
 &lt;/b:loop&gt;
 &lt;/b:if&gt;
];
&lt;/script&gt;
</code></pre>
<h2>Archive Widget</h2>
<p>Archive links के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Archive Widget --&gt;</em>
&lt;div class='archive-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;b:if cond='data:style== "FLAT"'&gt;
 &lt;ul&gt;
 &lt;b:loop values='data:data' var='interval'&gt;
 &lt;li&gt;
 &lt;a expr:href='data:interval.url'&gt;
 &lt;data:interval.name/&gt; (&lt;data:interval.post-count/&gt;)
 &lt;/a&gt;
 &lt;/li&gt;
 &lt;/b:loop&gt;
 &lt;/ul&gt;
 &lt;/b:if&gt;
&lt;/div&gt;
</code></pre>
<h2>Picture Widget</h2>
<p>Image widget के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Picture Widget --&gt;</em>
&lt;div class='picture-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;img expr:src='data:sourceUrl'
 expr:width='data:width'
 expr:height='data:height'
 expr:alt='data:caption'/&gt;
 &lt;p&gt;&lt;data:caption/&gt;&lt;/p&gt;
&lt;/div&gt;
</code></pre>
<h2>Link List Widget</h2>
<p>Links की list के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Link List Widget --&gt;</em>
&lt;div class='link-list'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;ul&gt;
 &lt;b:loop values='data:links' var='link'&gt;
 &lt;li&gt;
 &lt;a expr:href='data:link.target'&gt;
 &lt;data:link.name/&gt;
 &lt;/a&gt;
 &lt;/li&gt;
 &lt;/b:loop&gt;
 &lt;/ul&gt;
&lt;/div&gt;
</code></pre>
<h2>Conditional Statements</h2>
<p>Conditions के साथ data objects का उपयोग:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Multiple Conditions --&gt;</em>
&lt;b:if cond='data:blog.pageType == "item" and data:post.allowComments'&gt;
 Show comments form
&lt;b:elseif cond='data:blog.pageType == "index"'/&gt;
 Show post summary
&lt;b:else/&gt;
 Show default content
&lt;/b:if&gt;
<em>&lt;!-- Ternary Operator --&gt;</em>
&lt;a expr:class='data:post.allowComments ? "comments-enabled" : "comments-disabled"'&gt;
<em>&lt;!-- NOT Operator --&gt;</em>
&lt;b:if cond='!data:post.allowComments'&gt;
 Comments are disabled
&lt;/b:if&gt;
<em>&lt;!-- IN Operator --&gt;</em>
&lt;b:if cond='data:blog.pageType in {"index", "archive"}'&gt;
 This is a listing page
&lt;/b:if&gt;
<em>&lt;!-- Mobile Check --&gt;</em>
&lt;meta expr:content='data:blog.isMobile ?
 "width=device-width,initial-scale=1.0" : "width=1100"'
 name='viewport'/&gt;
</code></pre>
<h2>Feed Links</h2>
<p>RSS/Atom feeds के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Blog Feed Links --&gt;</em>
&lt;b:loop values='data:feedLinks' var='feed'&gt;
 &lt;link expr:href='data:feed.url'
 expr:title='data:feed.name'
 expr:type='data:feed.mimeType'
 rel='alternate'/&gt;
&lt;/b:loop&gt;
<em>&lt;!-- Post-Specific Feed --&gt;</em>
&lt;b:loop values='data:post.feedLinks' var='feed'&gt;
 &lt;a expr:href='data:feed.url'&gt;
 Subscribe to &lt;data:feed.name/&gt;
 &lt;/a&gt;
&lt;/b:loop&gt;
</code></pre>
<h2>HTML/JavaScript Widget</h2>
<p>Simple widgets के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Text/HTML Widget --&gt;</em>
&lt;div class='html-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;data:content/&gt;
&lt;/div&gt;
</code></pre>
<h2>Advanced Examples</h2>
<p>Complex implementations:knigulper+1</p>
<pre>xml<code><em>&lt;!-- Post with Thumbnail --&gt;</em>
&lt;b:if cond='data:post.thumbnailUrl'&gt;
 &lt;img expr:src='data:post.thumbnailUrl' alt='Thumbnail'/&gt;
&lt;/b:if&gt;
<em>&lt;!-- First Image from Post --&gt;</em>
&lt;b:if cond='data:post.firstImageUrl'&gt;
 &lt;img expr:src='data:post.firstImageUrl' alt='Post Image'/&gt;
&lt;/b:if&gt;
<em>&lt;!-- Post Snippet --&gt;</em>
&lt;b:if cond='data:post.snippet'&gt;
 &lt;p&gt;&lt;data:post.snippet/&gt;&lt;/p&gt;
&lt;/b:if&gt;
<em>&lt;!-- String Concatenation --&gt;</em>
&lt;div expr:style='"max-width: " + (data:width + 10) + "px;"'&gt;
<em>&lt;!-- Date Header (shows once per day) --&gt;</em>
&lt;b:if cond='data:post.dateHeader'&gt;
 &lt;h2 class='date-header'&gt;
 &lt;data:post.dateHeader/&gt;
 &lt;/h2&gt;
&lt;/b:if&gt;
<em>&lt;!-- JSON-LD Structured Data --&gt;</em>
&lt;script type='application/ld+json'&gt;
{
 "@context": "https://schema.org",
 "@type": "BlogPosting",
 "headline": "&lt;data:post.title/&gt;",
 "datePublished": "&lt;data:post.timestampISO8601/&gt;",
 "author": {"name": "&lt;data:post.author/&gt;"},
 "url": "&lt;data:post.url/&gt;"
}
&lt;/script&gt;
</code></pre>
<h1>Blogger <code>data:</code> Objects के Code Examples</h1>
<p>Blogger templates में <code>data:</code> objects का उपयोग विभिन्न प्रकार की जानकारी display करने के लिए किया जाता है।google+1</p>
<h2>Global Data Objects (कहीं भी उपयोग करें)</h2>
<p>ये objects पूरे template में कहीं भी काम करते हैं:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Blog Title --&gt;</em>
&lt;h1&gt;&lt;data:blog.title/&gt;&lt;/h1&gt;
<em>&lt;!-- Blog URL --&gt;</em>
&lt;a expr:href='data:blog.url'&gt;Current Page&lt;/a&gt;
<em>&lt;!-- Homepage URL --&gt;</em>
&lt;a expr:href='data:blog.homepageUrl'&gt;Home&lt;/a&gt;
<em>&lt;!-- Page Title --&gt;</em>
&lt;title&gt;&lt;data:blog.pageTitle/&gt;&lt;/title&gt;
<em>&lt;!-- Page Type Check --&gt;</em>
&lt;b:if cond='data:blog.pageType == "item"'&gt;
 This is a single post page
&lt;/b:if&gt;
&lt;b:if cond='data:blog.pageType == "index"'&gt;
 This is homepage or archive
&lt;/b:if&gt;
<em>&lt;!-- Page Name --&gt;</em>
&lt;h2&gt;&lt;data:blog.pageName/&gt;&lt;/h2&gt;
<em>&lt;!-- Language Direction --&gt;</em>
&lt;body expr:dir='data:blog.languageDirection'&gt;
<em>&lt;!-- Encoding --&gt;</em>
&lt;meta expr:content='data:blog.encoding' http-equiv='Content-Type'/&gt;
<em>&lt;!-- Mobile Detection --&gt;</em>
&lt;b:if cond='data:blog.isMobile'&gt;
 Mobile device detected
&lt;/b:if&gt;
</code></pre>
<h2>Blog Post Data (Post Widget में)</h2>
<p>Individual posts के लिए data objects:compromath+2</p>
<pre>xml<code><em>&lt;!-- Loop through all posts --&gt;</em>
&lt;b:loop values='data:posts' var='post'&gt;
 <em>&lt;!-- Post ID --&gt;</em>
 &lt;div expr:id='"post-" + data:post.id'&gt;
 <em>&lt;!-- Post Title --&gt;</em>
 &lt;h2 class='post-title'&gt;
 &lt;a expr:href='data:post.url'&gt;&lt;data:post.title/&gt;&lt;/a&gt;
 &lt;/h2&gt;
 <em>&lt;!-- Post Body --&gt;</em>
 &lt;div class='post-body'&gt;
 &lt;data:post.body/&gt;
 &lt;/div&gt;
 <em>&lt;!-- Post Author --&gt;</em>
 &lt;span class='author'&gt;
 By &lt;data:post.author/&gt;
 &lt;/span&gt;
 <em>&lt;!-- Post Timestamp --&gt;</em>
 &lt;span class='timestamp'&gt;
 &lt;data:post.timestamp/&gt;
 &lt;/span&gt;
 <em>&lt;!-- Post URL --&gt;</em>
 &lt;a expr:href='data:post.url'&gt;Read More&lt;/a&gt;
 <em>&lt;!-- Post Labels --&gt;</em>
 &lt;b:if cond='data:post.labels'&gt;
 &lt;span class='labels'&gt;
 &lt;b:loop values='data:post.labels' var='label'&gt;
 &lt;a expr:href='data:label.url' rel='tag'&gt;
 &lt;data:label.name/&gt;
 &lt;/a&gt;
 &lt;b:if cond='!data:label.isLast'&gt;, &lt;/b:if&gt;
 &lt;/b:loop&gt;
 &lt;/span&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Comments Count --&gt;</em>
 &lt;b:if cond='data:post.allowComments'&gt;
 &lt;a expr:href='data:post.addCommentUrl'&gt;
 &lt;data:post.numComments/&gt; Comments
 &lt;/a&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Edit Post Link (admin only) --&gt;</em>
 &lt;a expr:href='data:post.editUrl'&gt;Edit&lt;/a&gt;
 <em>&lt;!-- Email Post --&gt;</em>
 &lt;a expr:href='data:post.emailPostUrl'&gt;Email This&lt;/a&gt;
 &lt;/div&gt;
&lt;/b:loop&gt;
</code></pre>
<h2>Comments Data</h2>
<p>Post के comments display करने के लिए:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Comments Loop --&gt;</em>
&lt;b:if cond='data:post.showComments'&gt;
 &lt;b:loop values='data:post.comments' var='comment'&gt;
 &lt;div expr:id='"comment-" + data:comment.id' class='comment'&gt;
 <em>&lt;!-- Comment Author --&gt;</em>
 &lt;b:if cond='data:comment.authorUrl'&gt;
 &lt;a expr:href='data:comment.authorUrl'&gt;
 &lt;data:comment.author/&gt;
 &lt;/a&gt;
 &lt;b:else/&gt;
 &lt;data:comment.author/&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Comment Body --&gt;</em>
 &lt;div class='comment-body'&gt;
 &lt;data:comment.body/&gt;
 &lt;/div&gt;
 <em>&lt;!-- Comment Timestamp --&gt;</em>
 &lt;span class='comment-timestamp'&gt;
 &lt;data:comment.timestamp/&gt;
 &lt;/span&gt;
 <em>&lt;!-- Delete Comment Link --&gt;</em>
 &lt;b:if cond='data:comment.deleteUrl'&gt;
 &lt;a expr:href='data:comment.deleteUrl'&gt;Delete&lt;/a&gt;
 &lt;/b:if&gt;
 &lt;/div&gt;
 &lt;/b:loop&gt;
&lt;/b:if&gt;
</code></pre>
<h2>Page Navigation</h2>
<p>Older/Newer page links के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Pagination --&gt;</em>
&lt;div class='blog-pager'&gt;
 &lt;b:if cond='data:newerPageUrl'&gt;
 &lt;a expr:href='data:newerPageUrl' expr:title='data:newerPageTitle'&gt;
 Newer Posts
 &lt;/a&gt;
 &lt;/b:if&gt;
 &lt;b:if cond='data:olderPageUrl'&gt;
 &lt;a expr:href='data:olderPageUrl' expr:title='data:olderPageTitle'&gt;
 Older Posts
 &lt;/a&gt;
 &lt;/b:if&gt;
&lt;/div&gt;
</code></pre>
<h2>Profile Widget</h2>
<p>Author profile information के लिए:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Single Author Profile --&gt;</em>
&lt;b:if cond='!data:team'&gt;
 &lt;div class='profile-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 <em>&lt;!-- Author Photo --&gt;</em>
 &lt;b:if cond='data:photo'&gt;
 &lt;img expr:src='data:photo.url'
 expr:width='data:photo.width'
 expr:height='data:photo.height'
 expr:alt='data:photo.alt'/&gt;
 &lt;/b:if&gt;
 <em>&lt;!-- Display Name --&gt;</em>
 &lt;a expr:href='data:userUrl'&gt;
 &lt;data:displayname/&gt;
 &lt;/a&gt;
 <em>&lt;!-- Location --&gt;</em>
 &lt;p&gt;&lt;data:location/&gt;&lt;/p&gt;
 <em>&lt;!-- About Me --&gt;</em>
 &lt;p&gt;&lt;data:aboutme/&gt;&lt;/p&gt;
 &lt;/div&gt;
&lt;/b:if&gt;
<em>&lt;!-- Team Blog Profile --&gt;</em>
&lt;b:if cond='data:team'&gt;
 &lt;div class='team-profile'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;b:loop values='data:authors' var='author'&gt;
 &lt;a expr:href='data:author.userUrl'&gt;
 &lt;data:author.displayname/&gt;
 &lt;/a&gt;
 &lt;/b:loop&gt;
 &lt;/div&gt;
&lt;/b:if&gt;
</code></pre>
<h2>Labels Widget</h2>
<p>Blog labels display करने के लिए:knigulper+1</p>
<pre>xml<code><em>&lt;!-- Labels Widget --&gt;</em>
&lt;div class='labels-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;ul&gt;
 &lt;b:loop values='data:labels' var='label'&gt;
 &lt;li&gt;
 &lt;a expr:href='data:label.url'&gt;
 &lt;data:label.name/&gt; (&lt;data:label.count/&gt;)
 &lt;/a&gt;
 &lt;/li&gt;
 &lt;/b:loop&gt;
 &lt;/ul&gt;
&lt;/div&gt;
<em>&lt;!-- Related Posts by Label --&gt;</em>
&lt;script type='text/javascript'&gt;
var labelArray = [
 &lt;b:if cond='data:post.labels'&gt;
 &lt;b:loop values='data:post.labels' var='label'&gt;
 "&lt;data:label.name/&gt;"&lt;b:if cond='!data:label.isLast'&gt;,&lt;/b:if&gt;
 &lt;/b:loop&gt;
 &lt;/b:if&gt;
];
&lt;/script&gt;
</code></pre>
<h2>Archive Widget</h2>
<p>Archive links के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Archive Widget --&gt;</em>
&lt;div class='archive-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;b:if cond='data:style== "FLAT"'&gt;
 &lt;ul&gt;
 &lt;b:loop values='data:data' var='interval'&gt;
 &lt;li&gt;
 &lt;a expr:href='data:interval.url'&gt;
 &lt;data:interval.name/&gt; (&lt;data:interval.post-count/&gt;)
 &lt;/a&gt;
 &lt;/li&gt;
 &lt;/b:loop&gt;
 &lt;/ul&gt;
 &lt;/b:if&gt;
&lt;/div&gt;
</code></pre>
<h2>Picture Widget</h2>
<p>Image widget के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Picture Widget --&gt;</em>
&lt;div class='picture-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;img expr:src='data:sourceUrl'
 expr:width='data:width'
 expr:height='data:height'
 expr:alt='data:caption'/&gt;
 &lt;p&gt;&lt;data:caption/&gt;&lt;/p&gt;
&lt;/div&gt;
</code></pre>
<h2>Link List Widget</h2>
<p>Links की list के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Link List Widget --&gt;</em>
&lt;div class='link-list'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;ul&gt;
 &lt;b:loop values='data:links' var='link'&gt;
 &lt;li&gt;
 &lt;a expr:href='data:link.target'&gt;
 &lt;data:link.name/&gt;
 &lt;/a&gt;
 &lt;/li&gt;
 &lt;/b:loop&gt;
 &lt;/ul&gt;
&lt;/div&gt;
</code></pre>
<h2>Conditional Statements</h2>
<p>Conditions के साथ data objects का उपयोग:sneeit+1</p>
<pre>xml<code><em>&lt;!-- Multiple Conditions --&gt;</em>
&lt;b:if cond='data:blog.pageType == "item" and data:post.allowComments'&gt;
 Show comments form
&lt;b:elseif cond='data:blog.pageType == "index"'/&gt;
 Show post summary
&lt;b:else/&gt;
 Show default content
&lt;/b:if&gt;
<em>&lt;!-- Ternary Operator --&gt;</em>
&lt;a expr:class='data:post.allowComments ? "comments-enabled" : "comments-disabled"'&gt;
<em>&lt;!-- NOT Operator --&gt;</em>
&lt;b:if cond='!data:post.allowComments'&gt;
 Comments are disabled
&lt;/b:if&gt;
<em>&lt;!-- IN Operator --&gt;</em>
&lt;b:if cond='data:blog.pageType in {"index", "archive"}'&gt;
 This is a listing page
&lt;/b:if&gt;
<em>&lt;!-- Mobile Check --&gt;</em>
&lt;meta expr:content='data:blog.isMobile ?
 "width=device-width,initial-scale=1.0" : "width=1100"'
 name='viewport'/&gt;
</code></pre>
<h2>Feed Links</h2>
<p>RSS/Atom feeds के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Blog Feed Links --&gt;</em>
&lt;b:loop values='data:feedLinks' var='feed'&gt;
 &lt;link expr:href='data:feed.url'
 expr:title='data:feed.name'
 expr:type='data:feed.mimeType'
 rel='alternate'/&gt;
&lt;/b:loop&gt;
<em>&lt;!-- Post-Specific Feed --&gt;</em>
&lt;b:loop values='data:post.feedLinks' var='feed'&gt;
 &lt;a expr:href='data:feed.url'&gt;
 Subscribe to &lt;data:feed.name/&gt;
 &lt;/a&gt;
&lt;/b:loop&gt;
</code></pre>
<h2>HTML/JavaScript Widget</h2>
<p>Simple widgets के लिए:<a href="https://support.google.com/blogger/answer/47270?hl=en" target="_blank" rel="noreferrer noopener nofollow">google</a></p>
<pre>xml<code><em>&lt;!-- Text/HTML Widget --&gt;</em>
&lt;div class='html-widget'&gt;
 &lt;h3&gt;&lt;data:title/&gt;&lt;/h3&gt;
 &lt;data:content/&gt;
&lt;/div&gt;
</code></pre>
<h2>Advanced Examples</h2>
<p>Complex implementations:knigulper+1</p>
<pre>xml<code><em>&lt;!-- Post with Thumbnail --&gt;</em>
&lt;b:if cond='data:post.thumbnailUrl'&gt;
 &lt;img expr:src='data:post.thumbnailUrl' alt='Thumbnail'/&gt;
&lt;/b:if&gt;
<em>&lt;!-- First Image from Post --&gt;</em>
&lt;b:if cond='data:post.firstImageUrl'&gt;
 &lt;img expr:src='data:post.firstImageUrl' alt='Post Image'/&gt;
&lt;/b:if&gt;
<em>&lt;!-- Post Snippet --&gt;</em>
&lt;b:if cond='data:post.snippet'&gt;
 &lt;p&gt;&lt;data:post.snippet/&gt;&lt;/p&gt;
&lt;/b:if&gt;
<em>&lt;!-- String Concatenation --&gt;</em>
&lt;div expr:style='"max-width: " + (data:width + 10) + "px;"'&gt;
<em>&lt;!-- Date Header (shows once per day) --&gt;</em>
&lt;b:if cond='data:post.dateHeader'&gt;
 &lt;h2 class='date-header'&gt;
 &lt;data:post.dateHeader/&gt;
 &lt;/h2&gt;
&lt;/b:if&gt;
<em>&lt;!-- JSON-LD Structured Data --&gt;</em>
&lt;script type='application/ld+json'&gt;
{
 "@context": "https://schema.org",
 "@type": "BlogPosting",
 "headline": "&lt;data:post.title/&gt;",
 "datePublished": "&lt;data:post.timestampISO8601/&gt;",
 "author": {"name": "&lt;data:post.author/&gt;"},
 "url": "&lt;data:post.url/&gt;"
}
&lt;/script&gt;
</code></pre>
</div>


## Native Blogger widget export reference

Before customizing native gadgets, consult [original v2 widget XML and section notes](widgets/README.md). The collection contains 20 native widget blocks with settings and includables, 13 section scaffolds and per-widget compatibility notes. Prefer these source patterns over browser-rendered HTML; preserve inherited runtime dependencies, reset sample settings and test legacy integrations separately.
