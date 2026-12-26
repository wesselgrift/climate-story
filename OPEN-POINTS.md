# Open points for the owner

Snapshot: 24 December 2026. Nothing in this list was changed on the site.

## Possible mistakes found during the build

1. Fixed on 24 December 2026: the typo "21 heat death" in `essay.md`.
2. Effect `coral`: the source link goes to the 2026 Nature study (84% of reefs hit by heat). The "more than 99%" figure comes from the UN climate panel, 2018, which is only linked as the rating.
3. Fixed on 24 December 2026: the essay table now has the same order as `stops` in `effects.json`.
4. Effect `sea-2300` has two rating links to ipcc.ch. The site shows both, with the same link text.

## Open points from the brief

1. The essay says the table shows a world that keeps today's policies. That is not true for every row. The site keeps the sentence and shows the scenario on every card.
2. The scenario for frozen soil is missing (`scenario: null`). The site shows "Not given in the data".
3. Ratings for harvests, species, sea animals and heat stress by 2500 were not searched for separately.
4. Most sources were read as summaries or extracts. The coral study and the frozen soil study could not be opened in full.
5. The regions for frozen soil, coral and world income come partly from general knowledge, not from a source.
6. The benefits of warming get little space, such as fewer cold deaths and lower heating needs.

## Choices made in the build that you may want to change

- The sea drawing uses a person of 1.7 m and a house of 6 m. These are drawing aids, not sourced facts.
- The link to the Claude Doc (`source` in `effects.json`) is not on the site.
- Decisions still open: final name, web address, author name.

## Dutch version

- Claude translated the essay (`essay.nl.md`) and the effects (`effects.nl.json`). No Dutch editor checked the text.
- A script compared the two languages. All 89 essay links match, in the same order. All numbers match, apart from "1950s" and "1980s", which are words in Dutch.
- `essay.nl.md` has no effects table. The Dutch site builds it from `effects.json` and `effects.nl.json`.
- The Dutch effect sentences contain numbers. If a number changes in `effects.json`, change the sentence in `effects.nl.json` too.
- "EU's auditors" is translated as "de rekenkamer van de EU".
- The English typo ("21 heat death") does not exist in the Dutch text.

## Link test

A script requested each of the 101 source links once, on 24 December 2026. 69 answered OK.

### Dead (2)

- https://sciencecouncil.noaa.gov/wp-content/uploads/2022/08/1.1-SoS-Factsheet-OA-7_15.pdf (404, essay: oceans "more acidic")
- https://wu.ac.at/fileadmin/wu/d/i/iqv/Gugler/Artikel/ghl_jeeam_2021.pdf (404, essay: solar "almost 1,000 euros")

### Failed, check by hand (5)

- https://www.scrippso2.ucsd.edu/assets/publications/ManningandKeeling2006.pdf (security certificate error)
- https://iccinet.org/ipcc-sixth-assessment-report-ar6-release-of-wg1-report-the-physical-science-basis-of-climate-change/amp/ (server error 500, twice)
- https://eprints.soton.ac.uk/46991 (401, asks for a login)
- https://polarbearsinternational.org/polar-bears/polar-bear-facts/status/ (connection error, twice)
- https://www.aims.gov.au/information-centre/news-and-stories/reef-relief-how-late-summer-monsoon-helped-cool-great-barrier-reef-just-right-time (connection error, twice)

### Not verified (25)

These sites refuse scripts (403 or 503) or gave an unclear answer (202, 302). They may work in a browser. Check them by hand.

- https://escholarship.org/uc/item/8mc6q011 (202)
- https://iiasa.ac.at/news/may-2023/limiting-global-warming-to-15degc-would-save-billions-from-dangerously-hot-climate (403)
- https://informahealthcare.com/doi/abs/10.1080/17477891.2020.1800440 (403)
- https://iris.enea.it/retrieve/0ce67d90-d5ba-49a7-836f-b9a935f7cecc/The%20quest%20for%20sustainable%20forest%20bioenergy_%20win-win%20solutions%20for%20climate%20and%20biodiversity.pdf (403)
- https://link.springer.com/article/10.1007/s00382-022-06468-x (503)
- https://link.springer.com/article/10.1007/s10640-025-01016-7 (503)
- https://newscenter.lbl.gov/2015/02/25/co2-greenhouse-effect-increase/ (403)
- https://op.europa.eu/webpub/eca/special-reports/cap-and-climate-16-2021/en (403)
- https://op.europa.eu/webpub/eca/special-reports/eu-energy-labels-1-2020/en/ (403)
- https://research.vu.nl/en/publications/a-human-driven-decline-in-global-burned-area/ (403)
- https://wedocs.unep.org/server/api/core/bitstreams/3b59cfb3-7b48-404e-9dbb-3774aaa4876d/content (403)
- https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-5/ (403)
- https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-9/ (403)
- https://www.ipcc.ch/report/ar6/wg1/chapter/summary-for-policymakers/ (403)
- https://www.ipcc.ch/report/ar6/wg1/chapter/technical-summary/ (403)
- https://www.ipcc.ch/report/ar6/wg2/chapter/chapter-7/ (403)
- https://www.ipcc.ch/report/ar6/wg2/chapter/summary-for-policymakers/ (403)
- https://www.ipcc.ch/sr15/chapter/spm/ (403)
- https://www.nature.com/articles/s41558-024-02196-8 (503)
- https://www.nature.com/articles/s41586-026-11263-3 (503)
- https://www.nature.com/articles/s43247-026-03189-5_reference.pdf (503)
- https://www.preventionweb.net/news/facing-increasing-river-flood-risk-europe-adaptation-measures-can-save-lives-and-billions-euro (403)
- https://www.proquest.com/docview/3090750064 (302)
- https://www.research.unipd.it/retrieve/dcbb2c2e-5c89-48b9-9921-0cacb46b68a1/1-s2.0-S1051137725000166-main.pdf (403)
- https://www.weforum.org/stories/2020/07/climate-change-equilibrium-climate-sensitivity-global-warming/ (403)

