/*
      The sections listed, in the 'section' param in the API, may not always resolve to
        a section via https://www.nytimes.com/section/{section}.
      The list that appears on the top-stories documentation, is also not complete.
      As there isn't an endpoint that I am aware of for getting an official list of sections,
      I'm rolling my own.

      https://developer.nytimes.com/docs/top-stories-product/1/overview
  */
export const aSections = [
  'home',
  'arts',
  'automobiles',
  'books',
  'business',
  'climate',
  'crosswords',
  'dining',
  'education',
  'fashion',
  'food',
  'health',
  'insider',
  'learning',
  'magazine',
  'movies',
  'nyregion',
  'obituaries',
  'opinion',
  'politics',
  'realestate',
  'science',
  'sports',
  'style',
  'sundayreview',
  'technology',
  'theater',
  't-magazine',
  'travel',
  'upshot',
  'us',
  'weather',
  'well',
  'world',
  'your-money'
]

// Sections the API no longer fills. They stay in the list above so that stories filed
// under them keep their pill link, but they are left off the menu.
const aEmptySections = ['sports']

export const aMenuSections = aSections.filter(
  (section) => !aEmptySections.includes(section)
)
