/** @type {import('next-sitemap').IConfig} */
// TODO: keep siteUrl in step with SITE_URL in src/lib/constants.ts.
const SITE_URL = 'https://kisti.ai';
const privatePaths = ['/auth/*', '/*/auth/*', '/workspaces', '/workspaces/*', '/tools', '/tools/*', '/_not-found', '/404'];

module.exports = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  outDir: 'out', // Points next-sitemap directly to your static export folder
  exclude: privatePaths,
  transform: async (config, path) => {
    const isHome = path === '/' || path === '/en';
    // Root duplicates /en, which is the canonical English homepage
    if (path === '/') return null;
    return {
      loc: path,
      changefreq: isHome ? 'weekly' : config.changefreq,
      priority: isHome ? 1.0 : config.priority,
      lastmod: new Date().toISOString(),
      alternateRefs: [],
    };
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/auth/', '/en/auth/', '/workspaces', '/tools'],
      },
    ],
  },
};
