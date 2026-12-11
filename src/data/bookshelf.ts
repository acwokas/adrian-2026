// Publication years and descriptions checked against the linked publishers or authors.
type ShelfBook = {
  title: string; author: string; year: number; shelf: string; note: string;
  url: string; featured?: boolean; affiliateUrl?: string;
};
const amazon = (asin: string) => `https://www.amazon.sg/dp/${asin}?tag=adrianwatki00-22`;

export const bookshelf: ShelfBook[] = [
  { title: 'Dim Sum Strategy', author: 'Peter Wilken', year: 2019, shelf: 'Brand strategy', note: 'A brand-strategy toolkit in small portions. Pick an exercise before your next positioning workshop, rather than trying to read it cover to cover.', url: 'https://www.peterwilken.com/dimsum-strategy', featured: true },
  { title: 'The Friction Project', author: 'Robert I. Sutton and Huggy Rao', year: 2024, shelf: 'Running a team', note: 'For when it takes six people to approve something nobody objects to. The sharper question is which checks actually protect the work and which ones just slow it down.', url: 'https://us.macmillan.com/books/9781250284419/thefrictionproject/', affiliateUrl: amazon('1250284414') },
  { title: 'The Unaccountability Machine', author: 'Dan Davies', year: 2024, shelf: 'Decision-making', note: 'Why large organisations can produce decisions that nobody seems to own. A good companion to any conversation about delegating decisions to software.', url: 'https://profilebooks.com/work/the-unaccountability-machine/' },
  { title: 'The Thinking Machine', author: 'Stephen Witt', year: 2025, shelf: 'AI and business', note: 'Read it for the company-building story behind Nvidia, not just the chips. A good way to think about what it takes to build around a market before it exists.', url: 'https://www.penguinrandomhouse.com/books/757558/the-thinking-machine-by-stephen-witt/9780593832691/', affiliateUrl: amazon('0593832698') },
  { title: 'Co-Intelligence', author: 'Ethan Mollick', year: 2024, shelf: 'AI and business', note: 'A practical starting point for deciding where AI belongs in the work and where a person still needs to make the call.', url: 'https://www.penguinrandomhouse.com/books/741805/co-intelligence-by-ethan-mollick/9780593716717/', affiliateUrl: amazon('059371671X') },
  { title: 'Tiny Experiments', author: 'Anne-Laure Le Cunff', year: 2025, shelf: 'Working better', note: 'For an idea you keep planning but haven’t tried. Run a small test you can actually finish, and let what you learn decide what happens next.', url: 'https://www.penguinrandomhouse.com/books/737291/tiny-experiments-by-anne-laure-le-cunff/', affiliateUrl: amazon('0593715136') },
  { title: 'Slow Productivity', author: 'Cal Newport', year: 2024, shelf: 'Working better', note: 'For a week that looks full but doesn’t move much forward. The useful challenge is to decide what comes off the list, not how to get through it faster.', url: 'https://www.penguinrandomhouse.com/books/722732/slow-productivity-by-cal-newport/', affiliateUrl: amazon('0593544854') },
  { title: 'Leadership Intelligence', author: 'Caroline Webb', year: 2026, shelf: 'Running a team', note: 'A newer pick for the conversations that don’t go to plan. The focus is on how leaders respond in the moment, not what they say they value in the abstract.', url: 'https://www.penguinrandomhouse.com/books/801146/leadership-intelligence-by-caroline-webb/' },
];
