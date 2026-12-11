# Advanced layout v3 tags, functions and data objects

These are widely observed in exported Blogger layout version 3 themes. Google's older public widget-tag help does not document all of them. VERIFY their behavior in a real live Blogger test theme before selling as universal support.

## Fast mapping

| Goal | Modern pattern | Reliability |
|---|---|---|
| Homepage only | data:view.isHomepage | Observed in v3 |
| Post page only | data:view.isPost | Observed in v3 |
| Static page only | data:view.isPage | Observed in v3 |
| Any single item | data:view.isSingleItem | Observed in v3 |
| Multiple posts | data:view.isMultipleItems | Observed in v3 |
| Featured post image | data:post.featuredImage | Observed |
| Resize post image | resizeImage(data:post.featuredImage, 640, "16:9") | Observed |
| Date in ISO8601 | data:post.date.iso8601 | Observed |
| Date format | format(data:post.date, "MMM d, yyyy") | Observed |
| Short post excerpt | data:post.snippets.short | Observed v2 widget |
| Append class to an element | b:class | Observed |
| Set an HTML attribute conditionally | b:attr | Observed |
| Dynamic tag name | b:tag with expr:name | Observed |
| Translate display message | b:message | Observed |
| Global default includables | b:defaultmarkups | Observed |
| Read skin variables | data:skin.vars.* | Observed |
| Read widget collection | data:widgets | Observed |

## b:class — conditional classes

~~~xml
<div class='story-card'>
  <b:class cond='data:view.isPost' name='is-article'/>
  <b:class cond='data:view.isHomepage' name='is-home'/>
  <data:blog.title/>
</div>
~~~

Adds classes without replacing those already present. It is not a CSS utility library; it mutates rendered HTML.

## b:attr — conditional or computed attribute

~~~xml
<a>
  <b:attr cond='data:blog.homepageUrl' expr:value='data:blog.homepageUrl' name='href'/>
  <data:blog.title/>
</a>
~~~

Avoid empty or malformed attribute names. It applies to the enclosing element. Verify behavior in target layout version.

## b:tag — dynamic HTML tag name

~~~xml
<b:tag class='site-title' expr:name='data:view.isHomepage ? "h1" : "h2"'>
  <data:blog.title/>
</b:tag>
~~~

Do not use b:tag to synthesize executable Blogger b:* instructions.

## b:message and b:param

Message-tag patterns vary by template and message key. Read localized message catalogs and exported Blogger templates before relying on them. Do not invent data:messages property names.

## Functions and operators

Observed in modern templates: resizeImage, sourceSet, snippet, format, path, params, appendParams and fragment. Function signatures depend on value type; check the source before using. Different versions of widget data may expose snippets.short versus snippet.

~~~xml
<b:if cond='data:post.featuredImage'>
  <img expr:alt='data:post.title' expr:src='resizeImage(data:post.featuredImage, 640, "16:9")' loading='lazy' width='640' height='360'/>
</b:if>
~~~

Use image resizing only when the image provider and value type support it. External URLs can require a fallback.

## Advanced pitfalls

- Escaped expressions inside XML attribute values are still XML attributes: encode literal ampersands and angle brackets.
- Default markup overrides may affect all widgets of a type, not just one instance; scope changes intentionally.
- b:class immediately inside a main includable can modify the widget wrapper in certain layout versions.
- Using an undefined property in an expression may yield empty output or an evaluation error, not merely false.
- Unrecognized b: instructions sometimes save but fail only at render time.
- Dynamic SEO should use escaped text, not raw post body.
- Widget v1/v2/v3 terminology varies across documentation; exported XML is the ultimate compatibility test.

## Sources

https://blogger.fineshop.app/docs/theme-xml/tags/attributes
https://blogger.fineshop.app/docs/theme-xml/tags/dynamic-tags
https://blogger.fineshop.app/docs/theme-xml/expressions/functions
https://blogger.fineshop.app/docs/theme-xml/widget-types
https://support.google.com/blogger/answer/46995