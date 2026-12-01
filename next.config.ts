import path from 'node:path';
import type { NextConfig } from 'next';

// Pages of the Webon demo import and WooCommerce (none of them were real content) -> home page.
const DEMO = [
  'shop-2',
  'cart-2',
  'checkout-2',
  'my-account-2',
  'main-home',
  'blog',
  'business-home',
  'three-columns',
  'four-columns',
  'five-columns-wide',
  'fitness-home',
  'food-delivery',
  'app-showcase',
  'product-presentation',
  'project-management',
  'portfolio',
  'webinar-home',
  'about-me',
  'about-us',
  'our-services',
  'our-team',
  'pricing-plans',
  'our-clients',
  'contact-us',
  'get-in-touch',
  'faq-page',
  'coming-soon',
  'product-slider',
  'landing',
  'split-slider-showcase',
  'sample-page',
  'shop',
  'cart',
  'checkout',
  'my-account',
  'product',
  'product-category',
  'portfolio-item',
  'portfolio-category',
  'portfolio-tag',
  'category',
  'tag',
  'author',
  'clients-category',
  'team-category',
  'testimonials-category',
  'feed',
  'comments',
];

const nextConfig: NextConfig = {
  // WordPress URLs end with a slash (/services/); keep them identical for SEO.
  trailingSlash: true,
  images: {
    // Required since Next.js 16: the only quality the optimizer will produce.
    qualities: [75],
  },
  sassOptions: {
    // Lets every CSS module write `@use 'tokens' as *;`
    loadPaths: [path.join(process.cwd(), 'src/styles')],
  },
  async redirects() {
    return [
      // Old WordPress URLs that should not 404
      ...DEMO.flatMap((slug) => [
        { source: `/${slug}/:path*`, destination: '/', permanent: true },
        { source: `/:lang(de|it)/${slug}/:path*`, destination: '/:lang/', permanent: true },
      ]),
      { source: '/index.php/:path*', destination: '/:path*', permanent: true },
      { source: '/sitemap_index.xml', destination: '/sitemap.xml', permanent: true },
      { source: '/:name([a-z_-]+-sitemap\\d*).xml', destination: '/sitemap.xml', permanent: true },
      { source: '/wp-sitemap.xml', destination: '/sitemap.xml', permanent: true },
    ];
  },
};

export default nextConfig;
