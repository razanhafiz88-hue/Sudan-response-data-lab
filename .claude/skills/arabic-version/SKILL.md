---
name: arabic-version
description: >
  This skill should be used when the user asks to "translate the brief into Arabic", "make the
  Arabic version", "Arabic brief", "ترجم", or after a Data Lab brief is approved in English.
  It produces a simple Modern Standard Arabic version for community readers and prepares it for
  review by a native speaker.
metadata:
  version: "0.1.0"
---

# Arabic version of a brief

Only translate a draft marked `APPROVED` (stage 6). If the brief changes later, translate again.

1. Dispatch the `arabic-translator` agent with: the path to the approved draft, and
   `references/arabic-glossary.md` in this skill's folder.
2. The agent writes `work/briefs/<id>/ar.md` and a short list of terms it was unsure about.
3. Show Razan the list of uncertain terms. Explain that a native Arabic speaker must review the
   full text before it is published (stage 8). Suggest she ask a trusted reader from the
   community, which also builds the Lab's relationships.
4. When the reviewer returns corrections, apply them exactly, then add at the top of `ar.md`:
   `REVIEWED BY: [name], YYYY-MM-DD`. Add any new or corrected terms to the glossary so future
   briefs use them.
5. Update `work/status.md`.

Style for the Arabic text:
- Simple Modern Standard Arabic (فصحى مبسطة). Short sentences. Common words.
- Sudanese place names as Sudanese writers spell them (see glossary).
- Western digits (1, 2, 3) so numbers match the charts, unless Razan chooses Arabic-Indic digits.
- Keep source names in their official Arabic form where one exists, with the English name in
  parentheses on first use.
