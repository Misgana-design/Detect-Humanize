# Writing guide SEO

## Source analysis

The supplied URL list contains 1,000 URLs, of which 993 use the humanize path. The sitemap also contains 1,000 entries. Repeated path terms include AI humanizer, AI content humanizer, AI bypass and AI humanize. Recurring entities include academic writing, research papers, email writing, articles, bloggers, businesses, teachers and social platforms.

The dominant inferred URL pattern is /humanize/{keyword}-for-{entity}. The paths suggest a tool-intent landing page with audience or task variants. The live example pages could not be retrieved, so their actual headings and sections remain unverified. No competitor claims or copy are used.

## Product approach

The existing Text Humanica workspace supports text revision, tone selection and document uploads. The new guides focus on distinct editing tasks. Each page includes an editing checklist, an original illustrative revision with an explanation, a workspace workflow, a relevant question and related guides. The hub groups guides by task category.

The initial keyword map lives in src/lib/writing-topics.ts. Add a page only when it has a distinct task, original example and useful review guidance. Avoid multiplying synonyms or publishing pages for features that are unavailable.

## Discovery and migration

The guide hub is linked from the footer. The sitemap includes the hub and curated guide routes. Each guide has its own title, description and canonical URL. Related links favor the same category and are deterministic.

The old generated catalog is no longer published by the guide route. Selected closely related legacy URLs redirect permanently in next.config.ts. Other old URLs return 404. Before deployment, compare the old catalog with Search Console traffic and add redirects only where the destination meets the same intent. Update external links where possible.

## Measurement

After deployment, submit the sitemap and monitor indexed pages, query impressions, clicks and workspace visits from each guide. Review pages with overlapping queries and consolidate where appropriate. Search demand and rankings have not been validated.
