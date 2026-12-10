import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'aungkyawnyunt.com' }],
        destination: 'https://www.aungkyawnyunt.com/:path*',
        permanent: true,
      },
    ];
  },
  images: {
    domains: ['aungkyawnyunt.com', 'www.aungkyawnyunt.com'],
    // domains: ['localhost:9000', 'localhost', 'http://localhost:9000'],
    remotePatterns: [
      // 'localhost:9000', 'localhost', 'http://localhost:9000',
      
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '4000',
        pathname: '/api/v1/images/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '9090',
        pathname: '/api/v1/images/**',
      },
      {
        protocol: 'https',
        hostname: 'www.aungkyawnyunt.com',
        port: '',
        pathname: '/media/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 's3.ap-southeast-1.amazonaws.com',
        port: '',
        pathname: '/aungkyawnyunt.com/**',
      },
    ],
    localPatterns: [
      {
        pathname: '/api/v1/images/**',
        search: '',
      },
      {
        pathname: '/media/**',
        search: '',
      }
    ],
  },
  serverRuntimeConfig: {
    // Will only be available on the server side
    NEXT_PUBLIC_AppDomain: process.env.NEXT_PUBLIC_AppDomain,
    NEXT_PUBLIC_ApiDomain: process.env.NEXT_PUBLIC_ApiDomain,
    NEXT_PUBLIC_ImageDomain: process.env.NEXT_PUBLIC_ImageDomain,
    NEXT_PUBLIC_SITE_TITLE: process.env.NEXT_PUBLIC_SITE_TITLE
  },
  publicRuntimeConfig: {
    NEXT_PUBLIC_ApiDomain: process.env.NEXT_PUBLIC_ApiDomain,
    NEXT_PUBLIC_AppDomain: process.env.NEXT_PUBLIC_AppDomain,
    NEXT_PUBLIC_ImageDomain: process.env.NEXT_PUBLIC_ImageDomain,
    staticFolder: '/static',
    NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    NEXT_PUBLIC_GAdsense_Client: process.env.NEXT_PUBLIC_GAdsense_Client,
    NEXT_PUBLIC_Email: process.env.NEXT_PUBLIC_Email,
    NEXT_PUBLIC_SITE_TITLE: process.env.NEXT_PUBLIC_SITE_TITLE
  }
};

export default nextConfig;
