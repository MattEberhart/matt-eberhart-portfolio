/** @type {import('next').NextConfig} */
const nextConfig = {
  // Send titles and descriptions in <head> to everyone. Otherwise Workers streams them later in the page.
  htmlLimitedBots: /.*/,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Keep the workers.dev copy out of search results; only the real domain should be indexed.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "matt-eberhart-portfolio.bndr.workers.dev" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ]
  },
}

export default nextConfig
