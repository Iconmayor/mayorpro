// Single source of truth for the agency-positioned site: services, process, bio and contact.
// Keep claims factual — no invented client numbers or guaranteed outcomes.

export const brand = {
  name: 'Able Digital',
  tagline: 'Get Found. Generate Leads. Book More Jobs.',
  descriptor: 'Digital growth agency for service businesses',
  email: 'info@abledigital.site',
  url: 'https://www.abledigital.site/',
};

export const contactLines = [
  {
    id: 'uk',
    label: 'WhatsApp / Call',
    region: 'United Kingdom line',
    phoneDisplay: '+44 7988 373847',
    phoneHref: 'tel:+447988373847',
    whatsapp: 'https://wa.me/447988373847',
    timeZone: 'Europe/London',
  },
  {
    id: 'ng',
    label: 'Call',
    region: 'Nigeria line',
    phoneDisplay: '+234 916 758 7995',
    phoneHref: 'tel:+2349167587995',
    whatsapp: 'https://wa.me/2349167587995',
    timeZone: 'Africa/Lagos',
  },
];

export interface AgencyService {
  id: string;
  number: string;
  title: string;
  short: string;
  description: string;
  deliverables: string[];
  tools: string[];
}

export const agencyServices: AgencyService[] = [
  {
    id: 'web-design-development',
    number: '01',
    title: 'Website Design & Development',
    short: 'Fast, mobile-first websites in WordPress, Elementor Pro or custom code, built to turn visitors into enquiries.',
    description:
      'Your website has one job: make it easy for the right customers to trust you and get in touch. We design and build around enquiries and bookings, using WordPress, Elementor Pro or custom code depending on what your team needs.',
    deliverables: [
      'Custom design and conversion-focused page layouts',
      'WordPress, Elementor Pro and custom React builds',
      'Enquiry forms, click-to-call and WhatsApp buttons',
      'Booking and quote request flows',
      'Launch, hosting and domain setup',
    ],
    tools: ['WordPress', 'Elementor Pro', 'React', 'Figma', 'Vercel'],
  },
  {
    id: 'ai-business-automation',
    number: '02',
    title: 'AI & Business Automation',
    short: 'Reply faster, follow up automatically and never lose an enquiry.',
    description:
      'Many enquiries are lost because nobody answers in time. We set up chat assistants, automatic replies and follow-up workflows so every lead gets a prompt response and moves towards a booking.',
    deliverables: [
      'Website chat and enquiry assistants',
      'Instant replies by email and WhatsApp',
      'Lead capture into your CRM or spreadsheet',
      'Booking reminders and follow-up sequences',
      'Workflow automation for repetitive admin',
    ],
    tools: ['AI assistants', 'WhatsApp', 'CRM', 'Automation'],
  },
  {
    id: 'seo',
    number: '03',
    title: 'Search Engine Optimisation',
    short: 'Be found on Google by people who are ready to hire.',
    description:
      'We improve how search engines crawl, understand and rank your site, then support it with content that matches what your customers actually search for. Progress is measured in enquiries and bookings, not vanity metrics.',
    deliverables: [
      'Technical SEO audit and fixes',
      'Keyword research and service-page strategy',
      'On-page optimisation and schema markup',
      'Core Web Vitals and speed improvements',
      'Search Console and analytics reporting',
    ],
    tools: ['Google Search Console', 'Google Analytics', 'Schema.org'],
  },
  {
    id: 'google-business-profile',
    number: '04',
    title: 'Google Business Profile & Local SEO',
    short: 'Show up and stand out in Google Maps and local search.',
    description:
      'For service businesses, your Google Business Profile is often the first thing customers see. We set it up properly, optimise it for local search and build the review habits that earn trust and calls.',
    deliverables: [
      'Profile setup, verification support and clean-up',
      'Categories, services, descriptions and photos',
      'Regular posts, Q&A and offer management',
      'Review request process and response guidance',
      'Local citations and consistency checks',
    ],
    tools: ['Google Business Profile', 'Google Maps', 'Local SEO'],
  },
  {
    id: 'lead-generation',
    number: '05',
    title: 'Lead Generation & Conversion',
    short: 'Landing pages, forms and follow-up that turn attention into booked jobs.',
    description:
      'Traffic only matters if it becomes conversations. We build focused landing pages, capture leads cleanly and connect follow-up so more enquiries turn into appointments and paying customers.',
    deliverables: [
      'High-converting landing pages',
      'Lead forms, quote calculators and call tracking',
      'WhatsApp, email and CRM follow-up workflows',
      'Conversion tracking and enquiry reporting',
      'Ongoing testing to improve enquiry rates',
    ],
    tools: ['Landing pages', 'CRM', 'WhatsApp', 'Analytics'],
  },
  {
    id: 'digital-marketing-paid-ads',
    number: '06',
    title: 'Digital Marketing & Paid Ads',
    short: 'Google Ads and Meta Ads that bring in customers who are ready to book.',
    description:
      'We plan and manage paid campaigns that send the right people to pages built to convert, with tracking so you can see which campaigns produce enquiries and jobs.',
    deliverables: [
      'Google Ads and Meta Ads setup and management',
      'Audience, keyword and offer strategy',
      'Ad creative and landing page alignment',
      'Conversion tracking and clear reporting',
      'Social media content and creative support',
    ],
    tools: ['Google Ads', 'Meta Ads', 'Analytics'],
  },
  {
    id: 'ui-ux-design',
    number: '07',
    title: 'UI/UX & Digital Product Design',
    short: 'Clear, trustworthy interfaces for websites, dashboards and apps.',
    description:
      'Good design makes the next step obvious. We design interfaces, user journeys and digital products that feel premium and are easy to use on any device.',
    deliverables: [
      'User journeys and wireframes',
      'Website, dashboard and app interface design',
      'Design systems and reusable components',
      'Prototypes for review before development',
      'Accessibility and usability checks',
    ],
    tools: ['Figma', 'Design systems', 'Prototyping'],
  },
  {
    id: 'maintenance-performance',
    number: '08',
    title: 'Website Maintenance & Performance',
    short: 'Keep your site fast, secure and working so enquiries never stop.',
    description:
      'A slow or broken site loses customers quietly. We keep your website updated, secure and fast, and fix issues before they cost you enquiries.',
    deliverables: [
      'Updates, backups and security monitoring',
      'Speed and Core Web Vitals tuning',
      'Content and design changes on request',
      'Uptime and form checks',
      'Monthly support and improvement reports',
    ],
    tools: ['WordPress', 'Vercel', 'Monitoring'],
  },
];

