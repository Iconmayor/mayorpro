// Single source of truth for the agency-positioned site: services, process, bio and contact.
// Keep claims factual — no invented client numbers or guaranteed outcomes.

export const brand = {
  name: 'Able Digital',
  tagline: 'Get Found. Generate Leads. Book More Jobs.',
  descriptor: 'Web design, WordPress, SEO and lead generation studio',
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
    short: 'Custom, fast, mobile-first websites built to turn visitors into enquiries.',
    description:
      'We design and build websites around one job: making it easy for the right customers to trust you and get in touch. Every build is responsive, fast and structured so search engines and people both understand it.',
    deliverables: [
      'Custom UI design and page layouts',
      'Mobile-first, responsive development',
      'Conversion-focused calls to action and enquiry forms',
      'Performance and accessibility tuning',
      'Launch, hosting and domain setup',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Figma', 'Vercel'],
  },
  {
    id: 'wordpress',
    number: '02',
    title: 'WordPress Development',
    short: 'Editable, secure WordPress sites your team can manage without a developer.',
    description:
      'From brochure sites to WooCommerce stores, we build WordPress websites that are easy to update and solid underneath. Clean themes, sensible plugin choices and a hand-over your team can actually use.',
    deliverables: [
      'Custom theme and block-based builds',
      'WooCommerce stores and booking flows',
      'Migrations, redesigns and speed fixes',
      'Security hardening and backups',
      'Editor training and ongoing maintenance',
    ],
    tools: ['WordPress', 'Gutenberg', 'Kadence', 'WooCommerce'],
  },
  {
    id: 'elementor-pro',
    number: '03',
    title: 'Elementor Pro Websites',
    short: 'Pixel-accurate Elementor Pro builds with a reusable design system.',
    description:
      'Elementor Pro lets you move fast without losing craft. We build with the Theme Builder, global styles and reusable templates so new pages stay consistent and your team can edit visually.',
    deliverables: [
      'Theme Builder headers, footers and templates',
      'Global colours, typography and design tokens',
      'Popups, forms and dynamic content',
      'Loop grids for services, projects and listings',
      'Lightweight, clean markup and optimised assets',
    ],
    tools: ['Elementor Pro', 'WordPress', 'Custom CSS'],
  },
  {
    id: 'seo',
    number: '04',
    title: 'Search Engine Optimisation',
    short: 'Technical and on-page SEO so the right people can find you on Google.',
    description:
      'We improve how search engines crawl, understand and rank your site, then support it with content that matches what your customers actually search for. Progress is measured in visibility, enquiries and bookings, not vanity metrics.',
    deliverables: [
      'Technical SEO audit and fixes',
      'Keyword research and page-level strategy',
      'On-page optimisation and schema markup',
      'Core Web Vitals and site speed improvements',
      'Search Console and analytics reporting',
    ],
    tools: ['Google Search Console', 'Google Analytics', 'Schema.org'],
  },
  {
    id: 'digital-marketing-lead-generation',
    number: '05',
    title: 'Digital Marketing & Lead Generation',
    short: 'Ads, landing pages and follow-up that turn attention into booked jobs.',
    description:
      'Traffic only matters if it becomes conversations. We connect paid campaigns, focused landing pages and fast follow-up so more of your enquiries turn into appointments and paying customers.',
    deliverables: [
      'Google Ads and Meta Ads campaign setup and management',
      'High-converting landing pages and lead forms',
      'WhatsApp, email and CRM follow-up workflows',
      'Conversion tracking and reporting',
      'Social media content and creative support',
    ],
    tools: ['Google Ads', 'Meta Ads', 'CRM', 'WhatsApp'],
  },
  {
    id: 'google-business-profile',
    number: '06',
    title: 'Google Business Profile Optimisation',
    short: 'Show up and stand out in Google Maps and local search.',
    description:
      'For local and service businesses, your Google Business Profile is often the first thing customers see. We set it up properly, optimise it for local search and build the review habits that earn trust.',
    deliverables: [
      'Profile setup, verification support and clean-up',
      'Categories, services, descriptions and photos',
      'Regular posts, Q&A and offer management',
      'Review request process and response guidance',
      'Local citations and consistency checks',
    ],
    tools: ['Google Business Profile', 'Google Maps', 'Local SEO'],
  },
];

export const heroTicker = [
  'Website Design',
  'WordPress',
  'Elementor Pro',
  'SEO',
  'Digital Marketing',
  'Lead Generation',
  'Google Business Profile',
];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    body: 'We learn your business, customers and goals, then review your current website, search presence and enquiry journey.',
  },
  {
    number: '02',
    title: 'Design',
    body: 'Layouts, messaging and structure are designed around getting visitors to take the next step.',
  },
  {
    number: '03',
    title: 'Build',
    body: 'We develop, optimise and test across devices, then launch on your domain with tracking in place.',
  },
  {
    number: '04',
    title: 'Grow',
    body: 'SEO, local search, campaigns and follow-up keep the right customers finding you, with clear reporting.',
  },
];

export const bio = {
  founder: 'Mayor',
  role: 'Founder, Able Digital',
  short:
    'Able Digital is a web design and digital growth studio. We build fast, good-looking websites and pair them with SEO, Google Business Profile optimisation and lead generation, so businesses get found, get enquiries and book more jobs.',
  long: [
    'A professional website matters, but the real goal is a business that attracts the right customers and helps them take action.',
    'Able Digital connects the essential parts of that journey: website design and development in WordPress, Elementor Pro and custom code, search visibility, local presence on Google, and campaigns and follow-up that turn interest into appointments.',
    'We work remotely with clients worldwide, with a particular focus on service-led businesses such as roofing, plumbing, HVAC, construction, cleaning, remodeling and other local services.',
  ],
  principles: [
    { title: 'Craft over volume', body: 'Fewer projects, built properly, with attention to every detail.' },
    { title: 'Built to convert', body: 'Every page has a job: help the right visitor take the next step.' },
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
