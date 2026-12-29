import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildMetadata,
} from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import {
  getLanguagePage,
  languagePagePath,
  languagePages,
  relatedLanguagePages,
} from "@/lib/pseo/language-pages";
import { writingGuidePath } from "@/lib/writing-topics";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return languagePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getLanguagePage((await params).slug);
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: page.description,
    path: languagePagePath(page.slug),
    keywords: page.keywords,
  });
}

export default async function LanguageTopicPage({ params }: Props) {
  const page = getLanguagePage((await params).slug);
  if (!page) notFound();
  const path = languagePagePath(page.slug);
  const related = relatedLanguagePages(page);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-900">
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Languages", path: "/languages" },
          { name: page.h1, path },
        ])}
      />
      <StructuredData
        data={buildFaqJsonLd(page.faqs.map((faq) => ({ question: faq.q, answer: faq.a })))}
      />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
        <Link href="/languages" className="underline">Languages</Link>
        {" / "}
        {page.languageName}
        {" / "}
        {page.taskLabel}
      </nav>
      <header className="mb-10">
        <p className="mb-2 text-sm font-semibold text-indigo-700">{page.keyword}</p>
        <h1 className="text-4xl font-bold tracking-tight">{page.h1}</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{page.intro}</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/humanize"
            className="inline-block rounded-lg bg-indigo-700 px-5 py-3 font-semibold text-white"
          >
            Open the writing workspace
          </Link>
          <Link
            href="/pricing"
            className="inline-block rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700"
          >
            See plans and word limits
          </Link>
        </div>
        <p className="mt-3 text-sm text-slate-500">
          Free plan: 250 words per month, no credit card. Uploads up to 10MB in TXT, MD, RTF, DOCX, or PDF.
        </p>
      </header>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">What to keep in {page.languageName}</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          Keep {page.keepNote}. The workspace changes wording. It cannot know which details are
          allowed to change in your document.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Before you run the pass</h2>
        <p className="mt-4 leading-relaxed text-slate-700">{page.toneAdvice}</p>
        <p className="mt-2 leading-relaxed text-slate-700">{page.mechanics}</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Run it in the workspace</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-slate-700">
          {page.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="mb-10 rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <h2 className="text-xl font-bold">Then check the output</h2>
        <p className="mt-2 text-slate-700">{page.workspace}</p>
        <Link
          href="/humanize"
          className="mt-4 inline-block rounded-lg bg-indigo-700 px-5 py-3 font-semibold text-white"
        >
          Open the writing workspace
        </Link>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Questions</h2>
        <div className="mt-4 space-y-5">
          {page.faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Same job, another language</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                className="rounded-full border border-slate-200 px-4 py-2 text-sm text-indigo-700 hover:bg-indigo-50"
                href={languagePagePath(item.slug)}
              >
                {item.h1}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-2xl font-bold">Reader-specific guides for this job</h2>
        <ul className="mt-4 space-y-2">
          {page.relatedGuideSlugs.map((slug) => (
            <li key={slug}>
              <Link className="text-indigo-700 underline" href={writingGuidePath(slug)}>
                {slug.replace(/-/g, " ")}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate-600">
          Also compare supported detectors on the{" "}
          <Link href="/detectors" className="text-indigo-700 underline">detectors page</Link>.
        </p>
      </section>
    </main>
  );
}
