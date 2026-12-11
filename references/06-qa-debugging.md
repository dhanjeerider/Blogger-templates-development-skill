# QA test matrix and common errors

## Automated gates

1. Parse XML with a strict XML parser; reject broken namespaces/CDATA/entities.
2. Check b:skin exists, at least one b:section exists, at least one Blog widget exists.
3. Check section and widget IDs are unique, nonempty and alphanumeric.
4. Assert direct children of b:section are b:widget only.
5. If a b:widget is expanded with b:includable, assert main includable.
6. Warn when includes refer to missing includables within a widget.
7. Check XML isn't importing script src with unsafe known sources; static lint is only a warning.
8. Run node --check for extracted external JS, or Playwright tests when available.

Usage: python3 scripts/validate_blogger.py templates/starter.xml
Tests: python3 -m unittest discover -s tests -v

## Manual Blogger tests

- Back up existing theme; upload onto disposable test blog.
- Verify edit/theme save is accepted by Blogger server.
- Verify native Layout Editor lists each gadget and can edit links/title/content.
- Verify home; older/newer pager; search query/results; label; archive; item and static_page.
- Verify default Blogger comments, sharing, iframe media and post edit icons if expected.
- Verify post with/without first image, all labels empty, no comments, large post.
- Test 360, 390, 768, 1024, 1440 widths; no horizontal overflow.
- Test navigation keyboard, focus trap or focus return, touch handling, reduced motion.
- SEO: canonical, title, metadata, social preview, JSON-LD and indexability.
- Performance: Lighthouse LCP/CLS/INP, feed request count, cache, JavaScript errors.
- Test Blogger widget migration when switching from an existing theme.

## Frequent failure cases

| Symptom | Likely cause | Fix |
|---|---|---|
| SAX parse error entity reference | raw & in attribute, or unmatched tag | &amp; and proper closing tags |
| HTML in b:section rejected | direct child isn't b:widget | move HTML to wrapper outside section |
| Duplicate widget error | duplicate ID | assign new alphanumeric ID |
| Blank post card | post field accessed outside Blog scope | loop within correct widget, pass as includable arg |
| All comments disappear | replaced Blog1 main without full includables | restore native Blog rendering first |
| Title appears where card expected | wrong data:post/body context | inspect exported widget data scope |
| Broken image | no featured image / unsupported resize | guard with b:if and fallback |
| JS code shown as text | CDATA and HTML escaping mismatch | separate script, use appropriate CDATA |
| Layout gadget won't edit | invalid widget type or ID mismatch | preserve native gadget metadata |
| CSS classes missing | Tailwind purge removes dynamic class | explicit/static class list and safelist |
| Viewport overflow | fixed width cards or tables | min-width:0 and overflow-safe layout |
| Mobile duplicates | theme renders desktop/mobile widgets together | inspect mobile setting and CSS |

## Evidence categories

- XML parser PASS: only well-formed.
- Structural linter PASS: only supported static invariants.
- Browser preview PASS: tests rendered synthetic HTML, not Blogger template execution.
- Blogger server upload PASS: Blogger accepts XML and rewrites it.
- Live integration PASS: multiple page types/widgets/data verified.
- Production QA PASS: real blog content, accessibility/performance/SEO checks.

Do not conflate these statuses.