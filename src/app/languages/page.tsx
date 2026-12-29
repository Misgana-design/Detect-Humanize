import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { languagePageGroups, languagePagePath } from "@/lib/pseo/language-pages";

export const metadata: Metadata = buildMetadata({
  title: "Humanize, paraphrase, or rewrite AI text by language",
  description:
    "Editing guidance for AI-assisted drafts in 13 languages. One page per editing job and language, with script, register, and punctuation notes.",
  path: "/languages",
  keywords: [
    "humanize AI text in Spanish",
    "AI humanizer in Arabic",
    "paraphrase AI text in German",
    "rewrite AI drafts in Japanese",
  ],
});

export default function LanguagesHub() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-bold">Editing AI drafts in your language</h1>
      <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
        The workspace accepts drafts in 13 languages plus auto-detection. Each page below pairs one
        editing job (humanize, paraphrase, or rewrite) with the notes that matter in that language:
        what to keep, which register to pick, and which punctuation to re-check.
      </p>
      {languagePageGroups().map(({ language, pages }) => (
        <section key={language.slug} className="mt-10">
          <h2 className="text-2xl font-bold">{language.name}</h2>
          <p className="mt-1 text-sm text-slate-600">{language.mechanics}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pages.map(
              (page) =>
                page && (
                  <li key={page.slug}>
                    <Link
                      className="inline-block rounded-full border border-indigo-200 px-3 py-1 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
                      href={languagePagePath(page.slug)}
                    >
                      {page.taskLabel} in {language.name}
                    </Link>
                  </li>
                ),
            )}
          </ul>
        </section>
      ))}
      <section className="mt-12 rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <h2 className="text-xl font-bold">Reader-specific guides</h2>
        <p className="mt-2 text-sm text-slate-700">
          Editing jobs also vary by reader, not only by language. The writing guides cover the same
          three jobs for students, teachers, researchers, marketers, and 19 other audiences.
        </p>
        <Link
          href="/writing-guides"
          className="mt-4 inline-block rounded-lg bg-indigo-700 px-5 py-3 font-semibold text-white"
        >
          Browse writing guides
        </Link>
      </section>
    </main>
  );
}
