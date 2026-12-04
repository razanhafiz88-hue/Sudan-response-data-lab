---
name: next
description: >
  This skill should be used when the user asks "what's next", "where are we", "continue the Data Lab",
  "take this brief through the steps", "run the full process on brief 002", "set up the studio",
  or starts a Data Lab work session without a specific task. It finds the Data Lab project, reads
  the status tracker and moves each brief to its next stage with Razan's approval at each checkpoint.
metadata:
  version: "0.1.0"
---

# What's next: the Data Lab workflow

Load the `lab-voice` skill first.

## 1. Find the project

The project is the repository this session runs in: its root holds `index.html`,
`data/key_figures.csv`, `scripts/update_data.py` and `work/status.md`. If those are missing, ask
which repository or folder holds the Data Lab site. Do not continue without it.

## 2. Two people, one project

Razan and a collaborator may work on the project from different devices. GitHub keeps one shared
copy. At the start of each session:

1. Make sure the session has the latest `main` (pull, or start from `main`).
2. Read `work/status.md`. If another person's name is in the "Who" column for a brief that is in
   progress, do not work on that brief without asking.
3. Work on a branch named for the brief, e.g. `brief-002-hunger`. When a stage is done, commit
   with a clear message ("Brief 002: fact-check done") and push, so the other person sees it.
4. Put your name in the "Who" column of the brief you are working on, and update it when you hand
   over.

Approvals stay with Razan as founder. A collaborator can draft, check and translate, but never
marks a brief `APPROVED`.

`work/` is shared through GitHub so both people see the drafts. It is never published: the
"Deploy site" workflow copies only the public pages. If `work/status.md` is missing, create it
from the template below.

Status template:

```markdown
# Data Lab status
Last updated: YYYY-MM-DD

## Briefs
| ID | Title | Stage | Next step | Updated |
|---|---|---|---|---|

## Headline figures
Last checked: never

## Corrections log
(none)
```

## 3. The stages of a brief

Each brief moves through these stages in order. Bold stages are checkpoints: stop and wait for
Razan's decision before moving on.

| # | Stage | Done by | Output in `work/briefs/<id>/` |
|---|---|---|---|
| 1 | **Plan** | Razan with Claude (`new-brief`) | `plan.md`: question, audience, angle, sources to use |
| 2 | Numbers | `data-analyst` agent | `numbers.md`: every figure with exact source and calculation |
| 3 | **Draft** | Claude (`new-brief`), Razan edits | `draft-v1.md`, `draft-v2.md` ... |
| 4 | Fact-check | `fact-checker` agent (`fact-check`) | `factcheck.md` |
| 5 | Neutrality | `neutrality-reviewer` agent (`neutrality-check`) | `neutrality.md` |
| 6 | **Final approval** | Razan | latest draft marked `APPROVED` at the top |
| 7 | Arabic | `arabic-translator` agent (`arabic-version`) | `ar.md` |
| 8 | **Arabic review** | A native Arabic speaker | `ar.md` marked `REVIEWED BY: name, date` |
| 9 | Publish | Claude (`publish`) | HTML pages in `briefs/`, site cards updated |

Rules:
- Never skip a stage. If fact-check or neutrality finds problems, return to Draft, make a new
  version, and run both checks again on the new version.
- The English brief can be published after stage 6 while the Arabic version is still in progress.
  Publish the Arabic page only after stage 8.
- Update the row in `work/status.md` after every stage, with the date and who did it. Commit and push.

## 4. Each session

1. Read `work/status.md`. List each brief in progress with its stage, in one short table.
2. Say what the next step is for the most advanced brief, and offer it. Mention if headline
   figures were last checked more than 30 days ago (then suggest `update-figures`).
3. When Razan agrees, run the next stage using the matching skill. Stop at each checkpoint.

## 5. Keeping the work hers

Razan is the founder and will be asked about this work in interviews. At the Plan stage, ask for
her question and angle in her own words. At checkpoints, show what changed and ask for her
decision. Never mark a checkpoint as approved on her behalf.
