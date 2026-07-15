import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/data';

// Required by Next.js 15 for special metadata route files (robots.ts/sitemap.ts)
// combined with `output: 'export'` -- without this, the build fails collecting
// page data for /robots.txt since these routes default to dynamic rendering.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${SITE.domain}/sitemap.xml`,
  };
}
