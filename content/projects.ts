import type { ProjectPage } from './types';

export const projects: ProjectPage[] = [
  {
    slug: 'dhaka-auto-services',
    title: 'Dhaka Auto Services Website Project | Velora',
    description:
      'Explore how a Toronto auto shop connects repair information with after-hours appointment requests on the Dhaka Auto Services website.',
    name: 'Dhaka Auto Services',
    linkLabel: 'Dhaka Auto Services',
    eyebrow: 'Project · Toronto',
    heading: 'From a repair question to an appointment request',
    lead: 'When a driver hears a noise after work, the garage may already be closed. Dhaka Auto Services needed a way for that driver to explore the available services and reach the shop before the next business day.',
    body: {
      heading: 'A request the shop can review',
      text: 'The website brings service descriptions and appointment requests together. Drivers can look up the work they need and send a preferred time. The distinction matters for a garage where the length of the previous repair can affect the next opening.',
      cta: { href: '/work/', label: 'Explore our projects' },
    },
    liveUrl: 'https://dhakaautoservices.ca/',
    image: {
      src: '/images/work/dhaka-auto.webp?v=20261012',
      alt: 'Dhaka Auto Services website homepage',
      width: 900,
      height: 468,
    },
  },
  {
    slug: 'megga-coffee',
    title: 'Megga Coffee Website on the Danforth | Velora',
    description:
      'See how Megga Coffee’s mobile website brings menu choices, opening hours, directions and delivery links together for Toronto customers.',
    name: 'Megga Coffee',
    linkLabel: 'Megga Coffee',
    eyebrow: 'Project · Danforth, Toronto',
    heading: 'Planning a stop at Megga Coffee',
    lead: 'Someone searching for coffee on Danforth Avenue might be a block away. They need to know what’s available, whether the café is open and how to get there before they put their phone away.',
    body: {
      heading: 'Two ways to order',
      text: 'The menu gives both visitors and delivery customers a starting point. A guest heading out can check hours and directions. Someone staying home can follow the delivery link. The gallery helps first-time visitors recognise the café when they arrive.',
      cta: { href: '/work/', label: 'Explore our projects' },
    },
    liveUrl: 'https://meggacoffee.com/',
    image: {
      src: '/images/work/megga-coffee.webp?v=20261214',
      alt: 'Megga Coffee café website homepage',
      width: 900,
      height: 468,
    },
  },
  {
    slug: 'rehoboth-cafe',
    title: 'Rehoboth Cafe Website Design Project | Velora',
    description:
      'See how Rehoboth Cafe introduces Ethiopian food and the coffee ceremony to new guests alongside a full menu and ordering options.',
    name: 'Rehoboth Cafe',
    linkLabel: 'Rehoboth Cafe',
    eyebrow: 'Project · Danforth, Toronto',
    heading: 'A first visit to Rehoboth Cafe starts online',
    lead: 'A regular may know exactly what to order. A newcomer may have questions about injera or what happens during an Ethiopian coffee ceremony. Rehoboth Cafe’s site makes room for both visits.',
    body: {
      heading: 'A guide beside the menu',
      text: 'Guests can learn about the food before choosing a dish, while returning customers can go straight to the menu. Reviews and common questions help people plan a visit to the Danforth café, and an ordering link gives them another way to enjoy the food.',
      cta: { href: '/work/', label: 'Explore our projects' },
    },
    liveUrl: 'https://rehobothcafe.com/',
    image: {
      src: '/images/work/rehoboth-cafe.webp?v=20261214',
      alt: 'Rehoboth Cafe restaurant website homepage',
      width: 900,
      height: 468,
    },
  },
  {
    slug: 'ki-construction',
    title: 'KI Construction Bilingual Catalogue | Velora',
    description:
      'Explore a bilingual machinery catalogue for an Addis Ababa importer and see how product categories help buyers narrow down equipment enquiries.',
    name: 'KI Construction',
    linkLabel: 'KI Construction',
    eyebrow: 'Project · Addis Ababa',
    heading: 'A bilingual machinery catalogue for KI Construction',
    lead: 'Equipment buyers often know the job they need a machine to do before they know a model number. For KI Construction in Addis Ababa, the catalogue gives buyers a way to begin with a category such as pumps or generators.',
    body: {
      heading: 'Keep the same product in view',
      text: 'A clear product name gives the buyer and sales team a shared reference when they discuss specifications. The bilingual format also helps a buyer pass information to a colleague who prefers a different language.',
      cta: { href: '/work/', label: 'Explore our projects' },
    },
    liveUrl: 'https://kiconstruction.site/',
    image: {
      src: '/images/work/ki-construction.webp?v=20261012',
      alt: 'KI Construction machinery catalogue homepage',
      width: 900,
      height: 468,
    },
  },
];
