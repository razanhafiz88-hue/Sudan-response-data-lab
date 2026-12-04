---
name: update-figures
description: >
  This skill should be used when the user asks to "update the headline figures", "refresh the
  numbers on the site", "are the figures still current", "check for new UN data", or when
  `work/status.md` shows headline figures were last checked more than 30 days ago. It finds newer
  figures from trusted sources, proposes changes and, once approved, updates the site's data.
metadata:
  version: "0.1.0"
---

# Update headline figures

Load `lab-voice`. The site has two kinds of data:

- **UNHCR series** (`data/displacement_by_year.csv`, `data/hosts_latest.csv`): refreshed
  automatically every month by the GitHub Action. Do not edit by hand.
- **Headline figures** (`data/key_figures.csv`): entered by hand. This skill maintains them.

## Steps

1. Read `data/key_figures.csv`. For each row, search for a newer figure from the same publisher
   (see `lab-voice/references/trusted-sources.md`). Search ReliefWeb and the publisher's site
   directly. Open the report and find the exact sentence or table.
2. Present one table to Razan:

   | Figure | On the site now | Newer figure found | Source and date | Recommendation |

   Mark "No newer figure" where none was found. Never take a figure from news coverage when the
   original report is available.
3. Wait for Razan's approval of each change.
4. Edit `data/key_figures.csv` for approved rows only. Keep the columns: `id, label, value,
   display, as_of, source_name, source_url`. `value` is a plain integer; `display` is the rounded
   text shown on the site ("Over 33 million").
5. Rebuild the site data:
   - If a shell is available, run `python3 scripts/update_data.py --offline` from the site folder
     and confirm it prints `Wrote data/data.js`.
   - If not, tell Razan the GitHub Action will rebuild it on the next monthly run, or she can run
     it from the Actions tab ("Run workflow").
6. If a figure in a published brief is now out of date, do not change the brief. Briefs are
   records of their date. Suggest an update brief instead if the change matters.
7. Update "Headline figures, Last checked" in `work/status.md`.
8. List the files that changed, for `publish` to upload.
