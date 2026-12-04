---
name: new-brief
description: >
  This skill should be used when the user asks to "write a new brief", "start brief 002",
  "plan a brief on hunger", "draft the brief", "turn this data into a brief", "redraft using the
  fact-check notes" or "write the next version". It plans and drafts a Sudan Response Data Lab
  brief from verified numbers, in the Lab's plain-language voice.
metadata:
  version: "0.1.0"
---

# Write a Data Lab brief

Load `lab-voice` first. Find the project and `work/status.md` as described in the `next` skill.

## Stage 1: Plan (checkpoint)

1. Ask Razan, in one message:
   - What question should this brief answer? (one sentence)
   - Who most needs the answer? (community groups, nonprofits, students, journalists)
   - Anything she has seen or heard that made her want to ask it?
2. Check `references/topic-ideas.md` if she wants suggestions.
3. Pick the next free ID (look at `work/briefs/` and `briefs/`), e.g. `002-hunger-2026`.
4. Write `work/briefs/<id>/plan.md`: question, audience, the 3 to 5 numbers needed to answer it,
   and which trusted sources hold them (see `lab-voice/references/trusted-sources.md`).
5. Show the plan. Wait for Razan's approval. Update `work/status.md`.

## Stage 2: Numbers

Dispatch the `data-analyst` agent with the plan. It writes `numbers.md`. Read it. If a needed
figure could not be found, tell Razan and agree whether to narrow the question.

## Stage 3: Draft (checkpoint)

Write `draft-v1.md` using only figures in `numbers.md`. Follow `references/brief-structure.md`
exactly. Keep it to 400 to 600 words. Then:

- List for Razan the 3 key points and any judgment calls made (what was left out, how disagreements
  between sources were handled).
- Ask her to edit freely. When she sends edits, save them as the next version (`draft-v2.md`),
  keeping her wording.

Do not introduce a number that is not in `numbers.md`. If one is needed, send the data-analyst
back for it first.

## Redrafting after checks

When `factcheck.md` or `neutrality.md` lists issues, write a new version that fixes each one. At
the top of the new version add a short "Changes from vN" list mapping each fix to the issue. Then
the checks run again.
