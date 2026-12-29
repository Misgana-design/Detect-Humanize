import { getTask, tasks, type TaskDef, type TaskId } from "./tasks";
import { getWritingTopic } from "../writing-topics";

/**
 * Programmatic SEO: task × language pages.
 *
 * The competitor pattern exposes one URL per keyword modifier. This engine keeps one
 * page per (task, language) intent instead, so every URL owns a distinct search intent
 * and the page answers it with editing guidance specific to that language.
 */

export type LanguageDef = {
  code: string;
  slug: string;
  name: string;
  /** The detail a rewrite in this language is most likely to damage. */
  keepNote: string;
  /** Tone/register advice that only applies to this language. */
  toneAdvice: string;
  /** Script, direction, or variant facts the reader must know before pasting text. */
  mechanics: string;
  faq: { q: string; a: string };
};

export const languageDefs: LanguageDef[] = [
  {
    code: "en",
    slug: "english",
    name: "English",
    keepNote:
      "idioms and phrasal verbs you meant to use, regional spellings (US or UK), and named entities",
    toneAdvice:
      "Pick one regional spelling set before you start, because the rewrite will follow whatever the draft mixes.",
    mechanics:
      "English drafts usually arrive with mixed US and UK spellings and calque-free idiom already in place. The workspace edits wording, not dialect.",
    faq: {
      q: "Can I keep US spellings while humanizing?",
      a: "Yes. Set Auto-detect or English, paste your draft, and read the output for spellings. Restore any word the rewrite flipped to the other variant.",
    },
  },
  {
    code: "es",
    slug: "spanish",
    name: "Spanish",
    keepNote: "the tú/usted choice, accent marks, and gendered agreement",
    toneAdvice:
      "Decide tú or usted for the whole document first. A rewrite that switches between them mid-document reads as careless.",
    mechanics:
      "Accents change meaning (sí/si, él/el). Check every accented word against your original after the pass.",
    faq: {
      q: "Will the rewrite keep accent marks correct?",
      a: "The workspace works on Spanish text directly, but you should still compare accented words with your draft. Restore any accent that changed meaning.",
    },
  },
  {
    code: "fr",
    slug: "french",
    name: "French",
    keepNote: "agreement (gender and number), accents, and French punctuation spacing",
    toneAdvice:
      "Formal French tolerates long sentences better than English. Casual tone will shorten them, so choose it deliberately.",
    mechanics:
      "French uses narrow spaces before : ; ! ? and keeps guillemets « ». Check punctuation after any rewrite.",
    faq: {
      q: "Does the workspace handle French punctuation?",
      a: "It processes French text as-is. After a pass, check the spacing before colons and semicolons and the quotation marks, because those are easy to lose in a rewrite.",
    },
  },
  {
    code: "de",
    slug: "german",
    name: "German",
    keepNote: "noun capitalization, compound words, and grammatical case endings",
    toneAdvice:
      "Keep compounds that carry technical meaning. A rewrite that splits them into word chains can change register toward casual.",
    mechanics:
      "Every German noun keeps a capital letter. Verify capitals survived the rewrite before you use the text.",
    faq: {
      q: "Will compound nouns survive the rewrite?",
      a: "Often, but not always. Read each compound against your draft. If a split version changes the term you meant, paste the original compound back in.",
    },
  },
  {
    code: "it",
    slug: "italian",
    name: "Italian",
    keepNote: "verb conjugation, agreement, and elision (dell', l') where you wrote it",
    toneAdvice:
      "Formal register uses the lei form. Choose it deliberately if the draft is addressed to a client or an institution.",
    mechanics:
      "Elided prepositions are correct in some contexts and wrong in others. Compare elisions with your original after editing.",
    faq: {
      q: "Can I use this on formal Italian correspondence?",
      a: "Yes. Run the pass, then check that the lei form stayed consistent and that greetings and sign-offs kept their original wording.",
    },
  },
  {
    code: "pt",
    slug: "portuguese",
    name: "Portuguese",
    keepNote: "the pt-PT or pt-BR variant you wrote in, plus accents and agreement",
    toneAdvice:
      "State your variant by choosing your own vocabulary. The rewrite follows the draft, so a mixed draft produces mixed output.",
    mechanics:
      "European and Brazilian Portuguese differ in spelling agreement and vocabulary. Keep one variant throughout.",
    faq: {
      q: "Is the output pt-PT or pt-BR?",
      a: "The workspace follows the variant in your draft. If your draft mixes variants, normalize it before the pass, then run the edit.",
    },
  },
  {
    code: "nl",
    slug: "dutch",
    name: "Dutch",
    keepNote: "verb-final word order in subordinate clauses and ij spellings",
    toneAdvice:
      "Dutch business writing is direct. Casual tone suits blogs; keep Standard or Professional for reports.",
    mechanics:
      "Subordinate-clause word order is where careless edits show first. Reread every subordinate clause after the pass.",
    faq: {
      q: "Will word order stay grammatical?",
      a: "Check subordinate clauses yourself. If a rewrite moved the verb out of final position, restore the original clause.",
    },
  },
  {
    code: "ar",
    slug: "arabic",
    name: "Arabic",
    keepNote: "right-to-left direction, diacritics where present, and MSA versus dialect choice",
    toneAdvice:
      "Decide modern standard Arabic or a dialect before editing. A rewrite that mixes both registers is hard to fix afterwards.",
    mechanics:
      "Arabic text stays right-to-left through upload, editing, and export. Verify numerals and directional punctuation after the pass.",
    faq: {
      q: "Does the editor keep right-to-left text intact?",
      a: "Yes, the workspace accepts Arabic drafts and returns Arabic. Direction marks and numerals still deserve a read-through before you publish.",
    },
  },
  {
    code: "am",
    slug: "amharic",
    name: "Amharic",
    keepNote: "Ge'ez script spelling and loanword transliteration you chose",
    toneAdvice:
      "Amharic formal writing uses different courtesy forms than blogs. Pick Standard or Professional for institutional text.",
    mechanics:
      "Loanwords are transliterated differently by different writers. Keep your transliteration for names and technical terms.",
    faq: {
      q: "Can I edit Amharic drafts end to end?",
      a: "Yes. Paste or upload the draft, select Amharic in the language selector, and read the result against your original spellings for loanwords.",
    },
  },
  {
    code: "hi",
    slug: "hindi",
    name: "Hindi",
    keepNote: "Devanagari spelling, including nasalization and conjuncts",
    toneAdvice:
      "Formal Hindi and everyday Hindi differ in verb politeness. Fix the register before the editing pass.",
    mechanics:
      "Mixed Hindi-English drafts are common. Separate the passages you want edited from the English you want left alone.",
    faq: {
      q: "What happens to English words inside a Hindi draft?",
      a: "The pass edits the draft as one document. If you want certain English terms untouched, check them afterwards and restore them where the rewrite changed the wording.",
    },
  },
  {
    code: "zh",
    slug: "chinese",
    name: "Chinese",
    keepNote: "Simplified or Traditional choice, measure words, and full-width punctuation",
    toneAdvice:
      "Set your script variant in the draft itself. The rewrite follows the characters you paste.",
    mechanics:
      "Full-width punctuation （，。） differs from half-width. Check punctuation and spacing after editing.",
    faq: {
      q: "Does it support Simplified and Traditional Chinese?",
      a: "The workspace processes the characters you paste. Keep your variant consistent in the draft, and re-check punctuation after the pass.",
    },
  },
  {
    code: "ja",
    slug: "japanese",
    name: "Japanese",
    keepNote: "keigo politeness level and kanji choices you made deliberately",
    toneAdvice:
      "Keigo errors are the most expensive rewrite damage. Use Standard tone on formal passages and verify politeness afterwards.",
    mechanics:
      "Kanji variants and full-width punctuation are preserved as pasted. Confirm particles survived any structural rewrite.",
    faq: {
      q: "Will keigo stay consistent?",
      a: "Check it yourself after the pass. If the politeness level drifted, restore the original sentence rather than editing the rewrite again.",
    },
  },
  {
    code: "ko",
    slug: "korean",
    name: "Korean",
    keepNote: "honorific endings and spacing rules (띄어쓰기)",
    toneAdvice:
      "Honorific level must match your reader. Formal reports keep the polite register throughout.",
    mechanics:
      "Korean spacing errors are common after rewrites. Reread particle spacing before publishing.",
    faq: {
      q: "Can I fix spacing after a rewrite?",
      a: "Yes, and you should plan to. Compare spacing around particles with your draft and correct the rewrite where it changed.",
    },
  },
];

