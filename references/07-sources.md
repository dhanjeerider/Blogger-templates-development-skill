# Documentation sources and reliability

Tier A — official Google Blogger Help (stable/older, some gaps in modern v3):
- https://support.google.com/blogger/#topic=3339243
- https://support.google.com/blogger/answer/46995 — Widget Tags (include, loop, conditions, switch, expr, eval, with)
- https://support.google.com/blogger/answer/47270 — Data Tags (globals and gadget-specific)
- https://support.google.com/blogger/answer/46888 — Sections and widget attributes
- https://support.google.com/blogger/answer/46871 — b:skin, variables, Fonts and Colors
- https://support.google.com/blogger/answer/41387 — Import and backups

Tier A — official Google Blogger API:
- https://developers.google.com/blogger/docs/3.0/using
- https://developers.google.com/blogger/docs/3.0/reference/posts/list
- https://developers.google.com/blogger/docs/3.0/reference/pages/list

Tier B — original user-provided compilation of known/advanced fields:
- https://wbthemes.com/blogger-template-knowledge/
The page explicitly says it includes hidden and undocumented data objects; never label its whole inventory official. Match any new data: field to version, widget scope, and live test.

Tier C — community/observed technical research:
- https://blogger.fineshop.app/docs/theme-xml/expressions/data-paths
- https://template-data.blogspot.com/2017/05/featuredimage.html
Use only with clear version caveat; these are not official Google docs.

Frontend docs:
- https://tailwindcss.com/docs
- https://iconify.design/docs/iconify-icon/
- https://playwright.dev/docs/intro

Rule for future updating: prefer Google docs where available; for observed v3 fields, confirm by uploading a minimally scoped probe theme to a disposable test blog and comparing output. Record what was actually tested.