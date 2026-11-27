'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

// The content pane is the scroll container (the page itself never scrolls), so reset it on navigation.
export default function ScrollPane({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const path = usePathname()
  useEffect(() => { ref.current?.scrollTo(0, 0) }, [path])
  return (
    <main id="content" ref={ref} className="min-h-0 flex-1 overflow-y-auto">
      {children}
    </main>
  )
}
