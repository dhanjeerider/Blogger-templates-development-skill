# Native Blogger widget v2 reference

Original fragments from supplied Layout v3 XML export. Copy into a section, not as a standalone document. Preserve inherited Blogger includes and runtime scripts; reset example settings and IDs before reuse. Extracted from the original export; live behavior not independently tested.

## ContactForm

[Original XML](ContactForm.xml) — 2 local includables: main, content.

Preserve instance IDs and native submission; test email delivery.

Inherited include names: widget-title.

## TextList

[Original XML](TextList.xml) — 2 local includables: main, content.

Use data:items and sorting settings.

Inherited include names: widget-title.

## Translate

[Original XML](Translate.xml) — 2 local includables: main, content.

Fixed container and callback; avoid duplicate instances.

Inherited include names: widget-title.

## Subscribe

[Original XML](Subscribe.xml) — 3 local includables: main, content, feeds.

Legacy Yahoo/Netvibes and toggle script; verify or replace with direct feed.

Inherited include names: widget-title.

## BlogList

[Original XML](BlogList.xml) — 2 local includables: main, content.

Test configured blog list and native lazy loading/show-all.

Inherited include names: widget-title.

## Stats

[Original XML](Stats.xml) — 2 local includables: main, content.

Native AJAX and Google Charts dependency.

Inherited include names: widget-title.

## PopularPosts

[Original XML](PopularPosts.xml) — 1 local includables: main.

Inherited snippetedPosts, thumbnail and snippet settings.

Inherited include names: widget-title, snippetedPosts.

## Text

[Original XML](Text.xml) — 1 local includables: main.

Layout editable data:content.

Inherited include names: widget-title.

## LinkList

[Original XML](LinkList.xml) — 2 local includables: main, content.

Use link.target and link.name; validate URLs.

Inherited include names: widget-title.

## PageList

[Original XML](PageList.xml) — 6 local includables: main, content, overflowButton, overflowablePageList, pageLink, pageList.

Use link.href/title; replace source blog pageListJson; overflow helpers are inherited.

Inherited include names: widget-title, verticalMoreIcon.

## Label

[Original XML](Label.xml) — 4 local includables: main, cloud, content, list.

List/cloud modes and frequency counts.

Inherited include names: widget-title.

## Image

[Original XML](Image.xml) — 3 local includables: main, content, shrinkToFitStyle.

Responsive sourceSet, alt, caption and shrink-to-fit; replace sample image.

Inherited include names: widget-title.

## Followers

[Original XML](Followers.xml) — 1 local includables: main.

Native codeSnippet iframe and quickedit; test external runtime.

Inherited include names: quickedit.

## BlogArchive

[Original XML](BlogArchive.xml) — 6 local includables: main, content, flat, hierarchy, interval, posts.

Recursive hierarchy and flat/menu modes.

Inherited include names: widget-title.

## Header

[Original XML](Header.xml) — 6 local includables: main, behindImageStyle, description, image, shrinkToFitStyle, title.

Image placement and responsiveImage helpers; adapt H1 for single post.

Inherited include names: responsiveImageStyle, responsiveImage.

## Profile

[Original XML](Profile.xml) — 14 local includables: main, authorProfileImage, content, defaultProfileImage, profileImage, teamProfile, teamProfileLink, userLocation, userProfile, userProfileData, userProfileImage, userProfileInfo, userProfileText, viewProfileLink.

Individual/team profile and avatar fallback.

Inherited include names: widget-title.

## HTML

[Original XML](HTML.xml) — 1 local includables: main.

Trusted publisher HTML only.

Inherited include names: widget-title.

## BlogSearch

[Original XML](BlogSearch.xml) — 4 local includables: main, content, searchForm, searchSubmit.

Native searchUrl, q and URL parameters.

Inherited include names: widget-title, urlParamsAsFormInput.

## FeaturedPost

[Original XML](FeaturedPost.xml) — 1 local includables: main.

Inherited snippetedPosts and selected/latest settings.

Inherited include names: widget-title, snippetedPosts.

## Blog

[Original XML](Blog.xml) — 34 local includables: main, aboutPostAuthor, addComments, commentAuthorAvatar, commentDeleteIcon, commentForm, commentFormIframeSrc, commentItem, commentList, commentPicker, comments, commentsTitle, feedLinks, feedLinksBody, homePageLink, iframeComments, inlineAd, nextPageLink, post, postBody, postBodySnippet, postCommentsAndAd, postCommentsLink, postFooter, postFooterAuthorProfile, postHeader, postMeta, postPagination, postTitle, previousPageLink, threadedCommentForm, threadedCommentJs, threadedComments, tooltipCss.

Preserve comments, pagination, metadata, native bylines, ads and sharing dependencies. Original postBodySnippet renders full body, title is H3, iframeComments is obsolete G+ stub.

Inherited include names: defaultAdUnit, headerByline, postJumpLink, commentsLink, footerBylines, postMetadataJSON, manageComments.

## Sections

13 source section scaffolds in [sections/](../sections/README.md) retain attributes and compact widget declarations. Replace declarations with full widget blocks as needed. Unique IDs, only widget children, showaddelement=yes, no maxwidgets limit specified. Do not copy generated browser HTML, iframe tokens or runtime charts into XML.
