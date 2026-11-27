import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { site } from '@/lib/site'

export const alt = `${site.name}, ${site.role} in ${site.location}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The preview card shown when the link is shared on WhatsApp, LinkedIn, X and so on.
export default async function Image() {
  const svg = await readFile(path.join(process.cwd(), 'public', 'logo-dark.svg'))
  const logo = `data:image/svg+xml;base64,${svg.toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#0a2f25', color: '#e2efe8', padding: 80 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 34 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={230} height={161} alt="" />
          {site.role} · {site.location}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 112, fontWeight: 700, color: '#fff', lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 44, marginTop: 28, color: '#9bbcab', maxWidth: 940, lineHeight: 1.25 }}>{site.headline}</div>
        </div>
      </div>
    ),
    size,
  )
}
