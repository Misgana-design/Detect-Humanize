import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { writingGuideGroups, writingGuidePath } from "@/lib/writing-topics";

export const metadata: Metadata = buildMetadata({
  title: "Writing and editing guides",
  description:
    "Humanize, paraphrase, or rewrite an AI draft for a specific reader. Each guide has its own checklist, example, and review step.",
  path: "/writing-guides",
});

export default function WritingGuides() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-bold">Writing and editing guides</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
        Each page is one editing job for one reader: humanize, paraphrase, or rewrite. Synonym keywords point here instead of getting a separate thin URL.
      </p>
      {writingGuideGroups.map((group) => (
        <section key={group.category} className="mt-12">
          <h2 className="text-2xl font-bold">{group.category}</h2>
          <div className="mt-4 space-y-4">
            {group.audiences.map((audience) => (
              <article key={audience.id} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-semibold capitalize text-slate-900">{audience.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{audience.outcome}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {audience.topics.map((topic) => (
                    <li key={topic.slug}>
                      <Link
                        className="inline-block rounded-full border border-indigo-200 px-3 py-1 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
                        href={writingGuidePath(topic.slug)}
                      >
                        {topic.task === "humanize" ? "Humanize" : topic.task === "paraphrase" ? "Paraphrase" : "Rewrite"}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
