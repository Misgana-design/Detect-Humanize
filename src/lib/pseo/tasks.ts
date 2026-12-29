export type TaskId = "humanize" | "paraphrase" | "rewrite";

export type TaskDef = {
  id: TaskId;
  /** URL segment before `-for-`. */
  slugVerb: string;
  /** Short label used in navigation. */
  label: string;
  /** Metadata title stem. Kept short so "| Text Humanica" still fits. */
  titleStem: string;
  /** Visible H1 stem. */
  h1Stem: string;
  /** Primary query this page should satisfy. */
  keyword: string;
  /** Near-synonyms covered by this page instead of separate URLs. */
  synonyms: string[];
  purpose: string;
  workspace: string;
  faqQuestion: string;
  faqAnswer: string;
};

export const tasks: TaskDef[] = [
  {
    id: "humanize",
    slugVerb: "humanize-ai-text",
    label: "Humanize",
    titleStem: "Humanize AI text",
    h1Stem: "Humanize AI text",
    keyword: "humanize AI text",
    synonyms: ["AI humanizer", "AI text humanizer", "AI content humanizer", "AI writing humanizer"],
    purpose:
      "Humanizing is for a draft that already says the right thing, but every sentence is the same length and the transitions could belong to any topic.",
    workspace:
      "Run the humanizer so the rhythm changes. Then read the result against the original and put back any detail that was smoothed away.",
    faqQuestion: "Is humanizing the same as paraphrasing?",
    faqAnswer:
      "No. A humanize pass is aimed at rhythm and stock phrasing. A paraphrase pass is aimed at restating the wording. Both still need a human check for facts.",
  },
  {
    id: "paraphrase",
    slugVerb: "paraphrase-ai-text",
    label: "Paraphrase",
    titleStem: "Paraphrase AI text",
    h1Stem: "Paraphrase AI text",
    keyword: "AI paraphraser",
    synonyms: ["paraphrase AI", "AI paraphraser", "AI rewriter alternative"],
    purpose:
      "Paraphrasing is for a passage you are allowed to restate. The wording should change, and the names, numbers, conditions, and limits should stay.",
    workspace:
      "Generate a restatement, then compare it line by line with the source. If a condition or number moved, restore it from the original.",
    faqQuestion: "Will a paraphrase keep my citations?",
    faqAnswer:
      "Treat citations, quotes, and data as fixed. The workspace rewrites prose. Check every reference against the source before you use the paragraph.",
  },
  {
    id: "rewrite",
    slugVerb: "rewrite-ai-drafts",
    label: "Rewrite",
    titleStem: "Rewrite AI drafts",
    h1Stem: "Rewrite AI drafts",
    keyword: "AI rewriter",
    synonyms: ["rewrite AI", "AI rewriting", "AI content rewriter"],
    purpose:
      "Rewriting is for a draft that buries the point. Change the order and the emphasis, then confirm the revision did not invent a fact, a date, or a promise.",
    workspace:
      "After the rewrite, move the main point to the first sentence if the tool did not. Delete any claim that was not in your notes.",
    faqQuestion: "When should I rewrite instead of humanize?",
    faqAnswer:
      "Rewrite when the structure is wrong: the ask is at the bottom, the result is missing, or several ideas share one paragraph. Humanize when the structure is fine and only the voice sounds mechanical.",
  },
];

export function getTask(id: TaskId) {
  const task = tasks.find((item) => item.id === id);
  if (!task) throw new Error(`Unknown task: ${id}`);
  return task;
}
