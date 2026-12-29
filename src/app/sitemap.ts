import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { blogPosts, toolPages, useCasePages } from "@/lib/seo-content";
import { writingGuidePath, writingTopics } from "@/lib/writing-topics";
import {
  languagePagePath,
  languagePages,
} from "@/lib/pseo/language-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const yearly = new Date();
  yearly.setFullYear(yearly.getFullYear() - 1);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteConfig.url,                    lastModified: now, changeFrequency: "weekly",  priority: 1.0 },
    { url: `${siteConfig.url}/humanize`,      lastModified: now, changeFrequency: "weekly",  priority: 0.9 },
    { url: `${siteConfig.url}/pricing`,       lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/detectors`,     lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/faq`,           lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/contact`,       lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/blog`,          lastModified: now, changeFrequency: "weekly",  priority: 0.8 },
    { url: `${siteConfig.url}/writing-guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/languages`,     lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/tools`,         lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/use-cases`,     lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteConfig.url}/terms`,         lastModified: yearly, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${siteConfig.url}/privacy`,       lastModified: yearly, changeFrequency: "yearly",  priority: 0.3 },
    { url: `${siteConfig.url}/cookies`,       lastModified: yearly, changeFrequency: "yearly",  priority: 0.2 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const toolRoutes: MetadataRoute.Sitemap = toolPages.map((tool) => ({
    url: `${siteConfig.url}/tools/${tool.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const useCaseRoutes: MetadataRoute.Sitemap = useCasePages.map((uc) => ({
    url: `${siteConfig.url}/use-cases/${uc.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const pseoRoutes: MetadataRoute.Sitemap = writingTopics.map(({ slug }) => ({
    url: `${siteConfig.url}${writingGuidePath(slug)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const languageRoutes: MetadataRoute.Sitemap = languagePages.map((page) => ({
    url: `${siteConfig.url}${languagePagePath(page.slug)}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...blogRoutes,
    ...toolRoutes,
    ...useCaseRoutes,
    ...pseoRoutes,
    ...languageRoutes,
  ];
}

