import Link from 'next/link'
import type { Project } from '@/lib/projects'
import { ArrowRightIcon } from './Icons'

export default function ProjectRow({ project: p }: { project: Project }) {
  return (
    <li>
      <Link href={`/work/${p.slug}`} className="group grid gap-x-8 gap-y-2 py-6 md:grid-cols-[1fr_1.4fr_auto] md:items-center">
        <div>
          <h3 className="font-display text-2xl font-semibold group-hover:text-accent">{p.title}</h3>
          <p className="mt-0.5 text-sm text-muted">{p.category}{p.status ? ` · ${p.status}` : ''}</p>
        </div>
        <div>
          <p className="text-muted">{p.summary}</p>
          <p className="mt-2 text-sm text-muted">{p.stack.slice(0, 4).join(', ')}</p>
        </div>
        <ArrowRightIcon className="hidden text-muted transition group-hover:translate-x-1 group-hover:text-accent md:block" />
      </Link>
    </li>
  )
}
