---
name: look-for-updates
description: Look for updates to the climate story site. Use when the owner says "look for updates", "check for updates", "update the site" or asks whether the sources are still current. Researches the sources, updates the content files in both languages, records the changelog, runs the checks and publishes.
---

# Look for updates

The owner says "look for updates". You do all the steps below without more questions. Stop and ask only where a step says so.

## Who does what

You, Claude, do the research yourself. You search the web, open the sources, read them and judge what changed. No script does that.

The two scripts only check your work. `npm run links` tests whether a link still answers. `npm run check` compares the English and Dutch text. Neither script looks for sources or changes content.

Read `CLAUDE.md` first. It names the source files and the rules that protect the facts.

## 1. Collect what the site claims

1. Read `essay.md` and `effects.json`.
2. Read the sheets "Evidence" and "EU policies" in `Climate hypotheses.xlsx`.
3. List each claim that has a number, a date or a status, with its source link.

## 2. Look for changes

Use web search and read the source pages. Look for these things:

1. **Dead links.** Run `npm run links`. For each 404, find the same document at a new address.
2. **New editions.** Many sources appear each year or each month. Examples: the UN emissions report, the WMO greenhouse gas bulletin, the Global Carbon Budget, the temperature records, the Ember electricity review, the EEA figures, and the Dutch figures from KNMI, CBS, PBL and RIVM.
3. **Corrections.** Check whether a cited study was corrected, withdrawn or clearly contradicted by a newer study.
4. **EU policy status.** Check whether a law in the two policy sections changed, ended or got a new audit.
5. **Open points.** Read `OPEN-POINTS.md`. Check whether a point can now be closed with a source.

Read the source itself where you can. If you read only a summary, say so in the report.

## 3. Sort each finding

Put each finding in one of two groups.

**Publish now.** All of these must be true:

- The finding has a source link that you opened in this run.
- It is a factual update: a new number from the same source series, a new status, a replaced dead link, or a correction by the publisher.
- It does not change a judgment of the essay.

**Hold for the owner.** Any of these:

- It changes a judgment: which evidence is strong or weak, or which policy deserves doubt or praise.
- It adds a new claim, a new effect or a new policy, or removes one.
- Sources disagree, or you could not open the source.
- It changes the certainty or the scenario of an effect and the source does not state the new value in plain words.

Write held findings in `OPEN-POINTS.md` under "Proposed changes", with the date, the proposal and the source link. Do not put them on the site.

## 4. Apply the "publish now" changes

1. Update `essay.md` and `effects.json`. Change only the sentences and fields that the finding touches.
2. Update the same places in `essay.nl.md` and `effects.nl.json`. Use Dutch number format, such as 2,8 and 250.000.
3. Update `Climate hypotheses.xlsx`: add or correct the row in "Evidence" or "EU policies". Keep the formulas. Use `openpyxl` in `.venv` (create it if it is missing). Never load the file with `data_only=True` and save it.
4. If you changed a hypothesis text in the Excel file, or added one, update `research.nl.json` too. The method page reads both.
5. Run `npm run measures`. First look at https://zenodo.org/records/7774109 for a newer version of the Climate Policy Database, and set its address in `scripts/update-measures.py`. A changed `measures.json` is a change of facts.
6. Run `npm run emissions`. If `git diff emissions.json` shows a new year or changed numbers, the map page has new facts. Read the dataset's change notes at https://github.com/owid/co2-data before you publish, and name the new year in the changelog.
7. If any content changed, set the snapshot date at the top of `essay.md` and `essay.nl.md`, and `snapshot` in `effects.json`, to today.
8. Add one entry at the top of `changelog.json` for today. Write one line for each change, in `en` and in `nl`, in the same order. Each line says what changed, from which value to which value, and links the source: `"Warming by 2100 under today's policies: 2.8 °C became 2.7 °C ([UN emissions report 2027](https://…))."`
9. If nothing changed, change no file and add no changelog entry.

## 5. Check

1. Run `npm run check`. It compares links and numbers between the two languages and builds the site.
2. If the check fails, fix the content and run it again. Never publish with a failed check.
3. Start the preview and look at one changed place in each language.

## 6. Publish

1. Commit all changed files with a message that lists the changes.
2. Run `git push`. The host builds and publishes the site from the `main` branch.
3. If the folder has no git remote yet, do not publish. Tell the owner that the site has no host.

## 7. Report

Tell the owner, in plain short sentences:

1. What you published, with old value, new value and source.
2. What you hold for approval, and why.
3. Dead links you could not replace.
4. Sources you could read only as a summary, or not at all.
5. "No changes found" if that is the result. Say how many sources you checked.
