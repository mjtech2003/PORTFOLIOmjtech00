import type { Metadata, Viewport } from 'next'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/figtree'
import './globals.css'
import { site, siteUrl } from '@/lib/site'
import { Sidebar, StatusBar, TopBar } from '@/components/Shell'
import { TabBar } from '@/components/NavLinks'
import ScrollPane from '@/components/ScrollPane'

const description = `${site.name} is a ${site.role.toLowerCase()} in ${site.location}. ${site.intro}`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | ${site.role} in ${site.location}`, template: `%s | ${site.name}` },
  description,
  openGraph: { type: 'website', siteName: site.name, locale: 'en_ZM', title: `${site.name} | ${site.role}`, description },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg', apple: '/apple-touch-icon.png' },
}

export const viewport: Viewport = {
  themeColor: '#0a2f25',
  viewportFit: 'cover',
}

const themeScript = `try{var s=localStorage.getItem('theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&d))document.documentElement.classList.add('dark')}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    url: siteUrl,
    email: site.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Lusaka', addressCountry: 'ZM' },
    sameAs: [site.github, site.linkedin].filter(Boolean),
    knowsAbout: ['Web development', 'React', 'Next.js', 'Supabase', 'Mobile money payments'],
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }} />
      </head>
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
          Skip to content
        </a>
        <div className="flex h-dvh flex-col">
          <div className="flex min-h-0 flex-1">
            <Sidebar />
            <div className="flex min-w-0 flex-1 flex-col">
              <TopBar />
              <ScrollPane>{children}</ScrollPane>
            </div>
          </div>
          <TabBar />
          <StatusBar />
        </div>
      </body>
    </html>
  )
}
