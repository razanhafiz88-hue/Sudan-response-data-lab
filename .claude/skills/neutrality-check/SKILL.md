---
name: neutrality-check
description: >
  This skill should be used when the user asks to "check neutrality", "is this neutral",
  "check the brief for bias", "does this take sides", "neutrality review", or after a Data Lab
  brief passes fact-check. It sends the draft to the neutrality-reviewer agent and reports the
  result.
metadata:
  version: "0.1.0"
---

# Neutrality check

1. Find the latest draft of the brief in `work/briefs/<id>/`. Any text can also be checked on its
   own (a social post, a site page): save it to a file first.
2. Dispatch the `neutrality-reviewer` agent with the path to the draft. It reads the house rules
   itself.
3. The agent writes `work/briefs/<id>/neutrality.md`. Summarize for Razan: verdict (Clear / Minor
   changes / Needs rework) and each flagged sentence with the suggested rewrite, in a short table.
4. Update `work/status.md`.
5. If changes are needed, offer to make the next draft. If clear, ask Razan for final approval
   (stage 6). When she approves, add `APPROVED by Razan Ibrahim, YYYY-MM-DD` as the first line of
   the draft and update the status.
