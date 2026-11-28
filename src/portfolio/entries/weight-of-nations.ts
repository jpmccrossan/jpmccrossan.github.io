import type { Entry } from '../types'

export default {
  order: 25,
  slug: 'weight-of-nations',
  kind: 'personal',
  theme: 'data',
  title: 'Weight of Nations',
  kicker: 'Side project · Data visualisation',
  period: '2026',
  summary:
    'Two animated views of how economic and financial power has shifted between nations since 1960: a racing chart and a world map, built on validated public data.',
  intro: [
    'Is financial power the size of your economy, or the size of other people’s debts to you? Weight of Nations answers that question with two animated, interactive views of how the wealth and financial power of nations has shifted since 1960.',
    'Every figure is adjusted for inflation, comparisons use log scales, and every view can be shared as a link. It brings together data engineering, economic method and front-end design, and it is meant to be fun to explore.',
  ],
  note: 'Screenshots are from the live site, which updates its data every month.',
  cover: { src: '/images/weight-of-nations/05-world-atlas.jpg', caption: 'The World Atlas: share of the world economy in 2022', position: '50% 50%' },
  tags: ['Python', 'Pydantic', 'pytest', 'TypeScript', 'React', 'D3', 'Zustand', 'Vite', 'Vitest', 'Playwright', 'GitHub Actions', 'GitHub Pages', 'Economics'],
  stats: [
    { value: '1960 → now', label: 'More than 60 years of economic and financial data' },
    { value: '2', label: 'Linked views: an animated chart and a world map' },
    { value: '120', label: 'Control combinations tested against the real data' },
    { value: 'Monthly', label: 'Automatic data refresh with GitHub Actions' },
  ],
  links: [
    { label: 'Open the live site', href: 'https://jpmccrossan.github.io/weight-of-nations/' },
    { label: 'Open the chart', href: 'https://jpmccrossan.github.io/weight-of-nations/balance-of-power/' },
    { label: 'Open the map', href: 'https://jpmccrossan.github.io/weight-of-nations/world-atlas/' },
    { label: 'Code on GitHub', href: 'https://github.com/jpmccrossan/weight-of-nations' },
  ],
  sections: [
    {
      heading: 'The chart: Balance of Power',
      body: [
        'One line per country races through time. You choose what to look at, and only combinations that make sense are offered.',
      ],
      points: [
        'What: the economy, debt or net foreign position.',
        'How: share of the world, size or growth.',
        'Scale: in total or per person.',
        'Prices: market exchange rates or purchasing power.',
      ],
      tags: ['D3', 'React', 'Log scales'],
    },
    {
      heading: 'Head to head',
      body: [
        'Compare two countries and the chart shades the gap between them. A six-chapter guided tour writes its captions from the data, and world events are named on the time bar as the years pass.',
      ],
      tags: ['Guided tour', 'Shareable links'],
    },
    {
      heading: 'Creditors and debtors',
      body: [
        'A country’s net foreign position is what it owns abroad minus what foreigners own in it, as a share of its GDP. Above zero is a net creditor, below zero a net debtor. Because it can be negative, it is never shown on a log scale.',
      ],
      tags: ['Net international investment position'],
    },
    {
      heading: 'The map: World Atlas',
      body: [
        'A world map with one heat scale for every measure: blue is low, red is high. Threads join each economy to the economies whose debt it holds, and an amber trail shows the centre of the world economy drifting from the North Atlantic towards Asia.',
      ],
      points: [
        'Follow a country to see only its threads: green for what it holds, orange for who holds its debt.',
        'Bilateral holdings from the IMF, from 2001, in constant 2015 US dollars.',
      ],
      tags: ['Canvas', 'D3 geo', 'IMF data'],
    },
    {
      heading: 'A globe, and two years side by side',
      body: [
        'Switch the flat map to a globe you can turn, or show two years side by side, zooming and turning together. Either view can be saved as an image, or its data as CSV.',
      ],
      tags: ['Globe', 'PNG and CSV export'],
    },
    {
      heading: 'Data you can check',
      body: [
        'Behind each view is a Python data pipeline that fetches the data, harmonises it into one country-by-year panel, validates it and only then exports it. The method page explains every choice, with sources and licences.',
      ],
      points: [
        'Sources: World Bank, IMF and the External Wealth of Nations database.',
        'Every exported file has a Pydantic schema and validation tests.',
        'A record of every raw file, with its source, date and checksum.',
        'Tests in Python, TypeScript and the browser, including all 120 control combinations.',
        'A monthly GitHub Actions job refreshes the data and opens a pull request.',
      ],
      tags: ['Python', 'Pydantic', 'pytest', 'Vitest', 'Playwright'],
    },
  ],
  gallery: {
    title: 'The site',
    note: 'Live data',
    images: [
      { src: '/images/weight-of-nations/02-balance-of-power.jpg', caption: 'Balance of Power: share of the world economy' },
      { src: '/images/weight-of-nations/03-usa-vs-denmark.jpg', caption: 'Head to head: the United States and Denmark' },
      { src: '/images/weight-of-nations/04-net-foreign-position.jpg', caption: 'Net foreign positions: creditors and debtors' },
      { src: '/images/weight-of-nations/06-denmark-threads.jpg', caption: 'Following Denmark: whose debt it holds, and who holds its debt' },
      { src: '/images/weight-of-nations/07-globe.jpg', caption: 'The world economy on a globe' },
      { src: '/images/weight-of-nations/09-method.jpg', caption: 'The method page: every choice explained' },
      { src: '/images/weight-of-nations/08-1990-vs-2022.jpg', caption: '1990 and 2022, side by side' },
      { src: '/images/weight-of-nations/01-landing.jpg', caption: 'The landing page, linking the two views' },
    ],
  },
} satisfies Entry
