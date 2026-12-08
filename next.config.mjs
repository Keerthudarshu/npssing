/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core", "pg"],
  outputFileTracingIncludes: {
    "/api/submit-application": ["./node_modules/@sparticuz/chromium/bin/**"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/facility",
        destination: "/campus",
        permanent: true,
      },
      {
        source: "/results",
        destination: "/Achievements/board-toppers",
        permanent: true,
      },
      {
        source: "/Achievements/results",
        destination: "/Achievements/board-toppers",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;