// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE FIRST. It controls your name, contact details and the main pitch.
//  Lines marked ← are placeholders that still need your real details.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Moses Shawa', // ← your real name (the CV still has the placeholder)
  role: 'Web Developer',
  location: 'Lusaka, Zambia',
  timeZone: 'Africa/Lusaka',

  headline: 'I build web apps that Zambian businesses can run on.',
  intro:
    'Marketplaces, booking and order platforms, payment flows and admin dashboards, built end to end by one developer who studies ICT and ships real products.',
  availabilityShort: 'Open to work',
  availability: 'Open to freelance projects, internships and junior developer roles', // shown with a green dot

  email: 'mjtech2003@gmail.com', // ← your email
  whatsapp: '+260 777 487333', // ← digits only with country code, e.g. '260971234567'. Shows a WhatsApp button when set.
  github: 'https://github.com/mjshawa23', // ← your GitHub
  linkedin: 'www.linkedin.com/in/moses-shawa-46948624a', // ← optional, full URL
  replyTime: 'within 24 hours', // ← only keep this if you will honour it

  resume: '/resume.pdf', // ← replace public/resume.pdf with your real CV
}

export const nav = [
  { href: '/', label: 'Home', icon: 'home' },
  { href: '/about', label: 'About', icon: 'user' },
  { href: '/work', label: 'Work', icon: 'folder' },
  { href: '/services', label: 'Services', icon: 'briefcase' },
  { href: '/contact', label: 'Contact', icon: 'mail' },
] as const

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

export const whatsappLink = (text = 'Hi, I found your portfolio and would like to talk.') =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : ''

export const education = {
  degree: 'Bachelor of Science in ICT (Bsc, ICT)',
  institution: 'Rockview University', // ← check this is right
  status: 'Fourth year',
  research:
    'Resilient Hybrid Cloud-Edge Architecture for Branch Continuity in Low-Bandwidth and Loadshedding Environments',
}

// Skills from your CV, plus tools used in your projects.
export const skills = [
  { title: 'Languages', items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL'] },
  { title: 'Frameworks', items: ['React', 'Next.js', 'Astro', 'Vite', 'Tailwind CSS'] },
  { title: 'Backend & data', items: ['Supabase (Auth, Postgres, RLS, Edge Functions)', 'PostgreSQL', 'SQLite'] },
  { title: 'Payments & APIs', items: ['Lipila mobile money', 'Flutterwave', 'PawaPay', 'Stripe', 'OpenAI API'] },
  { title: 'Tools & practices', items: ['Git & GitHub', 'Docker', 'Responsive design', 'Accessibility basics', 'Web performance'] },
]

export const strengths = [
  {
    title: 'I build the whole thing',
    text: 'Database, sign-in, payments, admin panel and the interface. You work with one person, not a hand-off chain.',
  },
  {
    title: 'Built for Zambian conditions',
    text: 'Mobile money and card payments, phones first, and my research is on keeping systems running through poor connections and loadshedding.',
  },
  {
    title: 'Trained in ICT, not only code',
    text: 'Databases, networks, systems design and research methods from my BcICT, applied to real products.',
  },
]

export const projectSteps = [
  { title: 'Talk', text: 'You tell me what you need. I ask about your users, your budget and your deadline.' },
  { title: 'Scope and quote', text: 'You get a written scope and a price before any work starts.' },
  { title: 'Build', text: 'I build in small steps and show you working screens along the way, not only at the end.' },
  { title: 'Launch and support', text: 'I deploy it, hand over access and stay available for fixes.' },
]

export const faqs = [
  {
    q: 'How much does a project cost?',
    a: 'It depends on what you need. Send me the details and I will reply with a written scope and a fixed price before starting.',
  },
  {
    q: 'Can you work with a system I already have?',
    a: 'Yes. I have designed products to plug into an existing PostgreSQL database, and I can extend a site or app that is already running.',
  },
  {
    q: 'Do you take on full-time roles and internships?',
    a: 'Yes. I am studying for a BcICT and am open to internships, attachments and junior developer roles as well as freelance work.',
  },
  {
    q: 'How do customers pay on a site you build?',
    a: 'I integrate mobile money and card gateways such as Lipila, Flutterwave, PawaPay and Stripe, depending on who your customers are.',
  },
]
