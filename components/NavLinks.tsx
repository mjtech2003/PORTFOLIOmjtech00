'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { nav } from '@/lib/site'
import { navIcons } from './Icons'

const isActive = (path: string, href: string) => (href === '/' ? path === '/' : path === href || path.startsWith(href + '/'))

export function SidebarNav() {
  const path = usePathname()
  return (
    <nav aria-label="Main" className="px-3">
      <ul className="space-y-1">
        {nav.map(({ href, label, icon }) => {
          const Icon = navIcons[icon]
          const active = isActive(path, href)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`relative flex items-center gap-3 rounded-md px-3 py-2 text-[0.95rem] transition-colors ${
                  active ? 'bg-white/10 font-semibold text-white' : 'text-rail-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {active && <span aria-hidden="true" className="absolute -left-3 bottom-2 top-2 w-1 rounded-r bg-warm" />}
                <Icon /> {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function TabBar() {
  const path = usePathname()
  return (
    <nav aria-label="Main" className="grid grid-cols-5 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden">
      {nav.map(({ href, label, icon }) => {
        const Icon = navIcons[icon]
        const active = isActive(path, href)
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? 'page' : undefined}
            className={`relative flex flex-col items-center gap-1 px-1 pb-2 pt-2.5 text-xs font-medium ${active ? 'text-accent' : 'text-muted'}`}
          >
            {active && <span aria-hidden="true" className="absolute inset-x-4 top-0 h-0.5 rounded-b bg-warm" />}
            <Icon />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
