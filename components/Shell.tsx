import Link from 'next/link'
import { site, whatsappLink } from '@/lib/site'
import { SidebarNav } from './NavLinks'
import ThemeToggle from './ThemeToggle'
import Clock from './Clock'
import Logo from './Logo'
import { DownloadIcon, GithubIcon, PinIcon, WhatsappIcon } from './Icons'

const utility = 'flex w-full items-center gap-3 rounded-md px-3 py-2 text-[0.95rem] text-rail-muted transition-colors hover:bg-white/5 hover:text-white'

export function Sidebar() {
  const wa = whatsappLink()
  return (
    <aside className="rail hidden w-60 shrink-0 flex-col bg-rail text-rail-ink md:flex">
      <Link href="/" className="block px-5 pb-5 pt-6 text-center">
        <Logo className="mx-auto block w-36" />
        <span className="mt-3 block truncate font-display text-lg font-semibold leading-tight text-white">{site.name}</span>
        <span className="block truncate text-sm text-rail-muted">{site.role}</span>
      </Link>

      <SidebarNav />

      <div className="px-4 pt-6">
        <Link href="/contact" className="block rounded-md bg-warm px-4 py-2.5 text-center font-semibold text-[#2b1400] transition hover:brightness-110">
          Hire me
        </Link>
      </div>

      <div className="mt-auto space-y-1 border-t border-white/10 px-3 py-4">
        <a href={site.resume} download className={utility}><DownloadIcon /> Download CV</a>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className={utility}><WhatsappIcon /> WhatsApp</a>}
        <a href={site.github} target="_blank" rel="noopener noreferrer" className={utility}><GithubIcon /> GitHub</a>
        <ThemeToggle className={utility} />
      </div>
    </aside>
  )
}

export function TopBar() {
  return (
    <header className="flex items-center gap-3 border-b border-line bg-surface px-4 py-2.5 md:hidden">
      <Link href="/" className="flex min-w-0 flex-1 items-center gap-3">
        <Logo variant="icon" className="block w-11 shrink-0" />
        <span className="truncate font-display text-lg font-semibold">{site.name}</span>
      </Link>
      <Link href="/contact" className="rounded-md bg-warm px-3.5 py-1.5 text-sm font-semibold text-[#2b1400]">Hire me</Link>
      <ThemeToggle variant="icon" className="grid h-9 w-9 place-items-center rounded-full text-muted hover:text-ink" />
    </header>
  )
}

export function StatusBar() {
  return (
    <footer className="hidden h-8 items-center justify-between border-t border-line bg-surface px-4 text-sm text-muted md:flex">
      <span className="flex items-center gap-4">
        <span className="flex items-center gap-2 text-ink">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green-500" />
          {site.availabilityShort}
        </span>
        <span className="flex items-center gap-1.5"><PinIcon width={14} height={14} /> {site.location}</span>
      </span>
      <Clock />
    </footer>
  )
}
