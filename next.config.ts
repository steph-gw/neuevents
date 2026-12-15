import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Short addresses used on the new site
      { source: "/perks", destination: "/perks-and-benefits", permanent: true },
      { source: "/ideas", destination: "/tips-ideas", permanent: true },
      { source: "/travel", destination: "/services#travel-services", permanent: true },
      { source: "/gallery/events", destination: "/gallery?tab=events", permanent: true },
      { source: "/gallery/weddings", destination: "/gallery?tab=weddings", permanent: true },

      // Old Squarespace site (www.neuevents.com) → new pages, so search rankings and saved links carry over
      { source: "/home", destination: "/", permanent: true },
      { source: "/landing", destination: "/services", permanent: true },
      { source: "/landing-2", destination: "/services", permanent: true },
      { source: "/services-1", destination: "/services", permanent: true },
      { source: "/wedding-services", destination: "/services#wedding-services", permanent: true },
      { source: "/event-services", destination: "/services#event-services", permanent: true },
      { source: "/celebration-of-life", destination: "/services#celebration-of-life", permanent: true },
      { source: "/travel-services", destination: "/services#travel-services", permanent: true },
      { source: "/the-team", destination: "/about", permanent: true },
      { source: "/the-latest", destination: "/about", permanent: true },
      { source: "/features", destination: "/about", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
      // Old album lists and albums. One old album address used a different name.
      { source: "/weddings", destination: "/gallery?tab=weddings", permanent: true },
      { source: "/events", destination: "/gallery?tab=events", permanent: true },
      {
        source: "/events/public-schools-hawaii-5e9ac",
        destination: "/gallery/events/the-knot-mixer",
        permanent: true,
      },
      { source: "/weddings/:slug", destination: "/gallery/weddings/:slug", permanent: true },
      { source: "/events/:slug", destination: "/gallery/events/:slug", permanent: true },
    ];
  },
  devIndicators: false,
  images: {
    // Our own pre-made sizes (scripts/build-image-variants.mjs), not Vercel's paid optimizer.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    qualities: [75, 84, 85, 90, 92],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "static.showit.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
