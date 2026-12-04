import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

// The GitHub Pages workflow sets GITHUB_PAGES=true to produce a static export
// served from /linarc-form-builder. Everywhere else (local dev, Vercel) the app
// runs as a regular Next.js app at the domain root.
const isGithubPages = process.env.GITHUB_PAGES === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets client code prefix files from public/ (plain <img>/CSS urls are not
  // rewritten by basePath automatically).
  env: {
    NEXT_PUBLIC_BASE_PATH: isGithubPages ? '/linarc-form-builder' : '',
  },
  // Pin the workspace root so a stray lockfile higher up the tree is ignored.
  outputFileTracingRoot: projectRoot,
  turbopack: {
    root: projectRoot,
  },
  // Required for the PostHog reverse proxy below.
  skipTrailingSlashRedirect: true,
  ...(isGithubPages
    ? {
        output: 'export',
        distDir: 'out',
        trailingSlash: true,
        basePath: '/linarc-form-builder',
        assetPrefix: '/linarc-form-builder',
        images: { unoptimized: true },
      }
    : {
        // PostHogProvider sends events to /ingest; proxy them to PostHog (EU).
        async rewrites() {
          return [
            {
              source: '/ingest/static/:path*',
              destination: 'https://eu-assets.i.posthog.com/static/:path*',
            },
            {
              source: '/ingest/:path*',
              destination: 'https://eu.i.posthog.com/:path*',
            },
          ];
        },
      }),
};

export default nextConfig;
