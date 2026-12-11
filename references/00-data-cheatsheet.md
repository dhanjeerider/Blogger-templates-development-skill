# What comes from where — quick finder

This is the primary answer to "kis cheez se kya aata hai?"

| UI content | Use | Scope / caveat |
|---|---|---|
| Blog/site name | data:blog.title | Global |
| Home URL | data:blog.homepageUrl | Global |
| Current page title | data:blog.pageTitle | Global |
| Current page URL | data:blog.url | Global |
| Page type | data:blog.pageType | Global: index/item/static_page/archive and cases |
| Direction | data:blog.languageDirection | Global |
| Widget title | data:title | Widget |
| Header tagline | data:description | Header widget |
| Posts collection | data:posts | Blog widget |
| Post title | data:post.title | Blog post loop/includable |
| Link for post | data:post.url | Blog post loop/includable |
| Post HTML | data:post.body | Blog post loop/includable; trusted site author HTML only |
| Post summary | data:post.snippet | Availability varies by template generation; verify |
| Post labels list | data:post.labels | Blog post loop |
| Label name/url | data:label.name / data:label.url | Inside post labels/Labels loop |
| Post author name | data:post.author | Blog widget; field shape varies by version |
| Publish date | data:post.timestamp | Blog widget classic, formatting varies |
| Comment total | data:post.numComments | Blog widget; check installed template schema |
| Previous page | data:newerPageUrl | Blog widget |
| Next older page | data:olderPageUrl | Blog widget |
| Header text | data:title / data:description | Header widget |
| Pages list | data:links, link.title, link.href | PageList widget; inspect v3 widget data |
| Custom navigation links | data:links and link.target | LinkList widget; verify exact version |
| Category index | data:labels, label.name, label.url, label.count | Label widget |
| Popular posts | data:posts, data:post.title/url | PopularPosts gadget, own collection |
| Archive tree | data:data, archive data hierarchy | BlogArchive gadget; varies style/version |
| Image source | data:sourceUrl or data:photo.url | Image widget, widget version dependent |
| HTML block body | data:content | HTML gadget, not a post |
| Site theme colors | $variable in b:skin | Theme designer |
| Latest post by label | Blogger public feed or API | Not native data:posts outside Blog widget |
| True live score/weather/gold | Third-party service | Not supplied by Blogger |
| Podcast/e-paper/gallery records | Labels + post bodies + external assets | Not native custom post types |

## Minimal dynamic expressions

~~~xml
<a expr:href='data:blog.homepageUrl'><data:blog.title/></a>
<b:if cond='data:blog.pageType == "item"'>
  <h1><data:blog.pageTitle/></h1>
<b:else/>
  <h2><data:blog.pageTitle/></h2>
</b:if>
~~~

Inside Blog widget:

~~~xml
<b:loop values='data:posts' var='post'>
  <article>
    <h2><a expr:href='data:post.url'><data:post.title/></a></h2>
    <b:loop values='data:post.labels' var='label'>
      <a expr:href='data:label.url'><data:label.name/></a>
    </b:loop>
  </article>
</b:loop>
~~~

## Scope anti-patterns

- Wrong: referencing data:post.title in arbitrary Header widget.
- Wrong: expecting data:posts inside a plain HTML/JavaScript gadget.
- Wrong: using a page-level feed endpoint to bypass Blogger pagination and calling it native.
- Wrong: copying all WB Themes data paths as officially supported. WB Themes explicitly mixes official, advanced and undocumented paths.
- Right: identify current b:widget type, its own dataset and version; verify in a copied default theme.

## Expression distinction

- <data:blog.title/> displays text.
- expr:href='data:blog.homepageUrl' generates a dynamic HTML attribute.
- <b:eval expr='...'/> evaluates an expression.
- <b:if cond='...'/> controls rendering.
- <b:loop values='...' var='...'> iterates data.
- <b:include name='...' data='...'> passes an object to a reusable fragment.
- <b:skin> declares theme CSS and Theme Designer variables.

## References

https://support.google.com/blogger/answer/47270
https://support.google.com/blogger/answer/46995
https://wbthemes.com/blogger-template-knowledge/