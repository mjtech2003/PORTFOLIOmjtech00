import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
}

export default nextConfig

// Lets `next dev` use Cloudflare bindings/env locally.
import('@opennextjs/cloudflare').then((m) => m.initOpenNextCloudflareForDev())
