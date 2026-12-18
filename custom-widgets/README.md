# Optional custom widgets

Read the actual snippet before integration. These are user-contributed HTML/JS patterns, not native Blogger widget types. Add through an HTML/JavaScript gadget, or adapt into the XML outside b:section with proper XML escaping and CDATA. Do not blindly paste raw HTML into XML. Include only requested features.

| File | Placement | Status / requirements |
|---|---|---|
| [accessibility.html](accessibility.html) | End of body / HTML gadget | Original accessibility and TTS controls; requires body, Font Awesome icons or replacement icons, browser speech synthesis and optional fullscreen. Test keyboard, focus, contrast, storage, article selector and voice support; not a guarantee of WCAG compliance. |
| [ai-summary.html](ai-summary.html) | Single post after title or article | Improved keyboard-accessible links, encoded canonical URL, noopener. Opens third-party tools; no local AI/API. Provider query URLs and summarization availability require live testing; do not send private URLs. |
| [copy-code.html](copy-code.html) | Single post / end of body | Improved visible button and double-click; Clipboard API requires HTTPS/browser permission; accessible success/failure status. Reinitialize for dynamically loaded posts if needed. |
| [external-links.html](external-links.html) | End of body | Improved URL parsing and preservation of rel tokens. Applies nofollow to all external HTTP(S) links only when explicitly requested; otherwise use selective sponsored/ugc/nofollow policy. |
| [noscript.html](noscript.html) | Near top of body | Improved nonblocking notice; native article/navigation remain readable without JS. |
| [country-block.html](country-block.html) | None | INCOMPLETE original fragment: starts inside CSS and references missing checkTimeZone(). Do not install. Time zone is not reliable geolocation; use server/CDN policy only when needed. |
| [payment-form.html](payment-form.html) | None until configured | INCOMPLETE integration: missing form markup, placeholder merchant identifiers, hardcoded conversion, client-derived price and innerHTML. Do not use for live payments. Use configured merchant, authoritative backend amount, verified payment callback, consent before sending contact details and textContent for dynamic text. No payment or delivery verification is implemented. |

Do not enable external-links, country restrictions, payment, or AI integrations by default. Preserve the user's design and use one instance of global-ID widgets. For XML embedding wrap script bodies in CDATA or escape XML special characters; fix HTML void/boolean attributes and SVG case. Original versions are preserved in Git history. Updated snippets have not been live-browser tested.
