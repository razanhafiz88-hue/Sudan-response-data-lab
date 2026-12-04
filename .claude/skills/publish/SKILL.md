---
name: publish
description: >
  This skill should be used when the user asks to "publish the brief", "put brief 002 on the site",
  "update the website", "add the Arabic page", "log a correction", or "what files do I upload".
  It turns an approved brief into site pages, updates the home and briefs pages, and opens a pull
  request so the site updates when Razan merges it.
metadata:
  version: "0.1.0"
---

# Publish to the site

Load `lab-voice`. Find the site folder (see `next`).

## Check before publishing

- English page: the latest draft starts with `APPROVED by Razan Ibrahim`. If not, stop.
- Arabic page: `ar.md` starts with `REVIEWED BY:`. If not, publish English only and say so.
- `factcheck.md` and `neutrality.md` refer to the approved version number. If they refer to an
  older version, run them again first.

## Build the English page

1. Copy `briefs/_template.html` (in the site) to `briefs/<id>.html`. If the template is missing,
   use `references/brief-page-en.html`.
2. Fill it from the approved draft: title, tag (`Brief 0XX`), meta line (date, read time), Key
   points into the callout, each section as `<h2>` with paragraphs or lists, Sources as links
   opening in a new tab (`target="_blank" rel="noopener"`). Escape `&`, `<` and `>` in text.
   Remove the "APPROVED" line and any "Changes from" notes.
3. Add a card at the top of the list in `briefs/index.html` and in the "Latest briefs" grid of
   `index.html` (replace the "Coming next" card if it is there, keep at most 4 cards on the
   home page), using the front-matter `title`, `date` and `summary`.

## Build the Arabic page (only after review)

1. Create `briefs/ar/<id>.html` from `references/brief-page-ar.html`. It sets `lang="ar"` and
   `dir="rtl"` and links `../../assets/style.css`.
2. Fill it from `ar.md` the same way. Remove the "REVIEWED BY" line.
3. Link the two versions: add `<a href="ar/<id>.html" lang="ar">اقرأ بالعربية</a>` near the top
   of the English page, and a link back to the English page on the Arabic page.

## Check the pages

Open each new page and confirm: it loads, links work, no placeholder text remains, numbers match
the approved draft exactly. If a browser or preview tool is available, look at it at phone width.

## Corrections

To correct a published brief: fix the page, then add a dated line under "Corrections" in
`methodology.html`, e.g. "December 12, 2026: Brief 002. Corrected the number of people in IPC
Phase 4 from X to Y (source misread)." Log it in `work/status.md` too.

## Put it online

In Claude Code (the normal way):
1. Commit the new and changed files on the brief's branch with a message such as
   "Publish Brief 002".
2. Push and open a pull request into `main`. In the description, list the pages added and the
   fact-check and neutrality files they passed.
3. Tell Razan the pull request is ready. When she merges it, the "Deploy site" workflow publishes
   the site within a few minutes. Only Razan merges into `main`.

Without Claude Code: list the changed files and explain how to upload them on GitHub ("Add file",
then "Upload files", then "Commit changes").

Update `work/status.md` (stage: Published, with the date and the page address).
