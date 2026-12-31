// Words for the service pages (/services/...) and the business pages (/for/...).
// Each entry becomes its own page, a link in the menu lists and a line in the sitemap.
import { art } from './art';

export interface InfoPage {
  slug: string;
  name: string;
  /** Browser tab and search result title */
  title: string;
  description: string;
  heading: string;
  lead: string;
  art: string;
  tone: 'purple' | 'sun' | 'night' | 'lilac';
  problemsTitle: string;
  problems: { h: string; p: string }[];
  includesTitle: string;
  includes: string[];
  proof: { text: string; href: string; link: string };
}

export const services: (InfoPage & { short: string; chips: string[]; icon: string; formation: number })[] = [
  {
    slug: 'websites',
    name: 'Websites',
    short: 'A clear site that says what you do and how to reach you. It works well on phones, loads fast and is easy to keep up to date.',
    chips: ['Business websites', 'Booking and order pages', 'Online shops'],
    icon: 'site',
    formation: 1,
    title: 'Web design in Grafton and the Clarence Valley · Gurk Studio',
    description: 'Small business websites, booking pages and online shops, built in Grafton for Clarence Valley businesses. Fixed quote after a free 20-minute chat.',
    heading: 'A website that fits how you work.',
    lead: 'Tell people what you do, where you are and how to book, order or call. Whether you have no website yet or one that needs work, we start with what your customers are trying to do.',
    art: art.web,
    tone: 'sun',
    problemsTitle: 'Good reasons to get in touch',
    problems: [
      { h: 'You only have a Facebook page', p: 'A small site gives people your hours, prices and phone number without scrolling through posts.' },
      { h: 'Your site is hard to use on a phone', p: 'Small text, broken links and a number you can\u2019t tap all cost you calls. Most of these are quick fixes.' },
      { h: 'You take every booking by phone', p: 'Let people book, pay a deposit or send a quote request while you\u2019re busy or closed.' },
    ],
    includesTitle: 'What I can build',
    includes: [
      'A small business website',
      'Fixes to the website you already have',
      'Online booking, with a deposit if you want one',
      'A small shop, or order online and pick up in store',
      'Quote request forms where customers add photos',
      'Your Google listing, set up and matched to your site',
    ],
    proof: { text: 'I built and run my own online shop, with card payments and stock that updates from a spreadsheet.', href: '/work/gurk-collectibles/', link: 'See how the shop works' },
  },
  {
    slug: 'dashboards',
    name: 'Data dashboards and reports',
    short: 'The spreadsheets you already keep, turned into one simple screen that shows your sales, stock or bookings at a glance.',
    chips: ['Dashboards from spreadsheets', 'Regular reports', 'Stock and sales tracking'],
    icon: 'chart',
    formation: 2,
    title: 'Sales dashboards and reports for small business · Gurk Studio',
    description: 'Turn till, booking or stock spreadsheets into one clear screen. Dashboards and reports for small businesses in Grafton and the Clarence Valley.',
    heading: 'See your sales and stock at a glance.',
    lead: 'You probably have the numbers already, in your till, your booking system or a spreadsheet. I turn them into a screen you can read in a minute.',
    art: art.data,
    tone: 'night',
    problemsTitle: 'Questions a dashboard can answer',
    problems: [
      { h: 'Which days are worth opening?', p: 'Compare days and times side by side, so rosters and hours match when customers really come in.' },
      { h: 'What is selling, and what is sitting?', p: 'See your best and slowest items without adding them up by hand.' },
      { h: 'Are we ahead of last month?', p: 'One number, compared with the last period, updated from the files you already keep.' },
    ],
    includesTitle: 'What I can build',
    includes: [
      'A dashboard made from your till or booking exports',
      'A regular report with the few numbers you care about',
      'Stock or bookings run from a Google Sheet',
      'A website that reads from the same sheet, so nothing is typed twice',
    ],
    proof: { text: 'Try a working sample with made-up café sales. Yours would use your own numbers.', href: '/demo/sales-dashboard/', link: 'Open the sample dashboard' },
  },
  {
    slug: 'apps',
    name: 'Small apps',
    short: 'A phone app or web tool for the one job that slows you down, built in small, tested steps.',
    chips: ['Android apps', 'Web tools', 'Forms and checklists'],
    icon: 'phone',
    formation: 3,
    title: 'Small apps and web tools for local businesses · Gurk Studio',
    description: 'Phone apps, forms and simple web tools for small businesses, clubs and events in Grafton and the Clarence Valley.',
    heading: 'A small app for the job that slows you down.',
    lead: 'Not every problem needs an app, and I\u2019ll tell you if a web page or a spreadsheet would do. When an app is the right answer, I keep it small and build it in tested steps.',
    art: art.app,
    tone: 'lilac',
    problemsTitle: 'Jobs a small app suits',
    problems: [
      { h: 'Paper forms and checklists', p: 'Fill them in on a phone, with photos, and have them saved in one place.' },
      { h: 'Events and clubs', p: 'A program people can open on their phone, with times, maps and changes on the day.' },
      { h: 'Regular customers', p: 'A simple loyalty card that doesn\u2019t get lost in a wallet.' },
    ],
    includesTitle: 'What I can build',
    includes: ['Android apps', 'Web tools that open on any phone or computer', 'Forms and checklists with photos', 'Event programs and loyalty cards'],
    proof: { text: 'I\u2019m building three apps of my own: a Nepali board games app, a card scanner and a family planner.', href: '/#apps', link: 'See the apps' },
  },
  {
    slug: 'care',
    name: 'Ongoing care',
    short: 'After launch I stay around for updates, fixes, security and speed checks, and the small changes your business needs as it grows.',
    chips: ['Updates and fixes', 'Security and speed checks', 'Small changes'],
    icon: 'heart',
    formation: 4,
    title: 'Website care and updates in the Clarence Valley · Gurk Studio',
    description: 'Monthly website care for small businesses: updates, fixes, Google listing and speed checks from someone local in Grafton.',
    heading: 'Someone local to look after it.',
    lead: 'Websites need small jobs done: new hours, new prices, a broken link, a photo swapped. Care means you message me and it gets done.',
    art: art.care,
    tone: 'purple',
    problemsTitle: 'What care takes off your list',
    problems: [
      { h: 'Small changes', p: 'Hours, prices, menus, photos and holiday notices, without learning a new system.' },
      { h: 'Things that break', p: 'Links, forms and software updates, checked and fixed.' },
      { h: 'Being found', p: 'Your Google listing and search basics kept in step with your site.' },
    ],
    includesTitle: 'What\u2019s included',
    includes: ['Updates and fixes', 'Security and speed checks', 'Small changes to words, photos and prices', 'Google listing and search basics'],
    proof: { text: 'After a project goes live, we also look at whether it worked, like more bookings or fewer phone calls, and adjust.', href: '/#contact', link: 'Ask about care' },
  },
];