export const heroTicker = [
  'Websites',
  'AI & Automation',
  'SEO',
  'Google Business Profile',
  'Lead Generation',
  'Paid Ads',
  'UI/UX Design',
  'Booked Jobs',
];

export const processSteps = [
  { number: '01', title: 'Discover', body: 'We learn your business, customers and goals, then review your website, search presence and how enquiries are handled today.' },
  { number: '02', title: 'Strategise', body: 'We map the route from search to enquiry to booked job, and choose the channels that will move you forward fastest.' },
  { number: '03', title: 'Design & Build', body: 'Websites, landing pages and follow-up systems are designed, built and tested across devices, with tracking in place.' },
  { number: '04', title: 'Launch & Grow', body: 'We launch, then keep improving: SEO, local search, campaigns and follow-up, reported in plain language.' },
];

// The path a customer takes with a business that is set up properly.
export const journey = ['Website', 'Visibility', 'Traffic', 'Leads', 'Bookings', 'Customers'];

export const bio = {
  short:
    'Able Digital helps service businesses get found, get enquiries and get jobs booked. We combine websites, SEO, Google Business Profile, lead generation, paid ads and automation into one growth system.',
  long: [
    'A good website matters, but the real goal is a business that attracts the right customers and helps them take action.',
    'Able Digital connects the whole journey: a website built to convert, search and local visibility so people find you, lead capture and follow-up so enquiries are answered fast, and campaigns that turn interest into booked jobs and paying customers.',
    'We work remotely with businesses worldwide, with a particular focus on service-led businesses such as roofing, plumbing, HVAC, construction, cleaning, remodelling and other local services.',
  ],
  principles: [
    { title: 'Results over decoration', body: 'Every page, ad and automation exists to produce enquiries and bookings.' },
    { title: 'Built to convert', body: 'Each page has a job: help the right visitor take the next step.' },
    { title: 'Honest reporting', body: 'We report on the enquiries and bookings that matter, in plain language.' },
    { title: 'Long-term partnership', body: 'We stay involved after launch with support and continuous improvement.' },
  ],
};

// Additional builds that are linked but have no bundled screenshot.
// `tag` keeps the labelling honest: live site, preview deployment, or demo build.
export interface MoreBuild {
  name: string;
  type: string;
  url: string;
  tag: 'Live site' | 'Preview' | 'Demo build';
}

export const moreBuilds: MoreBuild[] = [
  { name: 'MHOVE', type: 'Lifestyle & service marketplace', url: 'https://mhove-site.vercel.app/', tag: 'Preview' },
  { name: 'Laundromat by MHOVE', type: 'Laundry & cleaning, 3D website', url: 'https://laundromat-by-mhove.vercel.app/', tag: 'Preview' },
  { name: 'HOMEXA', type: 'Multi-vendor service marketplace', url: 'https://homexa-services.vercel.app/', tag: 'Preview' },
  { name: 'Higher Ground Parish', type: 'Church & religious organisation', url: 'https://www.highergroundparish.org/', tag: 'Live site' },
  { name: 'RCCG Oyo Province 8', type: 'Religious organisation', url: 'https://oyo-province8.vercel.app/', tag: 'Preview' },
  { name: 'i-MARK Technology', type: 'Technology services', url: 'https://i-mark-tech.vercel.app/', tag: 'Preview' },
  { name: 'Empowered Minds Conference', type: 'Conference & nonprofit', url: 'https://empowered-minds-conference.vercel.app/', tag: 'Preview' },
  { name: 'Tribeca Plumbing Inc.', type: 'Plumbing services', url: 'https://www.tribecaplumbinginc.com/', tag: 'Live site' },
  { name: 'Yendoalson Centros Auditivos', type: 'Healthcare & hearing services', url: 'https://yendoalsoncentrosauditivos.es/', tag: 'Live site' },
  { name: 'Get D Ideal Touch', type: 'Event management & catering', url: 'https://getdidealtouch.vercel.app/', tag: 'Demo build' },
  { name: 'Kingsley Spring College', type: 'Educational institution', url: 'https://paul-school-site.vercel.app/', tag: 'Demo build' },
  { name: 'Car Depot', type: 'Automotive dealership', url: 'https://car-depot.vercel.app/', tag: 'Demo build' },
  { name: 'Studio 10 Photography', type: 'Photography portfolio', url: 'https://studio-ten-pix.vercel.app/', tag: 'Demo build' },
  { name: 'Eco Clean UK', type: 'Commercial cleaning', url: 'https://eco-clean-virid.vercel.app/', tag: 'Demo build' },
];

// Titles from data/portfolio.ts that rotate in the hero and lead the home page work grid.
export const featuredTitles = [
  'Charles Standard Fire',
  'Justice Construction',
  'Light Nation',
  'ARC SolarX',
  'Stay Woke',
  'Express Plumbing & Heating',
];
