# Default widget customization blueprints

For any requested gadget follow this exact sequence:

1. Specify widget type and where user edits it in Layout.
2. Find whether data is global or widget-specific.
3. Insert named section with one native widget.
4. Back up and inspect an exported default theme containing the gadget.
5. Keep the existing main includable unless all native features are faithfully reimplemented.
6. Add optional custom styling/partial includables.
7. Test edit controls, empty data and mobile page.
8. Report whether the widget is native, observed v3, or feed-powered enhancement.

## Header

Type Header, commonly fields title and description. Use Header1. Change through Layout > Header. If image selected, text branding alone may not reflect the owner's setting; preserve the native image option.

## Blog

Type Blog, collection data:posts inside Blog. Under each post use title/url/body/labels, pager via olderPageUrl/newerPageUrl. Multiple alternative skins may be CSS-only. Overriding main must retain item page rendering, comments, admin editing, archive and pagination.

## PageList

Type PageList, use data:links and nested link.title / link.href in the PageList widget. Often includes selected-page state such as link.isCurrentPage in observed templates. Edit in Layout > Pages.

## LinkList

Type LinkList, use data:links and properties matching the exported version (name/target or title/href are not always identical to PageList). Edit in Layout > Link List. Best for social links and custom navigation.

## Label

Type Label, use data:labels and label.name, label.url, label.count (when available). Edit list/cloud and exclusions in Layout > Labels. For post-level labels use data:post.labels instead.

## PopularPosts

Type PopularPosts, has own data:posts collection, with title/url/thumb/snippet depending on settings. This is not the same scope as Blog1. Edit display period and card options in Layout.

## FeaturedPost

Type FeaturedPost, owner chooses article in Layout. Rendering data is gadget-scoped; check whether the selected post exists and image/snippet are available. Never invent a global featured post field.

## BlogArchive

Type BlogArchive, typically hierarchical date data. Preserve expand/collapse logic and locale-aware year/month names; do not assume its dataset is identical to normal posts.

## HTML/JavaScript

Type HTML. data:content contains an editor-provided fragment; convenient for ad snippets and ticker notes. It does not automatically have Blog posts data. Protect against unsafe scripts from untrusted third parties.

## Image

Type Image. Holds image URL, caption and optional link. Pixel sizes and field names depend on widget generation. Responsive CSS should not force intrinsic overflow.

## Profile

Type Profile; source is account/public profile settings. Respect author privacy and avatar fallback. Never fabricate bio.

## AdSense

Type AdSense or external HTML ad slot, depending on platform support. Consent and ad account must be configured; do not assume auto-monetization.

## Search

Type BlogSearch (where available), or simple GET /search?q= with input name q. Search suggestions require separately fetched content/endpoint.

## Stats

Type Stats. Exposes display-ready counter and options based on native gadget; cannot be used as universal analytics data store.

## ContactForm

Type ContactForm. Built-in functional form depends on Blogger feature support. Never replace with nonfunctional HTML and promise mail delivery.

## Footer, ticker, market and web stories

These are compositions, not new native Blogger widget types. For editable manual content use HTML/LinkList/Image. For label-driven dynamic stories use post feeds or dedicated Blog-scope markup. For market/live scores integrate external APIs, with fallbacks and transparent attribution. For a PDF use a post embed and remote file; Blogger does not provide an e-paper CMS.

## Widget inventory structure

For each new gadget document:
- Widget type / ID / section ID
- Exact data: expression and scope
- Default behavior to preserve
- Layout Editor settings
- Empty / missing data behavior
- Mobile UX / keyboard UX
- SEO and feed/API dependencies
- Test blog screenshot/URL
- Evidence status: official / observed / locally tested / live-tested

## Example: native configurable magazine layout skeleton

~~~xml
<header>
  <b:section id='headerArea' showaddelement='yes'>
    <b:widget id='Header1' type='Header'/>
  </b:section>
</header>
<nav>
  <b:section id='navArea' showaddelement='yes'>
    <b:widget id='PageList1' type='PageList'/>
  </b:section>
</nav>
<main>
  <b:section id='mainArea' showaddelement='no'>
    <b:widget id='Blog1' type='Blog'/>
  </b:section>
</main>
<aside>
  <b:section id='sideArea' showaddelement='yes'>
    <b:widget id='PopularPosts1' type='PopularPosts'/>
    <b:widget id='Label1' type='Label'/>
  </b:section>
</aside>
~~~

Fragment only: wrap in full Blogger XHTML structure and b:skin for installable XML.