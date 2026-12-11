# SEO, performance, Tailwind, Iconify and security

## SEO

- Keep proper dynamic title via data:blog.pageTitle.
- Use a canonical URL based on verified current Blogger template support; avoid hardcoding ?m=1 or stripping query values indiscriminately.
- Default meta descriptions should use genuine authored snippets, not fabricated summaries.
- NewsArticle JSON-LD on actual article pages only, with headline, datePublished, dateModified, image if available, author and publisher only when trustworthy data exists.
- Use BreadcrumbList where hierarchy is real. Avoid hallucinated city/edition breadcrumbs.
- Test with Google's Rich Results Test and URL Inspection; JSON-LD parse success is not guarantee of eligibility.
- Do not claim custom /news-sitemap.xml or service-worker root paths can be installed on Blogger without external routing/CDN.
- Blogger's built-in sitemap/indexing and per-post search descriptions/settings are not equivalent to WordPress custom post SEO fields.

## Tailwind production

Use Tailwind CLI or bundler locally to compile only used classes. Copy resulting CSS into b:skin or a stable hosting endpoint. Tailwind Play CDN is not production-grade. Use a content scan over HTML/templates and safelist dynamic classes; verify generated CSS includes classes referenced in expression-controlled markup.

## Iconify

The iconify-icon web component can be loaded via authorized CDN or bundled self-hosted source. Avoid putting important navigation behind a JS-only icon: show readable labels/inline SVG fallbacks; respect CSP. Choose a consistent set such as Solar. Example UI markup:
~~~html
<iconify-icon icon="solar:menu-dots-bold" aria-hidden="true"></iconify-icon>
~~~

## Fonts

For Devanagari use Mukta or licensed equivalent. Prefer self-hosting WOFF2 when the theme can reference a stable asset host; Blogger XML alone does not upload WOFF2 to root. Use a stack fallback and font-display: swap. Carefully test line-height across Hindi long-form text.

## Speed

Limit hero/carousel scripts; lazy-load below-fold images, but not LCP hero. Width/height or aspect-ratio prevents CLS. Avoid blank placeholders hidden with opacity:0 unless an explicit reliable loader reveals them. Don't overfetch label feeds. Defer nonessential JS and cap animation duration, honor prefers-reduced-motion.

## Security

Never expose restricted API tokens. Validate/sanitize all third-party JSON fields. Build DOM with createElement/textContent and allowlist href protocols. No arbitrary remote script injection, URL-based HTML templating or unsafe eval. Protect mail/newsletter forms using an actual backend; a local JS form cannot send SMTP email securely. Evaluate AdSense compliance and cookie/consent requirements separately.

## Dark mode

CSS tokens and system preference first. LocalStorage may store user preference; early inline bootstrap only if necessary to prevent flash. Ensure icons, focus, hover and contrast work in both modes.

## Offline/PWA

A Blogger theme cannot by itself host /sw.js at origin scope or /manifest.webmanifest unless an external proxy or asset hosting strategy allows it. Treat PWA support as optional integration requiring deployment verification.