// Interface text per language. The essay and the effects have their own files.
export const LANGS = { en: 'English', nl: 'Nederlands' };

// Where each page lives, per language. Paths are relative to the site base.
export const PAGES = {
  essay: { en: '', nl: 'nl/' },
  method: { en: 'method/', nl: 'nl/methode/' },
};

export const UI = {
  en: {
    description:
      'What is known, what is uncertain and what is unknown about climate change, with a time slider of expected effects.',
    language: 'Language',
    nav: { label: 'Pages', essay: 'Essay', method: 'Method' },
    method: {
      description: 'How the essay was researched: a chain of hypotheses, scores, sources and limits.',
      score: 'Score',
      chain: 'Chain score',
      buildsOn: 'Builds on',
      nothing: 'Nothing. This is a starting point.',
      hypothesis: 'hypothesis',
      test: 'How to test it, and when it is wrong',
      conclude: 'What you can conclude',
      cannot: 'What you cannot conclude',
      sources: 'Sources',
      stance: { Supports: 'Supports', Challenges: 'Challenges', Mixed: 'Mixed', Retracted: 'Withdrawn' },
      read: {
        'Abstract or summary': 'read as summary',
        'Read in depth': 'read in depth',
        'Via another paper': 'known via another paper',
        'Data analysed': 'data analysed',
      },
    },
    contents: 'Contents',
    changelog: 'Changelog',
    changelogNote: 'Every change to the text or the numbers on this site, newest first.',
    dateLocale: 'en-GB',
    when: 'When',
    effect: 'Effect',
    where: 'Where most',
    certainty: 'Certainty',
    scenario: 'Scenario',
    sources: 'Sources',
    rating: 'Rating:',
    unknownNote: 'No published rating was found for this number. That does not mean unlikely.',
    higherNote: 'Higher-emissions scenario. It assumes more emissions than today’s policies lead to.',
    noScenario: 'Not given in the data',
    sliderNote: (periods) =>
      `Move the slider to pick a moment. The steps are evenly spaced, but they are not to scale: the time between two steps differs. The last ${periods} steps are periods, not years.`,
    years: 'Years',
    periods: 'Periods',
    rangeLabel: 'Moment in time',
    topic: 'Topic',
    all: 'All',
    periodLong: '(a period, not a year)',
    thinNote: (count) =>
      `Few studies look past 2100. This stop has ${count} because little was studied. A short list is not good news.`,
    // Used by the script in the browser. {…} is filled in there.
    client: {
      one: '1 effect',
      many: '{n} effects',
      period: '{label} (a period)',
      all: '{name}: {count}',
      some: '{name}: {shown} of {count} on this topic',
      none: '{name}: no effects on this topic. The topic appears at: {where}.',
    },
    sea: {
      lowEmissions: 'Low emissions',
      veryHighEmissions: 'Very high emissions',
      today: 'Sea today',
      high: 'High end:',
      low: 'Low end:',
      single: (a) => `${a} higher than today`,
      range: (a, b) => `${a} to ${b} higher than today`,
      label: (text, person, house) =>
        `Drawing to scale. The sea is ${text}, next to a person of ${person} m and a house of ${house} m.`,
      caption: (person, house) =>
        `Drawn to scale. The person is ${person} m tall and the house is ${house} m high. The drawing shows height only. It is not a picture of a flood at a real place.`,
    },
  },
  nl: {
    description:
      'Wat bekend is, wat onzeker is en wat onbekend is over klimaatverandering, met een tijdschuif van verwachte effecten.',
    language: 'Taal',
    nav: { label: "Pagina's", essay: 'Essay', method: 'Methode' },
    method: {
      description: 'Hoe het essay is onderzocht: een ketting van hypothesen, scores, bronnen en grenzen.',
      score: 'Score',
      chain: 'Kettingscore',
      buildsOn: 'Bouwt voort op',
      nothing: 'Niets. Dit is een beginpunt.',
      hypothesis: 'hypothese',
      test: 'Hoe je het toetst, en wanneer het fout is',
      conclude: 'Wat je kunt concluderen',
      cannot: 'Wat je niet kunt concluderen',
      sources: 'Bronnen',
      stance: { Supports: 'Steunt', Challenges: 'Spreekt tegen', Mixed: 'Gemengd', Retracted: 'Ingetrokken' },
      read: {
        'Abstract or summary': 'gelezen als samenvatting',
        'Read in depth': 'grondig gelezen',
        'Via another paper': 'bekend via ander onderzoek',
        'Data analysed': 'data geanalyseerd',
      },
    },
    contents: 'Inhoud',
    changelog: 'Wijzigingen',
    changelogNote: 'Elke wijziging in de tekst of de getallen op deze site, de nieuwste eerst.',
    dateLocale: 'nl-NL',
    when: 'Wanneer',
    effect: 'Effect',
    where: 'Waar het meest',
    certainty: 'Zekerheid',
    scenario: 'Scenario',
    sources: 'Bronnen',
    rating: 'Beoordeling:',
    unknownNote:
      'Voor dit getal is geen gepubliceerde beoordeling gevonden. Dat betekent niet dat het onwaarschijnlijk is.',
    higherNote: 'Scenario met hogere uitstoot. Het gaat uit van meer uitstoot dan het huidige beleid oplevert.',
    noScenario: 'Staat niet in de gegevens',
    sliderNote: (periods) =>
      `Schuif om een moment te kiezen. De stappen staan even ver uit elkaar, maar ze zijn niet op schaal: de tijd tussen twee stappen verschilt. De laatste ${periods} stappen zijn perioden, geen jaren.`,
    years: 'Jaren',
    periods: 'Perioden',
    rangeLabel: 'Moment in de tijd',
    topic: 'Onderwerp',
    all: 'Alles',
    periodLong: '(een periode, geen jaar)',
    thinNote: (count) =>
      `Weinig onderzoeken kijken verder dan 2100. Deze stap heeft ${count} omdat er weinig is onderzocht. Een korte lijst is geen goed nieuws.`,
    client: {
      one: '1 effect',
      many: '{n} effecten',
      period: '{label} (een periode)',
      all: '{name}: {count}',
      some: '{name}: {shown} van {count} over dit onderwerp',
      none: '{name}: geen effecten over dit onderwerp. Het onderwerp komt voor bij: {where}.',
    },
    sea: {
      lowEmissions: 'Lage uitstoot',
      veryHighEmissions: 'Zeer hoge uitstoot',
      today: 'Zee nu',
      high: 'Bovengrens:',
      low: 'Ondergrens:',
      single: (a) => `${a} hoger dan nu`,
      range: (a, b) => `${a} tot ${b} hoger dan nu`,
      label: (text, person, house) =>
        `Tekening op schaal. De zee staat ${text}, naast een persoon van ${person} m en een huis van ${house} m.`,
      caption: (person, house) =>
        `Op schaal getekend. De persoon is ${person} m lang en het huis is ${house} m hoog. De tekening toont alleen de hoogte. Het is geen beeld van een overstroming op een echte plek.`,
    },
  },
};
