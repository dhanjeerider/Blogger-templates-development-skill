# Default Blogger gadget catalog — what outputs what

Blogger Layout > Add a Gadget provides most supported gadgets; exact names/types depend on Blogger account/theme/version. Always inspect the exported native XML before fully overriding unfamiliar data structures.

| Gadget UI | Typical type | Dynamic content | Author editing surface | Notes |
|---|---|---|---|---|
| Blog Posts | Blog | posts, post title/body/URL/labels/comments, pager | Layout > Blog Posts, Posts settings | Core widget; preserve comments and pager |
| Header | Header | title, description, header image settings | Layout > Header | Often may use image instead of title |
| Pages | PageList | page links (link.title/link.href) | Layout > Pages | Can include custom links based on settings |
| Link List | LinkList | editable list of links | Layout > Link List | Good for menu and socials |
| Labels | Label | labels and URL/count | Layout > Labels | List vs cloud choices differ |
| Popular Posts | PopularPosts | separate posts collection, titles, thumbnails | Layout > Popular Posts | Has own range and data scope |
| Featured Post | FeaturedPost | selected post data | Layout > Featured Post | Version-specific fields; verify |
| Blog Archive | BlogArchive | archive hierarchy, links | Layout > Blog Archive | Hierarchy vs flat data differs |
| HTML/JavaScript | HTML | title/content HTML fragment | Layout > HTML/JavaScript | Does not inherit Blog post data |
| Image | Image | image URL, link, caption | Layout > Image | data source fields vary |
| AdSense | AdSense | widget settings and ad integration | Layout > AdSense | Policy and approval apply |
| Search This Blog | BlogSearch | search widget/form | Layout > Search | Native Blogger search can also use form |
| Profile | Profile | author/profile data | Layout > Profile | Privacy settings matter |
| Blog Stats | Stats | view counter | Layout > Blog Stats | Counter limitations |
| Contact Form | ContactForm | visitor contact widget | Layout > Contact Form | Use native widget rather than counterfeit forms |
| Text | Text | title, content | Layout > Text | Legacy gadget, may not appear |
| Feed | Feed | feed title and items | Layout > Feed | External feed restrictions |
| Logo | Logo | badge image | Layout > Blogger Logo | Not suitable as site brand |
| Attribution | Attribution | attribution text | Layout > Attribution | Respect platform rules |

## Typical native gadget patterns

Header widget:

~~~xml
<b:section id='siteheader' maxwidgets='1' showaddelement='yes'>
  <b:widget id='Header1' title='Brand' type='Header'/>
</b:section>
~~~

Editable navigation:

~~~xml
<b:section id='navigation' showaddelement='yes' maxwidgets='2'>
  <b:widget id='PageList1' title='Pages' type='PageList'/>
  <b:widget id='LinkList1' title='Quick Links' type='LinkList'/>
</b:section>
~~~

Sidebar:

~~~xml
<b:section id='sidebar' showaddelement='yes'>
  <b:widget id='PopularPosts1' title='Trending' type='PopularPosts'/>
  <b:widget id='Label1' title='Topics' type='Label'/>
  <b:widget id='BlogArchive1' title='Archives' type='BlogArchive'/>
</b:section>
~~~

## Detailed recipes

### PageList menu scoped inside PageList widget

~~~xml
<b:includable id='main'>
  <nav aria-label='Pages'>
    <b:loop values='data:links' var='link'>
      <a expr:href='data:link.href'><data:link.title/></a>
    </b:loop>
  </nav>
</b:includable>
~~~

### LinkList menu

LinkList similarly exposes a links collection; the precise link URL/name property combination differs across widget generations. Use a native LinkList export as the authoritative source. Never claim link.href and link.target interchangeable without testing.

### Labels widget

~~~xml
<b:includable id='main'>
  <b:if cond='data:title != ""'><h2><data:title/></h2></b:if>
  <ul>
    <b:loop values='data:labels' var='label'>
      <li><a expr:href='data:label.url'><data:label.name/></a></li>
    </b:loop>
  </ul>
</b:includable>
~~~

### HTML widget

~~~xml
<b:widget id='HTML1' type='HTML' title='Custom notice'>
  <b:includable id='main'>
    <b:if cond='data:title != ""'><h2><data:title/></h2></b:if>
    <div class='widget-content'><data:content/></div>
  </b:includable>
</b:widget>
~~~

Native gadget behavior, allowed markup and HTML output should be verified after Blogger saves and regenerates code. 

## Dedicated magazine gadget strategy

Header1 brand; PageList1 main nav; LinkList1 social; HTML1 breaking notice; Blog1 main posts; PopularPosts1 trending; Label1 categories; BlogArchive1 archive; HTML2 ad; HTML3 market widget; HTML4 podcast embed. Extra label-specific post feeds require client data access, not magic layout fields.

## Maintenance guardrail

When overriding the main includable for Blog or PopularPosts you take responsibility for native display behavior. Prefer targeted CSS and extra b:includable overrides over replacing the entire built-in markup unless you copy and understand the current native implementation.