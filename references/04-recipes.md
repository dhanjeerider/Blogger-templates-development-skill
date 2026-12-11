# Copyable dynamic recipes and architecture

These examples are fragments intended for the proper widget context, not installable themes.

## Dynamic post card (inside Blog widget)

~~~xml
<b:includable id='newsCard' var='post'>
  <article class='news-card'>
    <a expr:href='data:post.url'>
      <h2><data:post.title/></h2>
    </a>
    <b:if cond='data:post.labels'>
      <b:loop values='data:post.labels' var='topic'>
        <a expr:href='data:topic.url'><data:topic.name/></a>
      </b:loop>
    </b:if>
  </article>
</b:includable>
~~~

To display, inside the same Blog widget:

~~~xml
<b:loop values='data:posts' var='p'>
  <b:include name='newsCard' data='p'/>
</b:loop>
~~~

Do not replace all built-in Blog includables with this alone; preserve item page, pager, comments and share logic.

## Label widget as navigation

~~~xml
<b:includable id='main'>
  <nav aria-label='Categories'>
    <b:loop values='data:labels' var='label'>
      <a expr:href='data:label.url'><data:label.name/></a>
    </b:loop>
  </nav>
</b:includable>
~~~

## Blog native pager

~~~xml
<nav class='pager' aria-label='Page navigation'>
  <b:if cond='data:newerPageUrl'>
    <a expr:href='data:newerPageUrl'>Newer</a>
  </b:if>
  <b:if cond='data:olderPageUrl'>
    <a expr:href='data:olderPageUrl'>Older</a>
  </b:if>
</nav>
~~~

## No-JS search

~~~xml
<form action='/search' method='get' role='search'>
  <label for='siteQuery'>Search</label>
  <input id='siteQuery' name='q' type='search' required='required'/>
  <button type='submit'>Search</button>
</form>
~~~

Use full home-based paths for custom domains and avoid duplicating query parameters. Search pagination differs from label and home search.

## Edit-friendly announcement

~~~xml
<b:section id='ticker' showaddelement='yes' maxwidgets='1'>
  <b:widget id='HTML1' type='HTML' title='Breaking News'/>
</b:section>
~~~

The author can edit the HTML widget's content. This alone does not pull latest posts. For automatic ticker use Blog scope or a separately fetched feed and clearly distinguish that from the manual gadget.

## Article navigation via headings

A small JS enhancement can read article headings and create TOC anchors. Trigger only on post page; guarantee id uniqueness, avoid injecting untrusted HTML, skip empty headings, and ensure sticky offsets.

## Dynamic latest-by-label feed

~~~js
const label = "Bihar";
const url = new URL("/feeds/posts/default/-/" + encodeURIComponent(label), location.origin);
url.searchParams.set("alt", "json");
url.searchParams.set("max-results", "6");
fetch(url).then(async response => {
  if (!response.ok) throw new Error("Feed unavailable");
  return response.json();
}).then(data => {
  const entries = data.feed?.entry || [];
  const output = document.querySelector("[data-label-feed]");
  if (!output) return;
  output.replaceChildren(...entries.map(entry => {
    const a = document.createElement("a");
    a.href = entry.link?.find(x => x.rel === "alternate")?.href || "#";
    a.textContent = entry.title?.$t || "Untitled";
    return a;
  }));
}).catch(() => {});
~~~

Requires public blog feeds and CORS compatibility. Handle errors/empty states and never insert unsanitized entry HTML. Some Blogger feed configurations do not support client access; do not promise universal support.

## Multi-layout magazine

Use one shared postCard includable and different CSS layouts (feature, grid, numbered, overlay) rather than 5 duplicated post parsers. If rendering categories via feeds, keep a single fetch/cache helper and 5 CSS wrapper variants. Accessibility first: overlay labels readable, keyboard visible.

## Native extras vs enhanced extras

Native: Header, LinkList, PageList, Labels, Blog, PopularPosts, BlogArchive, HTML gadgets.
Enhanced: reading time, reactions (localStorage only unless backend), save for later (localStorage), web stories (post labels/JSON), TTS (Web Speech API), related posts (feed/JS), live score (external API).
Blogger does not provide persistent cross-device reactions or newsroom custom post types by itself.