// ─────────────────────────────────────────────────────────────
//  Your work. Each entry becomes a page at /work/<slug>.
//  When a project is deployed: set status to 'Live' and add `liveUrl`. Add `image` ('/images/x.png')
//  for a screenshot (put files in public/images/). Edit `status` honestly: visitors trust accurate labels.
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string
  title: string
  category: string
  tagline: string
  summary: string
  problem: string
  features: string[]
  decisions?: string[]
  stack: string[]
  status?: string
  liveUrl?: string
  codeUrl?: string
  image?: string
  featured?: boolean
}

export const projects: Project[] = [
  // {
  //   slug: 'mulimo',
  //   title: 'Mulimo',
  //   category: 'Marketplace',
  //   tagline: 'A marketplace where clients and artisans can trust each other with money.',
  //   summary: 'Contractor and artisan marketplace with milestone-based escrow, a portfolio builder and dispute mediation.',
  //   problem:
  //     'Hiring a contractor or artisan often means paying upfront and hoping the work gets done, while good workers struggle to prove their quality. Mulimo puts the payment safety and the proof of work in one place.',
  //   features: [
  //     'Milestone-based escrow: money is held and released as each stage of the job is approved',
  //     'Escrow is the default payment flow, with a paid option for clients who want to skip it',
  //     'Portfolio builder so contractors can present past work, with branded downloads',
  //     'Dispute mediation when a client and a contractor disagree',
  //     'Admin panel covering users, jobs and escrow, payments and disputes, with an audit log and 2FA for admin accounts',
  //   ],
  //   stack: ['Astro', 'Supabase'],
  //   status: 'In development',
  //   featured: true,
  // },
  {
    slug: 'tradehub-zm',
    title: 'TradeHub ZM',
    category: 'Directory',
    tagline: 'A directory that connects Zambian tradespeople with the clients who need them.',
    summary: 'Directory for electricians, plumbers, carpenters, builders and mechanics, with profiles, portfolios, reviews and mobile money subscriptions.',
    problem:
      'Most tradespeople are found by word of mouth, so skilled people stay invisible and clients cannot compare them. TradeHub gives each tradesperson a public profile with proof of their work.',
    features: [
      'Public profiles with services, portfolio and client reviews',
      'Subscription tiers (free, premium, pro) paid by mobile money through Lipila',
      'A "boost to the top for a week" add-on for tradespeople who want more visibility',
      'Pricing shown to signed-in tradespeople inside their portfolio page',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Supabase (Postgres, Auth, RLS, Edge Functions)', 'Lipila'],
    status: 'In development',
    featured: true,
  },
  {
    slug: 'autozambia',
    title: 'AutoZambia',
    category: 'Marketplace',
    tagline: 'Buy and sell cars, find spare parts and get a mechanic when you break down.',
    summary: 'Car marketplace with listings, mechanic and auto-shop directories and a breakdown SOS feature, built as an installable PWA.',
    problem:
      'Buying a car, finding parts and finding help on the roadside usually happen in different places. AutoZambia brings the three into one mobile-friendly app.',
    features: [
      'Buy and sell car listings with a carousel of featured cars',
      'Directory of mechanics and auto shops for spare parts and repairs',
      'Breakdown SOS to find a mechanic when a car stops on the road',
      'Installable as a PWA so it works like an app on a phone',
      'Revenue plan built on listing boosts, Pro subscriptions and SOS dispatch fees',
    ],
    decisions: [
      'Listings are simple buy/sell with no built-in escrow. Holding buyers\' money adds liability and complexity that is not worth it for a first release.',
    ],
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PWA'],
    status: 'In development',
    featured: true,
  },
  {
    slug: 'yoursportshub',
    title: 'YourSportsHub',
    category: 'Live data',
    tagline: 'Live football scores that include the FAZ Super League.',
    summary: 'Live sports score portal competing with the big score apps, with local league coverage and card plus mobile money payments.',
    problem:
      'The big score apps cover Europe well but local football gets little attention. This portal syncs live scores for the FAZ Super League alongside the major European leagues.',
    features: [
      'Live score and match pages synced from a sports data API',
      'FAZ Super League included next to the major European leagues',
      'Team logos, league badges and player photos pulled from TheSportsDB',
      'Card and mobile money payments through Flutterwave',
    ],
    decisions: [
      'Images come from a second source (TheSportsDB) so the main sports API quota is spent only on live scores.',
    ],
    stack: ['Astro', 'React', 'Supabase', 'Flutterwave', 'TheSportsDB'],
    status: 'In development',
    featured: false,
  },
  {
    slug: 'document-studio',
    title: 'Document Studio',
    category: 'AI product',
    tagline: 'Type the document you need and get a finished PDF.',
    summary: 'AI document generator for resumes, cover letters, reports and business letters, with credits, passes and PDF export.',
    problem:
      'Students and job seekers lose hours formatting resumes and letters. Document Studio lets them describe any document and generates it ready to download.',
    features: [
      'Generates resumes, cover letters, reports, business letters and custom document types',
      'Server-side generation API with Zod-validated input and output',
      'PDF export rendered with @react-pdf/renderer',
      'Stripe checkout and webhooks syncing credit packs and time passes to Supabase',
      'Free tier with watermark, paid tiers without',
    ],
    stack: ['Astro (SSR)', 'React', 'Tailwind CSS', 'Supabase', 'Stripe', 'OpenAI API', 'react-pdf'],
    status: 'In development',
    featured: true,
  },
  {
    slug: 'proword-services',
    title: 'Proword Services',
    category: 'Business platform',
    tagline: 'A writing and CV service that takes orders, messages and payments online.',
    summary: 'Website and order platform for a document and writing business, with client accounts, order tracking, messaging and an admin dashboard.',
    problem:
      'A service business that takes orders over chat loses track of who asked for what. This platform moves orders, status updates, messages and payment into one place.',
    features: [
      'Client accounts and order submission for CV writing, academic work and business documents',
      'Order status tracking the client can follow',
      'In-app messaging between client and writer',
      'Online payment through Lipila or PawaPay',
      'Login-protected admin dashboard to view orders and update their status',
    ],
    stack: ['Astro', 'Supabase', 'Lipila / PawaPay'],
    status: 'In development',
    featured: false,
  },
  {
    slug: 'ledgersync',
    title: 'LedgerSync',
    category: 'Research product',
    tagline: 'Branch systems that keep working when the internet and the power do not.',
    summary: 'Hybrid cloud-edge system for microfinance and multi-branch organisations, from my third-year research on loadshedding and low bandwidth.',
    problem:
      'Branches in Zambia lose connectivity and power regularly, and a system that needs both to work stops the business. LedgerSync keeps each branch running locally and syncs with the cloud when it can.',
    features: [
      'Edge database at each branch using SQLite in WAL mode, syncing to the cloud with last-write-wins conflict handling',
      'Teller and admin screens, agent login with roles, and university fee statements',
      'Offline receipts, plus sending receipts to WhatsApp',
      'One code base for microfinance institutions, universities and multi-branch companies, lightly customised per sector',
      'Installs on a new server or plugs into a client\'s existing PostgreSQL',
      'Designed to be tested on a Docker testbed that simulates poor networks',
    ],
    stack: ['SQLite (WAL)', 'PostgreSQL', 'Docker'],
    status: 'Research project',
    featured: true,
  },
]

// Smaller builds from the CV.
export const smallBuilds = [
  { title: 'Weather App', text: 'Search weather by city using the OpenWeather API.', tech: ['OpenWeather API'] },
  { title: 'Task Manager', text: 'React app with localStorage persistence.', tech: ['React', 'localStorage'] },
  { title: 'Portfolio Website', text: 'Responsive React + Tailwind portfolio with dark mode. This site grew out of it.', tech: ['React', 'Tailwind CSS'] },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
export const featuredProjects = () => projects.filter((p) => p.featured)
