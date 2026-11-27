'use client'
import { MoonIcon, SunIcon } from './Icons'

// Both icons are always rendered and CSS picks one, so there is no server/client mismatch.
export default function ThemeToggle({ variant = 'full', className = '' }: { variant?: 'full' | 'icon'; className?: string }) {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
  }
  return (
    <button type="button" onClick={toggle} className={className} aria-label="Switch colour theme">
      <MoonIcon className="dark:hidden" />
      <SunIcon className="hidden dark:block" />
      {variant === 'full' && (
        <>
          <span className="dark:hidden">Dark mode</span>
          <span className="hidden dark:inline">Light mode</span>
        </>
      )}
    </button>
  )
}
