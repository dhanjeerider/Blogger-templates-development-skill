# Data scope and template generation

A Blogger page is a composition of global data and widget-specific data. Scope bugs cause empty headings, blank cards and silently missing content.

## Global properties (official)

- data:blog.title: blog title.
- data:blog.pageTitle: current page title.
- data:blog.url: current URL.
- data:blog.homepageUrl: homepage URL.
- data:blog.pageType: index, archive, item, static_page (types depend on template/page).
- data:blog.languageDirection: ltr/rtl.
- data:blog.feedLinks: feed link list.
- data:blog.encoding: document encoding.

## Blog widget (official older guide)

- data:posts: posts visible on current listing (not every post in database).
- data:olderPageUrl, data:newerPageUrl, plus corresponding titles.
- Post object fields include title, url, body, timestamp, author, labels, numComments and comment-related structures.
- Post label fields include name, url and at times isLast.

## Nested contexts

~~~xml
<b:loop values='data:posts' var='p'>
  <b:include name='postCard' data='p'/>
</b:loop>
<b:includable id='postCard' var='post'>
  <a expr:href='data:post.url'><data:post.title/></a>
  <b:loop values='data:post.labels' var='topic'>
    <a expr:href='data:topic.url'><data:topic.name/></a>
  </b:loop>
</b:includable>
~~~

Here post is an includable argument, not a global. topic exists only inside its loop. At a different widget, data:posts may represent popular posts rather than main Blog posts.

## Newer template generations

Common v3 constructs include data:view.isHomepage, data:view.isPost, data:view.isPage, data:post.featuredImage and resizeImage(...). These are observed in modern templates, but the older official help list is not exhaustive. Confirm with an exported native v3 theme and a real test blog.

## Global versus HTML gadget

An HTML/JavaScript gadget can render data:content (gadget content) but cannot reach Blog widget's data:posts merely by copying a Blog loop. For category AJAX sections use a feed/API or move the section into the Blog widget's scope.

## Posts from a label

Public endpoint: /feeds/posts/default/-/Technology?alt=json (URL-encode label; behavior may depend on public feed settings). Feed may be disabled; JSONP may exist in legacy setups but is not recommended. Alternative: Google Blogger API v3 using a browser-exposable restricted API key for public read; server-side proxy for secrets/rate controls. API returns different JSON shape than XML template data.

## Testing scope

Use a real post with title, image, multiple labels, comments, updated time and short/long body. Test empty fields and no-post pages. Compare Blogger-generated HTML with expected data; do not infer scope success solely from XML parse.