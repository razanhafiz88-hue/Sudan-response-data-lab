[README.md](https://github.com/user-attachments/files/35877304/README.md)
[sudan-response-data-lab-with-studio.zip](https://github.com/user-attachments/files/35877249/sudan-response-data-lab-with-studio.zip)
# Sudan Response Data Lab

An open data website that turns public UN data on Sudan's displacement crisis into clear charts and short briefs for Sudanese community groups, nonprofits, students and journalists.

This repository holds three things: the **website**, the **data pipeline** that refreshes it every month, and the **Data Lab Studio**, a set of Claude Code skills and helpers for writing, checking, translating and publishing briefs.

## Part 1. Put the project on GitHub (once, about 20 minutes, no terminal)

1. **Create the repository.** Razan signs in to GitHub, clicks **New repository**, names it `sudan-response-data-lab` and creates it.
   - *Public or private?* Public is free and shows recruiters the code. Private keeps drafts in `work/` hidden from the public; it needs GitHub Pro, which verified students can get free through the GitHub Student Developer Pack. The website itself is public either way.
2. **Upload the files.** On the new repository page, click **uploading an existing file**, drag in everything from this folder, and click **Commit changes**.
   - Folders whose names start with a dot (`.github`, `.claude`) are hidden on Mac. In Finder press **Cmd + Shift + .** to show them before dragging.
   - Check that `.github` and `.claude` now appear in the repository. If they don't, use the free **GitHub Desktop** app instead: clone the repository, copy all files into its folder in Finder, then click **Commit** and **Push**. No terminal needed.
3. **Turn on the website.** Go to **Settings > Pages**. Under **Source**, choose **GitHub Actions**. Then open the **Actions** tab, pick **Deploy site**, and click **Run workflow**. The site goes live at `https://USERNAME.github.io/sudan-response-data-lab/`.
4. **Allow the monthly data update.** Go to **Settings > Actions > General > Workflow permissions**, choose **Read and write permissions**, and save.
5. **Add the second person.** Go to **Settings > Collaborators > Add people** and invite the collaborator's GitHub account. They accept the email invitation.
6. **Protect the live site (recommended).** Go to **Settings > Branches** and add a branch protection rule for `main` with **Require a pull request before merging** ticked. Then changes reach the live site only through a pull request that Razan merges.

## Part 2. Open it in Claude Code (each person, on any device)

Each person uses their own Claude account (Pro plan or higher).

1. Go to **claude.ai/code** in a browser, or open the **Code** tab in the Claude desktop or mobile app.
2. Connect GitHub when asked, and give Claude access to the `sudan-response-data-lab` repository.
3. Start a session on that repository and type **"What's next?"**

Claude Code loads the studio from the repository automatically: the skills in `.claude/skills/`, the helpers in `.claude/agents/`, and the project notes in `CLAUDE.md`. Nothing to install. Sessions run in the cloud, so they keep going if a laptop closes, and either person can pick up from a phone or another computer.

## How two people work together

- **GitHub is the shared copy.** Each session starts from the latest version and saves its work back with a commit.
- **One branch per brief** (for example `brief-002-hunger`). Two people can work on different briefs at the same time without getting in each other's way.
- **`work/status.md` shows who is doing what.** The "Who" column says who is working on each brief. Do not work on a brief someone else has claimed without asking.
- **Razan approves and publishes.** A collaborator can plan, draft, fact-check and translate. Only Razan marks a brief approved and merges the pull request that puts it on the site.

## What the studio does

| Say | What happens |
|---|---|
| "What's next?" | Shows where every brief stands and offers the next step |
| "Write a new brief on hunger" | Asks for the question and angle, gathers sourced numbers, drafts for editing |
| "Fact-check brief 002" | An independent checker verifies every number against its original source |
| "Check neutrality" | Flags biased or unattributed wording and suggests neutral rewrites |
| "Make the Arabic version" | Translates into simple Standard Arabic; lists terms for a native speaker to check |
| "Update the headline figures" | Finds newer UN figures and proposes changes for approval |
| "Publish brief 002" | Builds the English and Arabic pages and opens a pull request |

## What is in this folder

| Path | What it does |
|---|---|
| `index.html`, `about.html`, `methodology.html`, `briefs/` | The public website. **Replace `CONTACT_EMAIL` in `about.html`** |
| `assets/` | Design and charts (plain SVG, no outside libraries) |
| `data/key_figures.csv` | Headline numbers, entered by hand with source, date and link |
| `data/*.csv`, `data/data.js` | UNHCR data and the file the site reads, rebuilt by the script |
| `scripts/update_data.py` | Downloads the latest UNHCR data (Python standard library only) |
| `work/` | Drafts, checks and `status.md`. Shared through GitHub, never published |
| `.claude/` | The Data Lab Studio: skills and helper agents |
| `CLAUDE.md` | Project notes Claude reads at the start of every session |
| `.github/workflows/update-data.yml` | Refreshes UNHCR data on the 1st of each month |
| `.github/workflows/deploy-site.yml` | Publishes only the public pages whenever `main` changes |

## Rules this project follows

Every number has a source and a date. The project stays neutral on the conflict, does not collect money or personal data, and corrects mistakes in public. See `methodology.html`.

## License

Code: MIT (see `LICENSE`). Data belongs to its publishers (UNHCR, UN OCHA and others). Credit them when you reuse it.
