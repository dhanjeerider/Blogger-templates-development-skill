# Blogger XML template language

## Required core

An XML declaration, XHTML markup, Blogger namespace declarations, head containing b:skin, body containing layout b:sections and widgets. XML validation is a preliminary check, not a Blogger compiler.

~~~xml
<?xml version='1.0' encoding='UTF-8'?>
<!DOCTYPE html>
<html xmlns='http://www.w3.org/1999/xhtml'
      xmlns:b='http://www.google.com/2005/gml/b'
      xmlns:data='http://www.google.com/2005/gml/data'
      xmlns:expr='http://www.google.com/2005/gml/expr'>
  <head>
    <title><data:blog.pageTitle/></title>
    <b:skin><![CDATA[
      body { margin: 0; font-family: sans-serif; }
    ]]></b:skin>
  </head>
  <body>
    <b:section id='main' showaddelement='yes'>
      <b:widget id='Blog1' type='Blog' locked='true'/>
    </b:section>
  </body>
</html>
~~~

## Core tags, purpose, pattern

| Tag | Role | Correct placement |
|---|---|---|
| b:section | Editable layout region | Body; widget direct children only |
| b:widget | A built-in gadget | Direct child of section |
| b:includable | Defined fragment | Inside expanded widget |
| b:include | Execute named fragment | Same widget |
| b:loop | Repeat an iterable | Scope with list available |
| b:if | Conditional | Anywhere Blogger XML template allows |
| b:elseif | Secondary branch | Self-closing, inside b:if |
| b:else | Fallback branch | Self-closing, inside b:if |
| b:switch | Multi-value branching | With b:case/b:default |
| b:case | Switch match | Self-closing |
| b:default | Switch fallback | Self-closing |
| b:eval | Compute expression | Text position |
| b:with | Scope temporary alias | Encloses children |
| b:skin | Theme CSS/Variables | Head |
| data:* | Display data | Valid data scope |
| expr:* | Dynamic attribute | On HTML element |

## Reusable includable

~~~xml
<b:widget id='Blog1' type='Blog'>
  <b:includable id='main'>
    <b:loop values='data:posts' var='p'>
      <b:include name='postCard' data='p'/>
    </b:loop>
  </b:includable>
  <b:includable id='postCard' var='post'>
    <h2><a expr:href='data:post.url'><data:post.title/></a></h2>
  </b:includable>
</b:widget>
~~~

The above is an educational fragment; replacing Blog main alone can remove default comments, pagination, item-page behavior and admin UI.

## Branches

~~~xml
<b:if cond='data:blog.pageType == "item"'>
  <div>Article</div>
<b:elseif cond='data:blog.pageType == "static_page"'/>
  <div>Page</div>
<b:else/>
  <div>Index</div>
</b:if>
~~~

~~~xml
<b:switch var='data:blog.pageType'>
  <b:case value='item'/>
    <div>Article</div>
  <b:case value='static_page'/>
    <div>Page</div>
  <b:default/>
    <div>Listing</div>
</b:switch>
~~~

## Escaping and values

XML attribute text must encode literal & as &amp;, < as &lt;, and quote characters consistently. Use text operators such as and/or when supported, but maintain correct XML escaping. Embedded script in CDATA prevents parser breakage; JS still must be valid. The XML linter cannot establish expression support by Blogger's actual rendering engine.

## Sections and IDs

A section can only contain widget elements, not surrounding raw HTML. Wrap sections in divs for style.

~~~xml
<div class='sidebar'>
  <b:section id='sidebar' maxwidgets='10' showaddelement='yes'>
    <b:widget id='PopularPosts1' type='PopularPosts' title='Trending'/>
  </b:section>
</div>
~~~

Use alphanumeric IDs. A widget must have a valid type, and fully authored custom content must include its own main includable. Blogger may rewrite widget markup when saving from the Theme editor: round-trip verify.

## Confidence

Google official: b:section/widget, include/loop/if/switch/eval/with, basic globals. Later v3 features (b:tag, b:attr, operators like resizeImage) are commonly observed but need validation against actual running Blogger templates.