## Method page

- Claude translated the 28 hypotheses to Dutch (`research.nl.json`). No Dutch editor checked the text.
- Source titles on the Dutch method page stay in English. The Excel download is in English.
- The section "Who did the work" says that Claude did most of the searching and reading, and that one person set the questions and decides what is published. Check that this matches how you worked.
- The Excel note "about 50,000 climate papers appeared in 2020 alone" is not on the page, because it has no source link.
- All 28 chain scores equal the own score of the hypothesis. No hypothesis is pulled down by an earlier step at this moment.

## Map page

- The map uses another source than the essay. The map counts CO2 only, from Our World in Data and the Global Carbon Budget. The essay gives the EU share of all greenhouse gases, from EDGAR. The page says so.
- The colour groups are my choice: 10, 100, 500 and 2,000 million tonnes, and 1, 3, 6 and 12 tonnes per person. Other limits give another picture.
- The map draws 176 areas. 51 small countries have numbers but no shape. The country list and the table hold all 220.
- Seven drawn areas have no numbers in the dataset, such as Western Sahara and Puerto Rico. They show as "no data".
- The borders come from Natural Earth. France includes French Guiana on the map, but the dataset counts French Guiana on its own.
- The Dutch country names come from the standard Dutch name list in the software. No Dutch editor checked them.

## Measures per country (built on 24 December 2026)

- The page lists what exists. It does not judge whether a measure works. The essay judges 12 EU policies. No national policy has such a judgment.
- I did not find the Net Zero Tracker's own licence on its site. The page uses the copy that Our World in Data publishes, and names both.
- Some values in the datasets look odd. Examples: Qatar has a net-zero target "in a policy document, for 2030", and Bhutan "reached" a target for 2050. The page shows what the dataset says. I did not check single countries.
- Germany shows "carbon tax: no". The dataset counts the German CO2 price on fuel as emissions trading.
- The makers update the policy list every year for 41 countries and the EU. Every other country with entries now shows its list too, with a warning that it has gaps and the year of the newest entry. The Dutch list has 23 policies and ends in 2021.
- The policy titles stay in English, also on the Dutch page.
- Policy lists of the database hold some entries that are not about cutting emissions. I did not filter them.
- Not checked: Climate Action Tracker, the OECD policy data and Climate Change Laws of the World. Their pages did not open by script.

## Effects per country (checked on 24 December 2026)

I opened the source of each of the 21 effects and looked for the places it names. Seven effects have places that fit a country. They are in `effect-places.json`.

Shown on the map:

- Extra deaths: Africa south of the Sahara and South Asia (the WHO report, read as PDF).
- Migration: four regions with a number (World Bank press release).
- Downpours: Africa, Asia, North America and Europe (IPCC summary, for 1.5 °C of warming).
- Harvests: North America and Africa (Carbon Brief).
- Species: Australia, New Zealand and South America (the paper).
- Sea in 200 to 2,000 years: 20 countries, each with its own number (table 1 of the paper).
- Heat in 2500: much of Africa, Southeast Asia and northern Australia (the paper).

Limits of what is shown:

- A region shows for every country that the UN or the World Bank puts in it. The migration region "East Asia and the Pacific" then includes Australia and Japan. The source may not mean those countries.
- "North America" shows for the United States, Canada and Greenland only.
- The migration source also names North Africa (19 million) and Eastern Europe and Central Asia (5 million). I found no country list that matches these two, so they are not shown.
- The heat source also names the Amazon, the Arabian Peninsula and the Maritime Continent. These are not shown, for the same reason.

Not shown, and why:

- The source names no place that fits a country: Arctic ice, temperature in 2100 and 2300, sea in 2150, glaciers, sea animals, Amazon.
- Sea in 2300: I read the full IPCC chapter 9 as PDF. It names the Netherlands and Bangladesh only as homes of its authors, and it does not name Vietnam.
- The source could not be opened, in two tries on 24 December 2026: extreme heat in 2100 (iiasa.ac.at blocks automated visitors), coral, frozen soil and world income (nature.com and springer.com answered "503 Service Unavailable"). Try these again later.

Region texts on the slider that I did not find in the linked source. These are for you to decide:

- Drought: the slider says "Parts of Africa, South America and Europe". The IPCC summary text says "a few regions in all inhabited continents except Asia".
- Sea in 2100: the slider says "most people at risk in Asia". I did not find this in the IPCC summary.
- Glaciers: the slider says "including the Alps". The linked page does not name the Alps.
- Sea in 2300: the slider says "Low coasts, such as the Netherlands, Bangladesh and Vietnam". IPCC chapter 9 does not name these countries.
- Extra deaths: the slider says "Africa (more than half) and Asia". The WHO report names Africa south of the Sahara and South Asia. I did not check "more than half".
- Temperature in 2100: the slider says "Land more than sea, the Arctic most of all". The linked page does not say this.
- The brief already lists frozen soil, coral and world income.

## Proposed changes

The "look for updates" command writes findings here that need your approval. None yet.
