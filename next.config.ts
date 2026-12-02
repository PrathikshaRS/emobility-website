import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: false,
  },
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async rewrites() {
    return [
      { source: "/solar-solutions.html", destination: "/solar-solutions" },
      { source: "/ev-charger-solutions.html", destination: "/ev-charger-solutions" },
      { source: "/installation-services.html", destination: "/installation-services" },
      { source: "/tools.html", destination: "/tools" },
      { source: "/careers.html", destination: "/careers" },
      { source: "/about.html", destination: "/about" },
      { source: "/partners.html", destination: "/partners" },
      { source: "/contact.html", destination: "/contact" },
      { source: "/projects.html", destination: "/projects" },
      { source: "/privacy.html", destination: "/privacy" },
      { source: "/terms.html", destination: "/terms" },
    ];
  },
};

export default nextConfig;