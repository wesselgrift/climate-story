# Build brief: climate story website

Build a website that tells the story in `essay.md`. Its main feature is a time slider that shows the effects in `effects.json`.

## Files

- `essay.md` is the full text with its source links.
- `effects.json` holds the 21 effects for the slider.
- This brief holds the rules.

The living version of the text is a Claude Doc: https://claude.ai/artifact/Bsz4i9jv5qpNaFu4AfEKiU. The two files are a snapshot of 24 December 2026.

## Reader

Someone with no climate knowledge. The site must be calm and honest. It says what is known, what is uncertain, and what is unknown. It does not try to scare or to reassure.

## Pages

Start with one long page, in the order of the essay. Place the slider at the section "Effects over time". The six doubtful and six praised EU policies are long, so show each policy as a closed item that opens on click.

## Slider

1. The slider has eight stops, listed in `effects.json` under `stops`: 2050, 2100, 2150, 2200, 2300, 2500, "Over centuries" and "200 to 2,000 years".
2. The last two stops are periods, not years. Set them apart visually from the six years.
3. The gaps between the years are unequal. Use evenly spaced steps with clear labels, and say on the page that the steps are not to scale.
4. Each stop shows its own effects. 2100 has 10 effects, 2300 has 3, and the other later stops have 1 each. Say that few studies look past 2100, so an empty screen does not read as good news.
5. Each effect shows its text, region, certainty, scenario and source links.
6. The reader can filter by topic (`topic`).
7. Sea level appears at four stops. A drawing of a rising sea next to a person or a house works well there. Show the low and high end of each range.

## Rules that protect the facts

1. Do not calculate values between stops. The studies do not give them.
2. Do not draw one line through the stops. The effects come from different scenarios (`scenario`), and a line would suggest one single future.
3. Show the scenario with every effect. Mark effects with `scenario: "higher"` clearly, because they assume more emissions than today's policies lead to.
4. Show the certainty with every effect, in words and not only in color.
5. "Unknown" means that no published rating was found for that number. It does not mean unlikely. Explain this next to the label.
6. Do not change a number, and do not add a fact without a source. Report a possible mistake instead of fixing it silently.
7. Keep every source link.
8. Do not use disaster photos.

## Technical

- Make a static site. No accounts, no database, no tracking.
- The choice of framework is open. Propose one and wait for approval.
- Load the effects from `effects.json`, so that a changed number needs no code change.
- The slider must work with touch, mouse and keyboard, and screen readers must announce the stop.
- Without JavaScript, show the effects as a plain table.
- Respect the browser setting for reduced motion.
- Design for phones first.

## Open points in the content

Do not solve these yourself. List them for the owner.

1. The essay says that the table shows a world that keeps today's policies. That is not true for every row. See `scenarioText`.
2. The scenario for frozen soil is missing (`scenario: null`).
3. Ratings for harvests, species, sea animals and heat stress by 2500 were not searched for separately.
4. Most sources were read as summaries or extracts. The coral study and the frozen soil study could not be opened in full.
5. The regions for frozen soil, coral and world income come partly from general knowledge, not from a source.
6. The benefits of warming get little space, such as fewer cold deaths and lower heating needs.
7. Links have not all been tested. Test them and list the dead ones.

## Decisions for the owner

- Language: English, Dutch or both
- Name and web address
- Whether an author name appears on the site

## First step for Claude Code

1. Read the three files.
2. Propose the framework, the page structure and a sketch of the slider.
3. Wait for approval before you build.

## Done when

- All 21 effects can be reached with the slider, and each shows its certainty, scenario and sources.
- The text on the site matches `essay.md`.
- The slider works by keyboard and on a phone.
- The list of dead links and open points is delivered.
