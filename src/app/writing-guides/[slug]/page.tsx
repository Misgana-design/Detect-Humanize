import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/seo/StructuredData";
import { getWritingTopic, relatedWritingTopics, writingGuidePath, writingTopics } from "@/lib/writing-topics";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return writingTopics.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getWritingTopic((await params).slug);
  if (!topic) return {};
  return buildMetadata({
    title: topic.title,
    description: topic.description,
    path: writingGuidePath(topic.slug),
    keywords: topic.keywords,
  });
}

export default async function WritingGuidePage({ params }: Props) {
  const topic = getWritingTopic((await params).slug);
  if (!topic) notFound();
  const related = relatedWritingTopics(topic);
  const path = writingGuidePath(topic.slug);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-900">
      <StructuredData
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Writing guides", path: "/writing-guides" },
          { name: topic.h1, path },
        ])}
      />
      <StructuredData data={buildFaqJsonLd(topic.faqs.map((faq) => ({ question: faq.q, answer: faq.a })))} />
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-600">
        <Link href="/writing-guides" className="underline">Writing guides</Link>
        {" / "}
        {topic.category}
        {" / "}
        {topic.audienceName}
      </nav>
      <header className="mb-10">
        <p className="mb-2 text-sm font-semibold text-indigo-700">{topic.keyword}</p>
        <h1 className="text-4xl font-bold tracking-tight">{topic.h1}</h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{topic.intro}</p>
        <p className="mt-3 text-sm text-slate-500">{topic.synonymsLine}</p>
        <Link href="/humanize" className="mt-5 inline-block rounded-lg bg-indigo-700 px-5 py-3 font-semibold text-white">
          Open the writing workspace
        </Link>
      </header>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">What to preserve</h2>
        <p className="mt-4 leading-relaxed text-slate-700">
          For {topic.audienceName}, keep {topic.keeps}. The workspace changes wording. It does not know which details are allowed to change.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Editing checklist</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
          {topic.checks.map((check) => <li key={check}>{check}</li>)}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">An original example</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold">Draft</h3>
            <p className="mt-2 leading-relaxed">{topic.before}</p>
          </div>
          <div className="rounded-xl bg-indigo-50 p-5">
            <h3 className="font-semibold">Possible revision</h3>
            <p className="mt-2 leading-relaxed">{topic.after}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{topic.note} This example was written for this guide. It is not a customer quote.</p>
      </section>

      <section className="mb-10 rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <h2 className="text-xl font-bold">Try this edit on your own draft</h2>
        <p className="mt-2 text-sm text-slate-700">
          Paste the {topic.audienceName} draft you have open, pick the {topic.tone} tone, and compare
          the result with the checklist above. Free plan: 250 words per month, no credit card.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Link href="/humanize" className="inline-block rounded-lg bg-indigo-700 px-5 py-3 font-semibold text-white">
            Open the writing workspace
          </Link>
          <Link href="/pricing" className="inline-block rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700">
            See plans and word limits
          </Link>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Run it in the workspace</h2>
        <p className="mt-4 text-slate-700">Recommended tone: {topic.tone}.</p>
        <ol className="mt-4 list-decimal space-y-2 pl-6 text-slate-700">
          {topic.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Review before you use it</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-700">
          {topic.review.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold">Questions</h2>
        <div className="mt-4 space-y-5">
          {topic.faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-2 leading-relaxed text-slate-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold">Related guides</h2>
        <ul className="mt-4 space-y-2">
          {related.map((item) => (
            <li key={item.slug}>
              <Link className="text-indigo-700 underline" href={writingGuidePath(item.slug)}>{item.h1}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate-600">
          Editing the same kind of draft in another language? See the{" "}
          <Link href="/languages" className="text-indigo-700 underline">language guides</Link>, or compare
          the tools involved on the{" "}
          <Link href="/detectors" className="text-indigo-700 underline">detectors page</Link>.
        </p>
      </section>
    </main>
  );
}
