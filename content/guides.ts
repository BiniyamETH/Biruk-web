import type { ContentPage } from './types';

export const guides: ContentPage[] = [
  {
    slug: 'website-cost-toronto',
    title: 'What Does a Toronto Website Cost? | Velora',
    description:
      'Compare the work behind a one-page website, a service site and a custom booking system before asking Toronto developers for prices.',
    name: 'Comparing website quotes',
    linkLabel: 'Comparing website quotes',
    eyebrow: 'Guide',
    heading: 'How to compare website quotes in Toronto',
    lead: 'Two quotes for a five-page website can cover very different work. One may assume you supply every word and photo. The other may include interviews, copywriting and help moving existing pages.',
    body: {
      heading: 'Price the same brief twice',
      text: 'Ask both developers to quote the same pages, one contact form and the same content responsibilities. Then request separate prices for booking, ongoing edits and hosting. Add recurring fees for twelve months to the build cost to compare your first year.',
      cta: { href: '/contact/', label: 'Get a free quote' },
    },
  },
  {
    slug: 'one-page-or-multiple',
    title: 'One-Page vs Multi-Page Websites | Velora',
    description:
      'Decide whether one page can answer your customers’ questions or whether separate service pages would make your site easier to use.',
    name: 'One page or several',
    linkLabel: 'One page or several',
    eyebrow: 'Guide',
    heading: 'Does your business need more than one page?',
    lead: 'A single page can work for a specialist with one offer, one audience and one clear action. It gets harder to use when different customers need different instructions before they can contact you.',
    body: {
      heading: 'Try the link test',
      text: 'Imagine replying to a customer asking about one service. If you can send a link that answers their exact question, your structure works. If you have to explain which sections to skip, give that service its own page with examples and a next step.',
      cta: { href: '/websites/', label: 'Explore website design' },
    },
  },
  {
    slug: 'website-brief',
    title: 'How to Write a Website Brief | Velora',
    description:
      'Use a short website brief to describe your audience, essential pages, project deadline and what a successful launch should achieve.',
    name: 'Writing a website brief',
    linkLabel: 'Writing a website brief',
    eyebrow: 'Guide',
    heading: 'Write a website brief in five sentences',
    lead: 'Start with who you serve. Say what visitors should do. Name the information they need before acting. Explain where requests should go. Finish with any deadline that changes the project.',
    body: {
      heading: 'A brief you can adapt',
      text: '“We provide cleaning services across Toronto. We want homeowners to request quotes. They need to compare regular and move-out cleaning. Requests should reach our office inbox with the preferred date. We want the site ready before our spring campaign.” Add your existing link and photos if you have them.',
      cta: { href: '/process/', label: 'See our process' },
    },
  },
  {
    slug: 'website-ownership',
    title: 'Who Owns Your Business Website? | Velora',
    description:
      'Review domain access, hosting, source files and third-party subscriptions before your developer hands over a new website.',
    name: 'Website handover',
    linkLabel: 'Website handover',
    eyebrow: 'Guide',
    heading: 'What should you receive at website handover?',
    lead: 'Being able to edit a headline is only one part of controlling a website. You also need to know who can renew the domain, manage hosting and provide a copy of the site if your developer changes.',
    body: {
      heading: 'Make an account inventory',
      text: 'List each service, the business contact responsible for it, the renewal date and how the business recovers access. Check that you can sign in through your own account. Ask which photos, fonts or plugins depend on licences that renew separately.',
      cta: { href: '/benefits/', label: 'See what’s included' },
    },
  },
  {
    slug: 'qr-menu',
    title: 'QR Menu or PDF Menu for a Restaurant? | Velora',
    description:
      'Compare a mobile menu page with a downloadable PDF and learn how to keep printed table codes useful after a price change.',
    name: 'QR menus',
    linkLabel: 'QR menus',
    eyebrow: 'Guide',
    heading: 'Where should a restaurant QR code lead?',
    lead: 'A QR code can open a web page or a PDF. The important decision is where the printed link will point after the menu changes. Choose an address you can keep when you replace the contents.',
    body: {
      heading: 'Test it from a table',
      text: 'Scan a printed sample in typical dining-room light. Find a dish and its price with one hand. If you need to zoom and pan across columns, use a mobile page for everyday reading and offer the PDF as a separate printable version.',
      cta: { href: '/websites/', label: 'Explore website design' },
    },
  },
  {
    slug: 'booking-requests',
    title: 'Instant Booking vs Appointment Requests | Velora',
    description:
      'Compare two ways to schedule customers online and decide when staff should review a request before promising a time.',
    name: 'Booking or requests',
    linkLabel: 'Booking or requests',
    eyebrow: 'Guide',
    heading: 'Should you confirm appointments instantly?',
    lead: 'Look at the last ten appointments on your calendar. How often did someone need to call back, change the duration or check whether a specific employee was available?',
    body: {
      heading: 'Use different rules for different services',
      text: 'Fixed-length consultations can suit instant booking. A repair that depends on parts may need staff review. If you offer both, label the buttons “Book this time” and “Request a time” and make sure the confirmation message matches the choice.',
      cta: { href: '/software/', label: 'Explore custom software' },
    },
  },
  {
    slug: 'estimate-or-quote',
    title: 'Price Range or Fixed Online Quote? | Velora',
    description:
      'Identify which jobs can be priced online, where a range makes sense and when your team should review a request first.',
    name: 'Price ranges online',
    linkLabel: 'Price ranges online',
    eyebrow: 'Guide',
    heading: 'When should an online calculator show a range?',
    lead: 'Take five past jobs that looked similar at the start. Compare what you knew when each customer first called with what you learned before sending the invoice.',
    body: {
      heading: 'Separate predictable costs from unknowns',
      text: 'If quantity and material explain the whole difference, those inputs may support a fixed calculation. If access, damage or inspection changes the work, explain the assumption behind the range. Test the calculation against those five jobs before putting it online.',
      cta: { href: '/software/', label: 'Explore custom software' },
    },
  },
  {
    slug: 'inventory-spreadsheets',
    title: 'When to Replace an Inventory Spreadsheet | Velora',
    description:
      'Use a simple stock discrepancy test to decide whether better spreadsheet rules or dedicated inventory software would help your team.',
    name: 'Inventory spreadsheets',
    linkLabel: 'Inventory spreadsheets',
    eyebrow: 'Guide',
    heading: 'Has your team outgrown its stock spreadsheet?',
    lead: 'Choose one product whose shelf count disagrees with the spreadsheet. Try to reconstruct the last delivery, sale, return and adjustment. Note how many people you need to ask before the numbers make sense.',
    body: {
      heading: 'Fix the smallest problem first',
      text: 'If everyone uses a different product name, standardise the codes and count again. If two locations routinely overwrite each other’s changes, a shared movement history may be worth the cost. Bring a real discrepancy to a software demo and ask to trace it.',
      cta: { href: '/software/', label: 'Explore custom software' },
    },
  },
  {
    slug: 'crm-or-spreadsheet',
    title: 'Do You Need a CRM or a Spreadsheet? | Velora',
    description:
      'Test how well your sales list handles shared enquiries, missed callbacks and customer history before investing in a CRM.',
    name: 'CRM or spreadsheet',
    linkLabel: 'CRM or spreadsheet',
    eyebrow: 'Guide',
    heading: 'Can a colleague take over your sales list?',
    lead: 'Pick an open lead and ask another person to identify the last conversation, the promised next step and the date it’s due. If they can answer in a minute, your current system may be enough.',
    body: {
      heading: 'Try three columns for a week',
      text: 'Add an owner, a next action and a due date. Review the list each morning. If staff still have to search personal inboxes for the conversation or duplicate the same data across teams, those are specific problems to test in a CRM.',
      cta: { href: '/software/', label: 'Explore custom software' },
    },
  },
  {
    slug: 'automation-value',
    title: 'How to Estimate Time Saved by Automation | Velora',
    description:
      'Use a worked example to estimate monthly time savings and include the exceptions staff still need to handle after automation.',
    name: 'Time saved by automation',
    linkLabel: 'Time saved by automation',
    eyebrow: 'Guide',
    heading: 'Is a repetitive task worth automating?',
    lead: 'Measure one task for a week. Count how often it happens and time the manual work. A three-minute task repeated 20 times per working day takes an hour a day, or 20 hours across 20 working days.',
    body: {
      heading: 'Subtract the time you still spend',
      text: 'Suppose staff review exceptions for 15 minutes each day. That leaves 15 hours saved per month before maintenance. Compare the value of that time with setup costs and recurring fees. Treat the result as a planning estimate until you measure the new process.',
      cta: { href: '/automation/', label: 'Discuss business automation' },
    },
  },
  {
    slug: 'contact-form-testing',
    title: 'How to Test a Website Contact Form | Velora',
    description:
      'Check your enquiry form from a customer’s phone through to the inbox, including confirmation messages, missing fields and replies.',
    name: 'Testing a contact form',
    linkLabel: 'Testing a contact form',
    eyebrow: 'Guide',
    heading: 'Did the customer’s message reach the right person?',
    lead: 'A success message tells you what the customer saw. To check delivery, send a clearly labelled test using your own contact details and a unique phrase you can search for in the receiving inbox.',
    body: {
      heading: 'Check the reply as well',
      text: 'Confirm the subject identifies the request, every field arrived and Reply reaches the address you entered. Then try leaving one required field empty. The form should identify the problem and preserve the rest of your answers so you can correct it quickly.',
      cta: { href: '/support/', label: 'Get website support' },
    },
  },
  {
    slug: 'mobile-website-check',
    title: 'Mobile Website Checklist for Small Businesses | Velora',
    description:
      'Run a quick phone test for directions, tap-to-call links, readable prices and forms before sharing your business website.',
    name: 'Mobile website check',
    linkLabel: 'Mobile website check',
    eyebrow: 'Guide',
    heading: 'Can a new customer use your website with one hand?',
    lead: 'Give someone who hasn’t seen the site a simple task. Ask them to find your hours for Saturday, get directions and locate the price of a specific service. Watch where they stop or zoom in.',
    body: {
      heading: 'Repeat the test with the keyboard open',
      text: 'Open the enquiry form and enter a few lines of text. Check whether the keyboard hides a required field or a floating chat button covers Submit. Repeat on a second phone if possible. Prioritise anything that prevents the customer from finishing.',
      cta: { href: '/support/', label: 'Get website support' },
    },
  },
  {
    slug: 'measure-website-leads',
    title: 'How to Measure Website Enquiries | Velora',
    description:
      'Build a simple monthly report that separates clicks, completed enquiries and booked jobs so you can see where follow-up falls short.',
    name: 'Measuring enquiries',
    linkLabel: 'Measuring enquiries',
    eyebrow: 'Guide',
    heading: 'Which website enquiries became paying jobs?',
    lead: 'Start with one month and one service. Count genuine enquiries, excluding spam and tests. Then check how many led to a booking. Keep phone-button taps separate because a tap alone cannot tell you whether a call connected.',
    body: {
      heading: 'Read the numbers together',
      text: 'If 12 of 40 enquiries became bookings, the booking rate was 30%. If next month brings 60 enquiries but still only 12 bookings, the rate drops to 20%. Review response times and enquiry quality before spending more to attract visitors.',
      cta: { href: '/services/', label: 'Compare our services' },
    },
  },
];
