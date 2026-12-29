import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // FIX: Enable the compiler to stop heavy re-renders in React 19!
  reactCompiler: true,

  async redirects() {
    const guides: Record<string, string> = {
      "ai-email-editor": "humanize-ai-text-for-email-writing",
      "ai-blog-editor": "humanize-ai-text-for-bloggers",
      "ai-marketing-copy-editor": "humanize-ai-text-for-marketing",
      "ai-research-writing-editor": "humanize-ai-text-for-research-papers",
      "ai-social-post-editor": "humanize-ai-text-for-social-media",
      "ai-professional-writing-editor": "humanize-ai-text-for-professionals",
      "ai-article-editor": "humanize-ai-text-for-articles",
      "ai-friendly-tone-editor": "humanize-ai-text-for-content-creators",
      "ai-academic-writing-editor": "humanize-ai-text-for-academic-writing",
      "ai-humanizer-for-email-writing": "humanize-ai-text-for-email-writing",
      "ai-content-humanizer-for-bloggers": "humanize-ai-text-for-bloggers",
      "ai-humanizer-for-marketing": "humanize-ai-text-for-marketing",
      "ai-humanizer-for-research-papers": "humanize-ai-text-for-research-papers",
      "ai-humanizer-for-social-media": "humanize-ai-text-for-social-media",
      "ai-humanizer-for-professionals": "humanize-ai-text-for-professionals",
      "ai-humanizer-for-articles": "humanize-ai-text-for-articles",
      "ai-humanizer-for-academic-writing": "humanize-ai-text-for-academic-writing",
    };
    return Object.entries(guides).map(([source, destination]) => ({
      source: `/tools/pseo/${source}`,
      destination: `/writing-guides/${destination}`,
      permanent: true,
    }));
  },

  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },

  // Security best practice
  poweredByHeader: false,

  // Allow ngrok dev tunnel (silences the cross-origin warning in dev)
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok.io"],
};

export default nextConfig;

