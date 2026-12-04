---
name: fact-check
description: >
  This skill should be used when the user asks to "fact-check the brief", "check the numbers",
  "verify brief 002", "are these figures right", "check the sources", or before any Data Lab brief
  or headline figure is published. It sends the latest draft to the independent fact-checker
  agent and reports the result.
metadata:
  version: "0.1.0"
---

# Fact-check a brief

1. Find the brief's folder in `work/briefs/` and its latest draft (highest `draft-vN.md`).
2. Dispatch the `fact-checker` agent. Give it only: the path to the latest draft, the path to
   `numbers.md`, and the site's `data/` folder. Do not give it the drafting conversation; it must
   check with fresh eyes.
3. The agent writes `work/briefs/<id>/factcheck.md`. Read it and summarize for Razan:
   - how many claims were checked, confirmed, and flagged
   - each flagged claim with the proposed fix, in a short table
4. Update `work/status.md`.
5. If anything is flagged, offer to write the next draft with the fixes (`new-brief`, redrafting).
   If everything is confirmed, offer the neutrality check next.

Never mark a claim as confirmed without the agent's report. Never edit the draft in this skill.
