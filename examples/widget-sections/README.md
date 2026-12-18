# Blogger widget section examples

A neutral starter with 20 Layout sections and 27 gadgets. No demo posts, sample images, or preset advertising or newsletter accounts.

- [Full theme XML](Blogger-20-Widget-Sections.xml)
- [Individual section snippets](../../sections/)
- [Optional widget script](widget-helpers.js)

Back up your existing theme and try the full XML on a disposable Blogger blog before using it live. For an existing theme, copy individual snippets outside other `b:section` tags and keep only one native Blog widget. Match your widget IDs before copying. The full theme already embeds the optional JS. Recent and Related require the blog's public feeds; Related looks for the native post label link. Ad, newsletter and custom HTML slots are blank until configured. The article slots are Layout regions, not automatic mid-article placement.

## Section index

- [layoutMedia](../../sections/01-layoutMedia.xml): Layout-only image upload.
- [siteBrand](../../sections/02-siteBrand.xml): Native header branding.
- [headerUtilities](../../sections/03-headerUtilities.xml): Search form plus admin-editable utility links.
- [primaryNavigation](../../sections/04-primaryNavigation.xml): Native menu links.
- [homeFeatured](../../sections/05-homeFeatured.xml): Native featured post on home.
- [beforeListing](../../sections/06-beforeListing.xml): Optional HTML slot above listing.
- [beforeArticle](../../sections/07-beforeArticle.xml): Optional HTML slot above article.
- [primaryContent](../../sections/08-primaryContent.xml): Native posts, pages, comments and pagination.
- [articleAdTop](../../sections/09-articleAdTop.xml): Optional article-page content; separate from native post body.
- [articleAdMiddle](../../sections/10-articleAdMiddle.xml): Optional article-page content; use a real post marker for mid-body insertion.
- [articleRelated](../../sections/11-articleRelated.xml): Related feed with same-origin links and no self-link.
- [articleAdBottom](../../sections/12-articleAdBottom.xml): Two independent optional HTML gadgets.
- [afterListing](../../sections/13-afterListing.xml): Optional HTML slot below listing.
- [sidebarDiscovery](../../sections/14-sidebarDiscovery.xml): Popular posts, two label gadgets, archive and recent posts.
- [sidebarSticky](../../sections/15-sidebarSticky.xml): Optional sidebar gadget; sticky positioning is yours to style.
- [footerAbout](../../sections/16-footerAbout.xml): Editable about content.
- [footerLinks](../../sections/17-footerLinks.xml): Native footer links.
- [footerSocial](../../sections/18-footerSocial.xml): Admin-editable social links.
- [footerNewsletter](../../sections/19-footerNewsletter.xml): Blank slot for your own email provider embed; no fake subscription.
- [footerMeta](../../sections/20-footerMeta.xml): Neutral site-name footer plus optional custom utility markup.

Local XML and widget structure checks passed; the optional script was tested on fixture data. Live Blogger installation was not tested.
