import { siteConfig } from "@/lib/site";
import { blogPosts } from "@/lib/seo-content";
import { writingGuidePath, writingTopics } from "@/lib/writing-topics";
import { languagePagePath, languagePages } from "@/lib/pseo/language-pages";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export async function GET() {
  const host = siteConfig.url;

  const blogItems = blogPosts.map((post) => ({
    title: post.title,
    link: `${host}/blog/${post.slug}`,
    description: post.description,
    pubDate: new Date(post.updatedAt),
  }));

  const guideItems = writingTopics.slice(0, 30).map((topic) => ({
    title: topic.h1,
    link: `${host}${writingGuidePath(topic.slug)}`,
    description: topic.description,
    pubDate: new Date(),
  }));

  const languageItems = languagePages.slice(0, 15).map((page) => ({
    title: page.h1,
    link: `${host}${languagePagePath(page.slug)}`,
    description: page.description,
    pubDate: new Date(),
  }));

  const items = [...blogItems, ...guideItems, ...languageItems];

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(siteConfig.name)}</title>
    <link>${host}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    ${items
      .map(
        (item) => `
    <item>
      <title><![CDATA[${item.title}]]></title>
      <link>${item.link}</link>
      <description><![CDATA[${item.description}]]></description>
      <pubDate>${item.pubDate.toUTCString()}</pubDate>
      <guid>${item.link}</guid>
    </item>`,
      )
      .join("")}
  </channel>
</rss>`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
