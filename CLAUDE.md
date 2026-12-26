# Climate story site

A static Astro site in English and Dutch. It tells the story in the essay and shows 21 effects on a time slider. The reader has no climate knowledge. The tone is calm and honest.

The live site is https://wesselgrift.github.io/climate-story/. A push to `main` on GitHub publishes it.

This folder is the one source for the site. The Claude Doc named in `BRIEF.md` is an old copy. Do not read content from it.

## Source files

| File | Holds |
| --- | --- |
| `essay.md` | The essay in English. The master text. |
| `essay.nl.md` | The Dutch essay. Same paragraphs, links and numbers as `essay.md`. It has `<!-- effects-table -->` where the English file has the effects table. |
| `tldr.md`, `tldr.nl.md` | The short summary below the contents box. It must say what the essay says. Update it when the essay changes. |
| `effects.json` | The slider: stops, effects, numbers, certainty, scenario, source links. |
| `effects.nl.json` | Dutch text for each effect. Numbers and links stay in `effects.json`. |
| `Climate hypotheses.xlsx` | The research base: hypotheses, evidence and EU policies. The method page shows the hypotheses, scores and sources from it, and offers the file as a download. |
| `method.md`, `method.nl.md` | The text of the method page. `{placeholders}` are filled with counts from the Excel file. |
| `research.nl.json` | Dutch text for the 28 hypotheses in the Excel file. |
| `map.md`, `map.nl.md` | The text of the map page. |
| `emissions.json` | CO2 emissions per region and country, from Our World in Data. Made by `npm run emissions`. Do not edit it by hand. |
| `measures.json` | Net-zero target, carbon pricing and policy counts per country. Made by `npm run measures`, which also writes the policy lists to `src/data/policies.json`. Do not edit either by hand. |
| `effect-places.json` | The places that the source of an effect names, in both languages. The map shows an effect for a country only when it is listed here. Add a place only after you read it in the source. |
| `changelog.json` | The public changelog, in both languages. Newest entry first. |
| `OPEN-POINTS.md` | Open points and proposed changes for the owner. |

The table in the essay section "Effects over time" must match `effects.json`. The site builds its slider and table from `effects.json`.

## Commands

- `npm run dev`: preview at http://localhost:4321/climate-story/
- `npm run export`: read the Excel file into `src/data/research.json` for the method page. `dev`, `build` and `check` run it first.
- `npm run emissions`: download the newest CO2 emissions into `emissions.json`.
- `npm run measures`: download the newest national measures into `measures.json`.
- `npm run map`: download the country borders into `src/data/world-map.json`. Needed only when borders or country names change.
- `npm run check`: compare both languages, then build. Run it before every commit.
- `npm run links`: list source links that do not answer.
- "look for updates": the skill in `.claude/skills/look-for-updates/`.

## Rules that protect the facts

1. Do not change a number without a source that you opened.
2. Do not add a fact without a source link.
3. Keep every source link.
4. Do not calculate values between slider stops. Do not draw one line through the stops.
5. Show the scenario and the certainty with every effect, in words.
6. "Unknown" means that no published rating was found. It does not mean unlikely.
7. Do not change a judgment of the essay without the owner's approval. Write the proposal in `OPEN-POINTS.md`.
8. Every change to a fact, a number or a source gets a line in `changelog.json`, in English and Dutch. A rewrite that changes no fact gets no line.
9. No disaster photos, no tracking, no accounts.

## Writing style

Short sentences and everyday words, in both languages. Say what is known, what is uncertain and what is unknown. Do not try to scare or to reassure.
