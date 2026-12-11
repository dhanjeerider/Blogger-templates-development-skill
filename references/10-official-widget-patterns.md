# Official Blogger widget patterns

Source: https://support.google.com/blogger/answer/46995?hl=en#zippy=%2Cincludes-binclude

## Conditional include and data passing

```xml
<b:loop values='data:posts' var='entry' index='i'>
  <b:include name='card' data='entry' cond='data:i &lt; 5'/>
</b:loop>
```

Define card in the same widget with var='post'. The passed entry becomes data:post inside that includable. The condition limits rendering, not database retrieval.

## Numeric range and index

```xml
<b:loop values='1 to 3' var='n' index='i'>
  <span><data:n/></span>
</b:loop>
```

Ranges include both endpoints; index starts at zero. Descending ranges also work.

## Membership and boolean logic

```xml
<b:if cond='data:blog.pageType in {"item", "static_page"}'>
  <span>Single content</span>
</b:if>
```

Use and/or, ==, !=, comparisons and contains/in where appropriate. Encode XML-sensitive characters.

## Computed attribute and alias

```xml
<b:with var='destination' value='data:blog.homepageUrl + "feeds/posts/default"'>
  <a expr:href='data:destination'>Feed</a>
</b:with>
```

The alias exists only inside b:with. expr: sets an attribute; b:eval outputs an evaluated value. A ternary chooses between two values.

## Native PageList

The official example exposes data:links, link.href, link.title, link.isCurrentPage, data:mobile and data:widget.instanceId. Preserve native current-page state and mobile behavior when customizing. Inspect the target widget version before using inherited quickedit.

## Design contract

All examples are functional markup patterns, not mandatory UI. Apply the user's design prompt independently.

## Pending community reference

https://webxanupam.blogspot.com/search/label/Blogger%20Development?m=1

The category page and its desktop URL were inaccessible during review; search returned no indexed results. Do not claim its articles were reviewed or treat them as verified sources until retrieved.
