import { audiences, getAudience, type AudienceDef } from "./pseo/audiences";
import { getTask, tasks, type TaskDef, type TaskId } from "./pseo/tasks";

export type WritingTopic = {
  slug: string;
  task: TaskId;
  keyword: string;
  keywords: string[];
  category: AudienceDef["category"];
  audienceId: string;
  audienceName: string;
  title: string;
  h1: string;
  description: string;
  tone: AudienceDef["tone"];
  intro: string;
  synonymsLine: string;
  keeps: string;
  checks: string[];
  before: string;
  after: string;
  note: string;
  steps: string[];
  review: string[];
  faqs: { q: string; a: string }[];
};

export function writingGuidePath(slug: string) {
  return `/writing-guides/${slug}`;
}

function buildTopic(task: TaskDef, audience: AudienceDef): WritingTopic {
  const example = audience.examples[task.id];
  const phrase = `${task.h1Stem} for ${audience.name}`;
  const title = `${task.titleStem} for ${audience.name}`;
  return {
    slug: `${task.slugVerb}-for-${audience.slug}`,
    task: task.id,
    keyword: `${task.keyword} for ${audience.name}`,
    keywords: [
      `${task.keyword} for ${audience.name}`,
      ...task.synonyms.map((synonym) => `${synonym} for ${audience.name}`),
    ],
    category: audience.category,
    audienceId: audience.id,
    audienceName: audience.name,
    title,
    h1: phrase,
    description: `${task.label} ${audience.doc} for ${audience.name}. ${audience.outcome}`,
    tone: audience.tone,
    intro: `${task.purpose} ${audience.context}`,
    synonymsLine: `Searches for ${task.synonyms.slice(0, 3).join(", ")} belong on this page when the reader is ${audience.name}.`,
    keeps: audience.keeps,
    checks: audience.checks,
    before: audience.before,
    after: example.after,
    note: example.note,
    steps: [
      `Paste ${audience.doc} into the workspace, or upload a TXT, MD, RTF, DOCX, or PDF up to 10MB.`,
      `Choose the ${audience.tone} tone. Free accounts can use Standard or Casual. The other tones, including ${audience.tone === "Standard" || audience.tone === "Casual" ? "Professional and Academic" : audience.tone}, are on paid plans.`,
      task.workspace,
    ],
    review: audience.review,
    faqs: [
      ...audience.faqs,
      { q: task.faqQuestion, a: task.faqAnswer },
      {
        q: "What does it cost to run this pass?",
        a: "The free plan includes 250 words per month with single-pass editing. Paid plans raise the monthly volume and the per-input limit (Pro 1,500 words, Ultra 2,500), and add tones and re-runs. Current prices are on the pricing page.",
      },
      {
        q: "Do I need an account before I can try it?",
        a: "You can paste a draft into the workspace on the free plan without a credit card. An account is needed to keep history and to use paid plans.",
      },
    ],
  };
}

export const writingTopics: WritingTopic[] = tasks.flatMap((task) =>
  audiences.map((audience) => buildTopic(task, audience)),
);

export function getWritingTopic(slug: string) {
  return writingTopics.find((topic) => topic.slug === slug);
}

export function relatedWritingTopics(topic: WritingTopic) {
  const audience = getAudience(topic.audienceId);
  const sameReader = tasks
    .filter((task) => task.id !== topic.task)
    .map((task) => getWritingTopic(`${task.slugVerb}-for-${topic.audienceId}`))
    .filter((item): item is WritingTopic => Boolean(item));
  const relatedIds = audience?.related ?? [];
  const sameTask = relatedIds
    .map((id) => {
      const related = getAudience(id);
      const task = getTask(topic.task);
      return related ? getWritingTopic(`${task.slugVerb}-for-${related.slug}`) : undefined;
    })
    .filter((item): item is WritingTopic => Boolean(item));
  return [...sameReader, ...sameTask].slice(0, 5);
}

export const writingGuideGroups = (["Academic", "Publishing", "Workplace", "Social"] as const).map(
  (category) => ({
    category,
    audiences: audiences
      .filter((audience) => audience.category === category)
      .map((audience) => ({
        ...audience,
        topics: tasks.map((task) => getWritingTopic(`${task.slugVerb}-for-${audience.slug}`)!),
      })),
  }),
);
