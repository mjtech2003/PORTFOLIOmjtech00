import { defineCloudflareConfig } from '@opennextjs/cloudflare'

// No incremental cache is needed: every page is prerendered at build time.
export default defineCloudflareConfig()
