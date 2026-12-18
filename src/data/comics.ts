import christmasComic from '../assets/comics/2026-12-18-santa-installed-ai.png';
import mediaPlanComic from '../assets/comics/2026-12-11-the-rules-changed-did-the-media-plan.png';
import appsComic from '../assets/comics/2026-12-04-everyone-built-an-app.png';
import returnsComic from '../assets/comics/2026-11-27-the-bot-bought-the-shoes.png';
import regionalComic from '../assets/comics/2026-11-20-one-plan-every-market.png';
import delegationComic from '../assets/comics/2026-11-13-take-ownership.png';
import { getCollection } from 'astro:content';
import pricingComic from '../assets/comics/2026-11-06-faster-work-same-price.png';
import experienceComic from '../assets/comics/2026-10-30-where-will-experience-come-from.png';

// Register approved final artwork here without changing the reviewed article.
// Titles, dates, summaries and publication state come from Friday Frame.
const comicArtwork = [
  {
    frameId: '2026-12-18-santa-installed-ai',
    image: christmasComic,
    alt: 'Six-panel Friday Frame Christmas comic. Santa uses AI to wrap the presents, but Finance, Compliance and IT hold up the sleigh until January.',
    panels: [
      'Santa tells the elves that they are doing Christmas with AI.',
      'The robot announces that all the presents are ready in record time.',
      'Finance asks whether the budget has been approved.',
      'Compliance still needs reindeer risk assessments.',
      'IT says Rudolph has not completed his security training.',
      'Santa puts his head in his hand as the robot estimates approval on 6 January.',
    ],
  },
  {
    frameId: '2026-12-11-the-rules-changed-did-the-media-plan',
    image: mediaPlanComic,
    alt: 'Six-panel Friday Frame comic set one year into Australia’s under-16 social media rules. A team updates the date on a media plan but carries forward the same reach estimate.',
    panels: [
      'A colleague opens the meeting: “New year. New plan.”',
      'Another colleague crosses out 2026 and writes 2027: “Updated the date.”',
      'The first colleague points to the chart: “What about reach?”',
      'The other colleague replies: “Same as last year.”',
      'The first colleague asks: “Where did that number come from?”',
      'The robot holds up a label: “Estimated inheritance.”',
    ],
  },
  {
    frameId: '2026-12-04-everyone-built-an-app',
    image: appsComic,
    alt: 'Everyone built an app. Nobody knows which one to use. A fictional six-panel office comic about three apps giving different revenue figures, with Adrian Watkins’s approved photographic avatar and signature.',
    panels: [
      'A manager says, “We need one source of truth.”',
      'A colleague beside a green robot announces, “I built an app!”',
      'A colleague beside an orange robot says, “So did I!”',
      'A colleague beside a blue robot says, “Me too!”',
      'The manager asks, “What was last month’s revenue?”',
      'The three robots hold up different answers: $1.2m, $900k and $1.5m. Nobody knows which one to use.',
    ],
  },
  {
    frameId: '2026-11-27-the-bot-bought-the-shoes',
    image: returnsComic,
    alt: 'Six-panel Friday Frame comic in which an AI buys trainers that do not fit and two robots at the returns desk ask to speak to each other’s human.',
    panels: [
      'The shopping bot presents a box of green trainers: “Ordered.”',
      'The customer tries them on: “They don’t fit.”',
      'The returns-desk bot asks: “Order number?”',
      'The shopping bot asks the returns-desk bot: “Can I speak to your human?”',
      'The returns-desk bot replies: “Can I speak to yours?”',
      'Between the two robots, the customer holds up the trainers: “I’m right here.”',
    ],
  },
  {
    frameId: '2026-11-20-your-regional-strategy-needs-a-local-version',
    image: regionalComic,
    alt: 'One plan. Every market? A four-panel comic about adapting a regional strategy to local needs while keeping shared standards.',
    panels: [
      'An executive holds a square global plan above differently shaped holes: “One plan. It fits everywhere.”',
      'A colleague presents translated slides. “We’ve translated the slides.” Another tries the square plan in a round hole: “Lovely. Still square.”',
      'The team builds local modules around a global backbone: “Same standards. Let’s adapt the fit.”',
      'Adrian asks, “Shall we ask the people doing the work?” A colleague replies, “Before we finish the slides?”',
    ],
  },
  {
    frameId: '2026-11-13-delegation-needs-a-brief-not-a-blank-cheque',
    image: delegationComic,
    alt: 'Take ownership. A six-panel comic about giving a team the authority, clarity and support to deliver.',
    panels: [
      'Adrian hands over a brief: “Here’s the brief. You’re in charge.”',
      'His colleague returns with a tower of approval forms: “Apparently, so is everyone else.”',
      'Adrian asks, “These all need my signature?” His colleague replies, “Exactly.”',
      'Planning together, Adrian says, “Let’s agree what you can decide.” His colleague adds, “And when we need you.”',
      'Adrian opens the door: “I’ll clear this.” The team replies, “We’ll get on with it.”',
      'With the project delivered, Adrian asks, “You managed without me?” His colleague replies, “We followed the brief. Radical, I know.”',
    ],
  },
  {
    frameId: '2026-11-06-should-you-pay-for-how-long-it-used-to-take',
    image: pricingComic,
    alt: 'Faster work. Same price? A robot produces a mountain of reports, while a customer needs help choosing which project to fund.',
    panels: [
      'The robot presents a report. “Three days’ work.” Adrian holds the invoice. “Busy three minutes, then.”',
      'The robot says, “I’ve increased your output tenfold.” The customer, buried in reports, replies, “Yes. I noticed.”',
      '“What do we actually do?” asks the customer. Adrian replies, “Apparently, turn to page 147.”',
      'At the next steps workshop, Adrian says, “Oh good. A meeting about the meeting.” The customer replies, “I just need to know which project to fund.”',
      'An adviser points to three projects on one sheet. “Right. Let’s compare these and work out how to get the best one running.” Adrian replies, “Ah. That bit I’ll happily pay for.”',
      'Adrian says, “I don’t need it to take three days. I need it to be useful.” Read the full Friday Frame at adrianwatkins.com/writing.',
    ],
  },
  {
    frameId: '2026-10-30-where-will-experience-come-from',
    image: experienceComic,
    alt: 'Six-panel Friday Frame comic about gaining experience as AI changes work, student mentoring, HydraCool’s win and UOB’s graduate hiring plans.',
    panels: [
      'We want experience. Where will people get it?',
      'AI can do the tasks. What replaces the learning?',
      'Make room to practise, question and learn.',
      'Congratulations, HydraCool! Grand Finale winners.',
      'UOB plans 1,000 graduate hires over a year.',
      'Read the full Friday Frame. Read more at adrianwatkins.com/writing.',
    ],
  },
];

export async function getPublishedComics() {
  const frames = await getCollection('fridayFrame');
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Singapore', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());

  return comicArtwork.flatMap((artwork) => {
    const frame = frames.find((entry) => entry.id === artwork.frameId);
    if (!frame) throw new Error(`Comic has no corresponding Friday Frame: ${artwork.frameId}`);
    if (frame.data.draft || frame.data.date.toISOString().slice(0, 10) > today) return [];
    return [{
      ...artwork,
      title: frame.data.title,
      summary: frame.data.summary,
      date: frame.data.date,
      href: `/writing/friday-frame/${frame.id}`,
    }];
  }).sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

export type PublishedComic = Awaited<ReturnType<typeof getPublishedComics>>[number];