export type LanguagePage = {
  slug: string;
  task: TaskId;
  taskLabel: string;
  languageName: string;
  languageCode: string;
  keyword: string;
  keywords: string[];
  title: string;
  h1: string;
  description: string;
  intro: string;
  keepNote: string;
  toneAdvice: string;
  mechanics: string;
  purpose: string;
  workspace: string;
  steps: string[];
  faqs: { q: string; a: string }[];
  relatedGuideSlugs: string[];
  relatedLanguageSlugs: string[];
};

export function languagePagePath(slug: string) {
  return `/languages/${slug}`;
}

const RELATED_AUDIENCE_SLUGS = ["students", "seo", "bloggers"];

function buildPage(task: TaskDef, language: LanguageDef): LanguagePage {
  const phrase = `${task.h1Stem} in ${language.name}`;
  return {
    slug: `${task.slugVerb}-in-${language.slug}`,
    task: task.id,
    taskLabel: task.label,
    languageName: language.name,
    languageCode: language.code,
    keyword: `${task.keyword} in ${language.name}`,
    keywords: [
      `${task.keyword} in ${language.name}`,
      ...task.synonyms.map((synonym) => `${synonym} in ${language.name}`),
      `${task.keyword} ${language.name}`,
      `${task.slugVerb} ${language.slug}`,
    ],
    title: phrase,
    h1: phrase,
    description: `${task.label} ${language.name} text while keeping ${language.keepNote.split(",")[0]}. Guidance for ${language.name} script, register, and punctuation.`,
    intro: `${task.purpose} This page adds what matters in ${language.name}: ${language.mechanics}`,
    keepNote: language.keepNote,
    toneAdvice: language.toneAdvice,
    mechanics: language.mechanics,
    purpose: task.purpose,
    workspace: task.workspace,
    steps: [
      "Paste your draft, or upload a TXT, MD, RTF, DOCX, or PDF up to 10MB.",
      `Select ${language.name} in the language selector, or leave Auto-detect if the draft is single-language.`,
      task.workspace,
    ],
    faqs: [
      language.faq,
      task.faqQuestion ? { q: task.faqQuestion, a: task.faqAnswer } : null,
    ].filter((faq): faq is { q: string; a: string } => Boolean(faq)),
    relatedGuideSlugs: RELATED_AUDIENCE_SLUGS.map((audienceSlug) =>
      getWritingTopic(`${task.slugVerb}-for-${audienceSlug}`)?.slug,
    ).filter((slug): slug is string => Boolean(slug)),
    relatedLanguageSlugs: tasks
      .filter((other) => other.id !== task.id)
      .map((other) => `${other.slugVerb}-in-${language.slug}`),
  };
}

export const languagePages: LanguagePage[] = tasks.flatMap((task) =>
  languageDefs.map((language) => buildPage(task, language)),
);

export function getLanguagePage(slug: string) {
  return languagePages.find((page) => page.slug === slug);
}

export function languagePageGroups() {
  return languageDefs.map((language) => ({
    language,
    pages: tasks.map((task) => getLanguagePage(`${task.slugVerb}-in-${language.slug}`)),
  }));
}

export function relatedLanguagePages(page: LanguagePage) {
  const sameLanguage = page.relatedLanguageSlugs
    .map((slug) => getLanguagePage(slug))
    .filter((item): item is LanguagePage => Boolean(item));
  const sameTask = languageDefs
    .filter((language) => language.slug !== page.slug.split("-in-")[1])
    .slice(0, 3)
    .map((language) => getLanguagePage(`${getTask(page.task).slugVerb}-in-${language.slug}`))
    .filter((item): item is LanguagePage => Boolean(item));
  return [...sameLanguage, ...sameTask];
}
