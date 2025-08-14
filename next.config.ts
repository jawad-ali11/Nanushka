// next.config.ts
import { NextConfig } from 'next';
import createMDX from '@next/mdx';
import { withPlausibleProxy } from 'next-plausible';

// MDX configuration
const withMDX = createMDX({
  extension: /\.mdx?$/,
  
  // Optional: add remark/rehype plugins here if needed
});

// Base Next.js configuration
const baseConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
  images: {
    domains: ['images.ctfassets.net'],
  },
};

// Merge Plausible + MDX + Next.js config
const config: NextConfig = withPlausibleProxy()(withMDX(baseConfig));

export default config;