export const audiences: (InfoPage & { short: string })[] = [
  {
    slug: 'cafes',
    name: 'Cafés and food',
    short: 'Menus, hours, pre-orders and a clear view of sales.',
    title: 'Websites for cafés in Grafton and the Clarence Valley · Gurk Studio',
    description: 'Simple café websites with menus, hours, pre-orders and sales dashboards, built locally in Grafton.',
    heading: 'Websites and simple tech for cafés.',
    lead: 'People checking a café on their phone want three things: are you open, what\u2019s on the menu, and where are you. Everything else comes second.',
    art: art.web,
    tone: 'sun',
    problemsTitle: 'What usually helps',
    problems: [
      { h: 'A menu people can read', p: 'Real text instead of a photo of the board, so it is clear on a phone and Google can read it too.' },
      { h: 'Hours that are right everywhere', p: 'The same hours on your site and your Google listing, including public holidays.' },
      { h: 'Orders before the rush', p: 'Take cakes, catering or lunch orders online, paid or unpaid, ready to pick up.' },
    ],
    includesTitle: 'A good first version',
    includes: ['One page with your menu, hours, map and phone number', 'Tap to call and tap for directions', 'Your Google listing matched to the site', 'Room to add ordering or a sales dashboard later'],
    proof: { text: 'See what yours could look like. This sample café has a menu, opening hours and order ahead, all working.', href: '/samples/cafe/', link: 'Open the sample café site' },
  },
  {
    slug: 'trades',
    name: 'Trades and builders',
    short: 'Tap to call, photo quotes and proof of past jobs.',
    title: 'Websites for tradies in Grafton and the Clarence Valley · Gurk Studio',
    description: 'Straightforward websites for tradies and builders: tap to call, quote requests with photos and a gallery of past jobs. Built in Grafton.',
    heading: 'Websites for tradies who are on the tools.',
    lead: 'You can\u2019t answer every call on site. A small website can show your work, say where you travel and collect the details you need for a quote.',
    art: art.app,
    tone: 'lilac',
    problemsTitle: 'What usually helps',
    problems: [
      { h: 'Quotes with photos', p: 'Customers send photos, the address and what they need, so you can price it or rule it out before you drive there.' },
      { h: 'Proof of your work', p: 'Before and after photos with the job and the town, in place of a feed people have to scroll.' },
      { h: 'Fewer wasted calls', p: 'Say what you do, what you don\u2019t and where you work, right at the top.' },
    ],
    includesTitle: 'A good first version',
    includes: ['One page with your services, area and licence number', 'A phone button that is always in reach', 'A quote form that takes photos', 'A small gallery you can add to'],
    proof: { text: 'See what yours could look like. This sample deck builder has a before and after slider and a quote form that takes photos.', href: '/samples/tradie/', link: 'Open the sample tradie site' },
  },
];

// Made-up businesses that show what a finished site can do. Pages are in src/pages/samples/.
export const samples = [
  { slug: 'cafe', name: 'Café', text: 'Menu, opening hours and order ahead' },
  { slug: 'tradie', name: 'Deck builder', text: 'Before and after, and quotes with photos' },
  { slug: 'hire', name: 'Hire shop', text: 'Pick dates, see prices, pay a deposit' },
];
