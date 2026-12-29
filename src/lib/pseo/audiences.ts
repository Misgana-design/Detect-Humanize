import type { TaskId } from "./tasks";

export type AudienceExample = Record<TaskId, { after: string; note: string }>;

export type AudienceDef = {
  id: string;
  /** URL segment after `-for-`. */
  slug: string;
  name: string;
  category: "Academic" | "Publishing" | "Workplace" | "Social";
  /** Noun used in sentences, e.g. "a class draft". */
  doc: string;
  tone: "Standard" | "Casual" | "Professional" | "Academic" | "Formal" | "Creative" | "Friendly" | "Storytelling";
  keeps: string;
  outcome: string;
  context: string;
  checks: string[];
  before: string;
  examples: AudienceExample;
  review: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const audiences: AudienceDef[] = [
  {
    id: "students",
    slug: "students",
    name: "students",
    category: "Academic",
    doc: "a class draft",
    tone: "Academic",
    keeps: "the assignment prompt, the sources you actually read, and the limits of your claim",
    outcome: "Keep the assignment's facts and your own citations, then read the revision before you turn it in.",
    context:
      "Student drafts often open with a broad claim about why a topic matters, then repeat it in every paragraph. A useful edit names the course-specific point and leaves the evidence you collected in place.",
    checks: [
      "Answer the prompt in the first few sentences.",
      "Keep quotations and page numbers attached to the source you used.",
      "Do not let the revision add a study, a date, or a statistic.",
      "Follow your school's rules on AI assistance and disclosure.",
    ],
    before:
      "The assignment demonstrates that renewable energy is very important in today's society and has many benefits that cannot be ignored.",
    examples: {
      humanize: {
        after: "This paper looks at campus fuel costs, which is a concrete reason to discuss renewable energy.",
        note: "The stock opener is gone. The campus example has to be your example, not one the tool invented.",
      },
      paraphrase: {
        after: "The draft argues that renewable energy deserves attention because its benefits are practical, not because it is vaguely important.",
        note: "The restatement still needs your evidence. A paraphrase is not a new source.",
      },
      rewrite: {
        after: "Start with the campus fuel bill. The general claim that renewable energy is important can be cut.",
        note: "The rewrite changes the order so the specific point leads. Check that the bill is in your notes.",
      },
    },
    review: [
      "Match every citation to a source you opened.",
      "Remove any sentence that answers a question the prompt did not ask.",
      "Read it aloud once. If a paragraph is smoother than your sources support, narrow the claim.",
    ],
    faqs: [
      {
        q: "Can I submit a humanized essay as my own work?",
        a: "Only if your instructor or school allows that kind of help, and only after you have checked the argument yourself. The workspace edits wording. It does not make the work yours.",
      },
      {
        q: "What should I do with a draft longer than my plan allows?",
        a: "Work in sections. Free plans allow 250 words per input, Pro allows 1,500, and Ultra allows 2,500. Join the sections and reread the transitions.",
      },
    ],
    related: ["college-essays", "essays", "academic-writing"],
  },
  {
    id: "teachers",
    slug: "teachers",
    name: "teachers",
    category: "Academic",
    doc: "a class handout or comment",
    tone: "Professional",
    keeps: "the requirement, the due date, and the grading criteria",
    outcome: "Keep the requirement and the due date exact, and cut language students have to decode.",
    context:
      "Notes to students often hide the actual task inside phrases like 'it is essential to understand.' Students need the action, the deadline, and the example.",
    checks: [
      "State what the student must do, not what they must appreciate.",
      "Leave dates, point values, and rubric rows unchanged.",
      "Use one term for the assignment throughout the page.",
      "Check that a friendlier sentence did not drop a requirement.",
    ],
    before:
      "It is essential for students to understand that the rubric is a comprehensive tool designed to facilitate the assessment process.",
    examples: {
      humanize: {
        after: "The rubric shows how the essay will be graded. Read it before you draft.",
        note: "The revision says what the rubric is for. Confirm the instruction matches the rubric you attached.",
      },
      paraphrase: {
        after: "Students should use the rubric as the guide for how their essay is assessed.",
        note: "The meaning stays. 'Should' is still an instruction, so make sure that is what you meant.",
      },
      rewrite: {
        after: "Read the rubric before you draft. It is the grading guide, not a form to check at the end.",
        note: "The action now comes first. Leave the point values in the rubric itself.",
      },
    },
    review: [
      "Compare dates with the syllabus.",
      "Do not let a rewrite soften a required step into a suggestion.",
      "Keep student names out of examples you paste into a shared tool.",
    ],
    faqs: [
      {
        q: "Can I edit feedback comments in bulk?",
        a: "The dashboard bulk workspace can run the same tone across several comments. Read each comment afterward so a student's name and score stay correct.",
      },
      {
        q: "Which tone fits a parent email?",
        a: "Professional or Formal. Friendly is useful for a short reminder, as long as the request and the date stay intact.",
      },
    ],
    related: ["students", "academic-writing", "email-writing"],
  },
  {
    id: "academic-writing",
    slug: "academic-writing",
    name: "academic writing",
    category: "Academic",
    doc: "an academic paragraph",
    tone: "Academic",
    keeps: "hedging, technical terms, and the scope of the evidence",
    outcome: "Keep the hedge and the technical terms. Do not turn a limited finding into a general rule.",
    context:
      "Academic drafts pick up stacked hedges ('may potentially indicate') or, after a rewrite, lose the hedge entirely. The edit should be shorter without becoming more certain than the study.",
    checks: [
      "Keep words such as 'suggest' and 'in this sample' if that is what the evidence supports.",
      "Do not replace a defined term with a casual synonym.",
      "Keep quotation marks exactly where the source had them.",
      "Check the journal or department style after the prose edit, not before.",
    ],
    before:
      "The literature suggests that there is a significant relationship between sleep duration and academic performance among university students.",
    examples: {
      humanize: {
        after: "Studies link longer sleep with better grades among university students.",
        note: "'Significant' was doing statistical work. Put it back if you mean a statistical result, and cite the study.",
      },
      paraphrase: {
        after: "Published studies report that university students who sleep longer tend to earn higher grades.",
        note: "The paraphrase names the direction of the link. It still needs the citation.",
      },
      rewrite: {
        after: "University students who sleep longer tend to earn higher grades in the studies reviewed here. The size of that link varies by study.",
        note: "The second sentence keeps the limitation. Do not drop it for flow.",
      },
    },
    review: [
      "Reattach citations the rewrite separated from their claims.",
      "Search for new proper nouns. If you do not recognize one, delete the sentence.",
      "Keep the abstract, methods, and results in their required order.",
    ],
    faqs: [
      {
        q: "Will Academic tone match my field's style?",
        a: "It aims at formal explanatory prose. It will not apply APA, MLA, Chicago, or a journal template. Do that pass yourself.",
      },
      {
        q: "Should I humanize a methods section?",
        a: "Only for clarity. Methods should stay literal. If a step changes during the rewrite, restore the original step.",
      },
    ],
    related: ["research-papers", "thesis-writing", "students"],
  },
  {
    id: "college-essays",
    slug: "college-essays",
    name: "college essays",
    category: "Academic",
    doc: "a college essay draft",
    tone: "Storytelling",
    keeps: "a real incident, your reflection, and the word limit",
    outcome: "Keep one real incident and cut the sentence that could open anyone's application.",
    context:
      "Application drafts often announce a passion instead of showing the day that explains it. The useful edit starts with the event and stays inside the word limit.",
    checks: [
      "Open with a scene or a decision you can verify.",
      "Cut 'throughout my life' and 'the person I am today' unless a later sentence earns them.",
      "Keep names of schools, programs, and people accurate.",
      "Recount the word count after the edit.",
    ],
    before:
      "Throughout my life I have always been passionate about helping others, which has shaped me into the person I am today.",
    examples: {
      humanize: {
        after: "I started volunteering at the clinic because my brother needed a ride to his appointments.",
        note: "Use this shape only if the clinic and your brother are real. Do not keep an invented detail.",
      },
      paraphrase: {
        after: "Helping other people has interested me for a long time, and those experiences have changed how I make decisions.",
        note: "This is still general. Prefer the version that names the actual experience.",
      },
      rewrite: {
        after: "My brother needed rides to his appointments, so I started at the clinic. That is why I want to study nursing.",
        note: "The rewrite connects the scene to the application. Confirm the program name separately.",
      },
    },
    review: [
      "Delete any anecdote you cannot tell in an interview.",
      "Check the college's AI and authenticity policy before you submit.",
      "Leave the supplement's question visible while you edit so the answer stays on topic.",
    ],
    faqs: [
      {
        q: "Which tone fits a personal statement?",
        a: "Storytelling or Standard. Academic tone tends to flatten the first person, which is the opposite of what most personal statements need.",
      },
      {
        q: "Can the tool write the essay from a prompt?",
        a: "No. Paste a draft you wrote. The workspace revises that draft. It should not invent your biography.",
      },
    ],
    related: ["essays", "students", "writers"],
  },
  {
    id: "essays",
    slug: "essays",
    name: "essays",
    category: "Academic",
    doc: "an essay draft",
    tone: "Academic",
    keeps: "the thesis, the evidence, and the counterpoint you already chose",
    outcome: "Keep the thesis specific and do not let the closing paragraph become a list of both sides.",
    context:
      "Essay closings often collapse into 'there are both positive and negative impacts.' A better edit names the two effects the body actually demonstrated.",
    checks: [
      "Put the thesis where the reader can find it, usually after the setup.",
      "Make each body paragraph prove one part of that thesis.",
      "Keep the counterargument you researched, and answer it.",
      "Replace a vague conclusion with the finding from the body.",
    ],
    before:
      "In conclusion, it is evident that social media has both positive and negative impacts on teenagers.",
    examples: {
      humanize: {
        after: "Social media gives teenagers a way to stay in touch, and it also crowds out sleep.",
        note: "Name only the effects your paragraphs discussed. Add the sleep evidence if that sentence stays.",
      },
      paraphrase: {
        after: "The closing point is that teenage social media use helps and harms at the same time.",
        note: "This still hedges. Use it only as a bridge to the two specific effects.",
      },
      rewrite: {
        after: "Teenagers stay in touch on social media, and many of them sleep less because of it. Those are the two effects this essay supports.",
        note: "The rewrite refuses the generic closer. Check that both effects have a paragraph above.",
      },
    },
    review: [
      "Outline the revision in the margin. One paragraph, one job.",
      "Do not import a new critic or study in the final paragraph.",
      "If the essay is for a grade, apply the same school rules as any other AI-assisted edit.",
    ],
    faqs: [
      {
        q: "Can I humanize one paragraph and leave the rest?",
        a: "Yes. Editing the weakest paragraph is often safer than running the whole essay, because the voice stays closer to the rest of your draft.",
      },
      {
        q: "What if the thesis changes during the rewrite?",
        a: "Decide whether the new thesis is the one you can support. If it is not, paste your original thesis back in.",
      },
    ],
    related: ["college-essays", "academic-writing", "students"],
  },
  {
    id: "dissertations",
    slug: "dissertations",
    name: "dissertations",
    category: "Academic",
    doc: "a dissertation chapter",
    tone: "Formal",
    keeps: "the research design, the sample, and the chapter's job",
    outcome: "Say which method you used and which chapter the reader is in. Cut the announcement that a chapter will 'seek to provide an overview.'",
    context:
      "Chapter openings often spend a paragraph promising an overview. Committees want the design, the sample, and the boundary of the chapter.",
    checks: [
      "Name the method and the sample size if this chapter owns them.",
      "Do not change terms that are defined in chapter 1.",
      "Keep the contribution separate from the literature summary.",
      "Work in sections so a long chapter is not truncated by the input limit.",
    ],
    before:
      "This chapter will seek to provide a comprehensive overview of the methodological framework that was utilized in the study.",
    examples: {
      humanize: {
        after: "This chapter explains the methods the study used.",
        note: "Shorter is better only if the next sentences name the actual methods.",
      },
      paraphrase: {
        after: "The chapter summarizes the research methods chosen for the study.",
        note: "Still add the method by name. 'Methods chosen' is not yet specific.",
      },
      rewrite: {
        after: "The study used semi-structured interviews with 18 teachers. This chapter explains that choice and its limits.",
        note: "Keep this only when the sample and method match the protocol. Do not let the example overwrite your design.",
      },
    },
    review: [
      "Diff the revision against the approved proposal.",
      "Restore any limitation the smoother sentence removed.",
      "Leave captions, table numbers, and cross-references untouched.",
    ],
    faqs: [
      {
        q: "Is Formal tone enough for a dissertation?",
        a: "It is a prose setting, not a substitute for your supervisor's comments or your style guide. Use it on explanatory paragraphs, not on tables.",
      },
      {
        q: "How do I handle a 20,000-word chapter?",
        a: "Split by section. After each pass, reread the first and last sentence of the section so the argument still connects.",
      },
    ],
    related: ["thesis-writing", "research-papers", "academic-writing"],
  },
  {
    id: "thesis-writing",
    slug: "thesis-writing",
    name: "thesis writing",
    category: "Academic",
    doc: "a thesis paragraph",
    tone: "Academic",
    keeps: "the claim boundary: correlation, cause, or description",
    outcome: "Say whether you found a correlation or a cause. Do not let cleaner prose upgrade the claim.",
    context:
      "Thesis sentences pile up hedges until the result disappears, or a rewrite deletes the hedge and overclaims. The edit should leave one accurate verb.",
    checks: [
      "Choose 'suggest,' 'show,' or 'cause' on purpose.",
      "Keep the population and the time period next to the finding.",
      "Do not let an edit merge two hypotheses.",
      "Align the thesis statement in the introduction with the one in the conclusion.",
    ],
    before:
      "It can be argued that the findings may potentially indicate a possible correlation between the variables.",
    examples: {
      humanize: {
        after: "The findings suggest a correlation between the two variables.",
        note: "One hedge remains. That is intentional. Name the variables in the next sentence.",
      },
      paraphrase: {
        after: "One reading of the findings is that the two variables move together.",
        note: "'One reading' keeps the caution. Do not drop it if your test was limited.",
      },
      rewrite: {
        after: "The two variables move together in this sample. The thesis does not claim that one causes the other.",
        note: "Use the second sentence whenever a rewrite sounds more certain than your test.",
      },
    },
    review: [
      "Check the verb against the statistical test you ran.",
      "Make sure the thesis sentence and the abstract use the same claim.",
      "Ask your supervisor before you rely on an edited results paragraph.",
    ],
    faqs: [
      {
        q: "Can I use this on the results section?",
        a: "Use it to simplify syntax. Recheck every number, p-value, and direction of effect against the output file.",
      },
      {
        q: "What tone should a thesis use?",
        a: "Academic or Formal. Creative and Casual will fight the register most committees expect.",
      },
    ],
    related: ["dissertations", "research-papers", "academic-writing"],
  },
  {
    id: "research-papers",
    slug: "research-papers",
    name: "research papers",
    category: "Academic",
    doc: "a research paragraph",
    tone: "Academic",
    keeps: "the observation, the trial, and the decision not to guess",
    outcome: "Report what changed in which trial. Leave the cause out unless the paper tested it.",
    context:
      "Results sentences hide a simple change behind 'it was observed that.' The edit should be direct and should not invent an explanation.",
    checks: [
      "Name the trial, group, or condition.",
      "Keep units and sample sizes exactly as recorded.",
      "Separate the result from the discussion.",
      "Do not add a mechanism the paper did not test.",
    ],
    before: "It was observed that the measured values showed a decrease in the second trial.",
    examples: {
      humanize: {
        after: "The measured values decreased in the second trial.",
        note: "The sentence is shorter and still does not explain the drop. That is the right boundary.",
      },
      paraphrase: {
        after: "In the second trial, the recorded measurements were lower.",
        note: "'Lower' needs a comparison. Add 'than in the first trial' if that is what the table shows.",
      },
      rewrite: {
        after: "The second trial produced lower measurements than the first. The paper reports that drop and does not guess why.",
        note: "The second sentence blocks a causal leap. Delete it only if the discussion section owns the explanation.",
      },
    },
    review: [
      "Read the edited sentence next to the table.",
      "Restore any confidence interval or sample size that disappeared.",
      "Keep author names and citation keys as they were.",
    ],
    faqs: [
      {
        q: "Does Text Humanica check my data?",
        a: "No. It revises prose. You still compare the paragraph with the lab notebook, dataset, or statistical output.",
      },
      {
        q: "Can I upload the paper as a PDF?",
        a: "Yes. TXT, MD, RTF, DOCX, and PDF files up to 10MB can be extracted into the editor. Formatting and figures are not preserved.",
      },
    ],
    related: ["academic-writing", "thesis-writing", "dissertations"],
  },
  {
    id: "articles",
    slug: "articles",
    name: "articles",
    category: "Publishing",
    doc: "an article passage",
    tone: "Standard",
    keeps: "the subject, the before-and-after, and the source of the number",
    outcome: "Name what changed and by how much. Cut the noun stack if you cannot point to the number.",
    context:
      "Article drafts nominalize a simple change: 'the implementation resulted in a reduction.' Readers need the subject, the change, and the evidence.",
    checks: [
      "Lead with the person, team, or thing that acted.",
      "Keep the baseline if you mention a reduction or increase.",
      "Verify names and figures against the source notes.",
      "Give each paragraph one idea.",
    ],
    before:
      "The implementation of the new process resulted in a reduction in the time required for review.",
    examples: {
      humanize: {
        after: "The new process shortened review time.",
        note: "Add the actual hours if you have them. A shorter sentence is not a sourced sentence.",
      },
      paraphrase: {
        after: "Review started taking less time after the new process was put in place.",
        note: "The cause is still implied. Keep it only if you can show the timing.",
      },
      rewrite: {
        after: "Review time fell after the team changed the process. Say by how much, and from which baseline.",
        note: "The second sentence is an editing instruction. Replace it with the figure before publication.",
      },
    },
    review: [
      "Fact-check every number against the interview or the document.",
      "Read transitions. 'However' should mark a real contrast.",
      "Check that a rewrite did not merge two sources into one claim.",
    ],
    faqs: [
      {
        q: "Will editing verify my sources?",
        a: "No. Quotations, links, and figures stay your responsibility.",
      },
      {
        q: "Can I edit a full feature?",
        a: "Edit by section if the piece exceeds your plan's per-input limit, then read the piece from the top for repeated openings.",
      },
    ],
    related: ["news-articles", "bloggers", "seo"],
  },
  {
    id: "news-articles",
    slug: "news-articles",
    name: "news articles",
    category: "Publishing",
    doc: "a news paragraph",
    tone: "Formal",
    keeps: "who acted, what was decided, and what is still unknown",
    outcome: "Use the actor and the decision. Keep uncertainty if the reason was not given.",
    context:
      "News drafts slip into passive voice when the reporter does not want to name who decided. If the actor is known, the sentence should say so. If the reason is unknown, the sentence should not invent one.",
    checks: [
      "Name the official, body, or document.",
      "Put the decision before the background.",
      "Do not supply a motive that was not stated.",
      "Keep times, places, and titles consistent with the notes.",
    ],
    before:
      "A decision was made by officials to postpone the meeting due to unforeseen circumstances.",
    examples: {
      humanize: {
        after: "Officials postponed the meeting.",
        note: "The reason was cut because 'unforeseen circumstances' said nothing. Add the reason only if someone stated it.",
      },
      paraphrase: {
        after: "Officials chose to hold the meeting later.",
        note: "Still add the new date if it has been announced.",
      },
      rewrite: {
        after: "Officials postponed Tuesday's meeting. They have not said why, or when it will be rescheduled.",
        note: "Use the date from your notes. Do not keep 'Tuesday' if that was only this example.",
      },
    },
    review: [
      "Confirm titles and spellings against the source.",
      "Make sure a smoother lede did not add a cause.",
      "Keep attributed opinions inside quotation marks.",
    ],
    faqs: [
      {
        q: "Is this a substitute for an editor?",
        a: "No. It is a wording pass. A second person should still check names, legal risk, and fairness.",
      },
      {
        q: "Which tone fits a straight news story?",
        a: "Formal or Standard. Storytelling will add a narrative frame that a news brief usually should not have.",
      },
    ],
    related: ["articles", "writers", "professionals"],
  },
  {
    id: "bloggers",
    slug: "bloggers",
    name: "bloggers",
    category: "Publishing",
    doc: "a blog draft",
    tone: "Casual",
    keeps: "one reader, one point, and the example you can stand behind",
    outcome: "Replace the 'fast-paced world' opening with the specific practice the post teaches.",
    context:
      "Blog openings often delay the point with a general trend. Readers came for the practice: a send day, a template, a mistake.",
    checks: [
      "Say who the post is for in the first paragraph.",
      "Cut a transition that could be pasted onto any topic.",
      "Keep the personal example accurate.",
      "Check links after the prose changes, because anchor text can drift.",
    ],
    before:
      "In today's fast-paced world, consistency is an important factor in building a successful newsletter.",
    examples: {
      humanize: {
        after: "A regular send day gives readers a reason to expect your newsletter.",
        note: "The trend sentence is gone. Add which day you recommend if the post has one.",
      },
      paraphrase: {
        after: "Newsletters grow when they show up on a schedule people can remember.",
        note: "This is still a claim. Support it with your own numbers or mark it as a practice, not a proof.",
      },
      rewrite: {
        after: "Pick one send day and keep it. Readers are more likely to open a newsletter they can predict.",
        note: "The instruction leads. Soften 'more likely' if you do not have data.",
      },
    },
    review: [
      "Read the intro after the edit and delete a second scene-setting paragraph.",
      "Check that affiliate or product claims stayed within what you can demonstrate.",
      "Match the post title to the revised promise.",
    ],
    faqs: [
      {
        q: "Will Casual tone sound like me?",
        a: "It removes stiff phrasing. It will not copy your private jokes or running bits. Put those back in.",
      },
      {
        q: "Can I humanize a post that is already ranking?",
        a: "Yes, but keep the title, the target question, and the headings that already match the query unless you mean to change them.",
      },
    ],
    related: ["articles", "content-creators", "seo"],
  },
  {
    id: "writers",
    slug: "writers",
    name: "writers",
    category: "Publishing",
    doc: "a prose draft",
    tone: "Creative",
    keeps: "the image you chose and the feeling you can justify",
    outcome: "Prefer the concrete action over a sentence that labels the emotion from the outside.",
    context:
      "Fiction and essay drafts often name an emotion and then explain it. A closer edit lets the action carry the feeling.",
    checks: [
      "Cut 'was feeling a sense of' when the verb can do the work.",
      "Keep the point of view consistent.",
      "Do not let a rewrite add a motive the scene did not earn.",
      "Read the paragraph before and after so the voice matches.",
    ],
    before:
      "The protagonist was feeling a sense of sadness as she walked through the empty streets of the city.",
    examples: {
      humanize: {
        after: "She walked the empty streets, and the sadness stayed with her.",
        note: "The filter phrase is gone. Keep 'sadness' only if you want it named.",
      },
      paraphrase: {
        after: "Sadness stayed with her while she moved through the deserted streets.",
        note: "The paraphrase still labels the emotion. That can be the right choice for distance.",
      },
      rewrite: {
        after: "The streets were empty. She kept walking.",
        note: "The rewrite trusts the image. Put the emotion back if this scene needs it on the page.",
      },
    },
    review: [
      "Check tense and point of view after a long paste.",
      "Reject any proper noun you did not write.",
      "Keep the revision only where it sounds like the rest of the piece.",
    ],
    faqs: [
      {
        q: "Which tone is for fiction?",
        a: "Creative or Storytelling. Academic will push the paragraph toward an essay.",
      },
      {
        q: "Can I use this on a client manuscript?",
        a: "Only within the edit the client asked for. Compare the revision with the style sheet before you deliver it.",
      },
    ],
    related: ["content-creators", "bloggers", "college-essays"],
  },
  {
    id: "content-creators",
    slug: "content-creators",
    name: "content creators",
    category: "Publishing",
    doc: "a caption, script, or post",
    tone: "Creative",
    keeps: "the asset you are pointing to and the single thing it shows",
    outcome: "Say what the video or post actually shows. Cut the announcement that it is 'now available.'",
    context:
      "Creator drafts spend the caption on the launch. The useful line tells a viewer what they will learn or see.",
    checks: [
      "Name the asset: video, guide, episode, or template.",
      "Say what is inside it, not only that it exists.",
      "Keep offers, dates, and sponsor language exact.",
      "Match the length to the platform after editing.",
    ],
    before:
      "We are excited to announce that our latest video is now available for viewing on our channel.",
    examples: {
      humanize: {
        after: "The new video is on the channel. It shows how to edit an AI draft before you publish it.",
        note: "The second sentence is the reason to click. Swap in your real topic.",
      },
      paraphrase: {
        after: "You can watch the latest video on the channel now.",
        note: "This is cleaner and still empty. Add the topic before you post it.",
      },
      rewrite: {
        after: "Edit the AI draft before you publish it. That is what the new video shows.",
        note: "The topic leads, then the format. Confirm the video actually covers those steps.",
      },
    },
    review: [
      "Check the link, handle, and publish date.",
      "Remove a promise the video does not keep.",
      "If a sponsor must be disclosed, keep that line verbatim.",
    ],
    faqs: [
      {
        q: "Does the workspace publish to YouTube or Instagram?",
        a: "No. It returns text. You paste the reviewed line into the platform and check the character count there.",
      },
      {
        q: "Can I keep my usual sign-off?",
        a: "Yes. Paste the revised body back under the sign-off you already use.",
      },
    ],
    related: ["youtube", "bloggers", "social-media"],
  },
  {
    id: "seo",
    slug: "seo",
    name: "SEO",
    category: "Publishing",
    doc: "a search-focused draft",
    tone: "Standard",
    keeps: "the query, the heading, and the answer in the first screen",
    outcome: "Put the keyword where a reader expects it, then answer the search in the opening.",
    context:
      "SEO drafts often discuss keywords in the abstract. The page should use the phrase once in the title and once in a heading, then spend the body on the task.",
    checks: [
      "Use the target phrase in the title and in one subheading.",
      "Answer the query before you explain the background.",
      "Do not repeat the keyword in every sentence.",
      "Keep internal links pointed at the page that owns that topic.",
    ],
    before:
      "When it comes to optimizing content, it is important to ensure that the target keyword is utilized in a natural manner.",
    examples: {
      humanize: {
        after: "Use the target keyword in the title and in one subheading, where a reader would expect it.",
        note: "The advice is now an action. Name the keyword on the page you are editing.",
      },
      paraphrase: {
        after: "Place the keyword in spots that sound normal to a reader, instead of repeating it for its own sake.",
        note: "Pair this with the actual locations: title, one heading, and the first paragraph.",
      },
      rewrite: {
        after: "Put the keyword in the title and in one subheading. Then write the page for the question the searcher asked.",
        note: "The rewrite separates placement from intent. Both need to stay.",
      },
    },
    review: [
      "Read the title after the edit. A clever line that drops the query is a regression.",
      "Check that examples were not copied from another brand's page.",
      "Confirm internal links still describe the destination.",
    ],
    faqs: [
      {
        q: "Will humanizing a page hurt its rankings?",
        a: "Changing wording does not by itself remove a ranking. Removing the query from the title, merging two topics, or inventing claims can. Review those three after every pass.",
      },
      {
        q: "Should every audience variant be its own URL?",
        a: "Only when the task and the reader are genuinely different. Synonyms of the same page should canonical to one URL. That is how this guide set is built.",
      },
    ],
    related: ["articles", "bloggers", "marketing"],
  },
  {
    id: "email-writing",
    slug: "email-writing",
    name: "email writing",
    category: "Workplace",
    doc: "an email draft",
    tone: "Professional",
    keeps: "the recipient, the ask, and any deadline you are willing to send",
    outcome: "Move the request to the first lines and name the document or date.",
    context:
      "Email drafts announce that they are emails. The recipient needs the ask, the object, and the date. The preamble can go.",
    checks: [
      "Put the request in the first two sentences.",
      "Name the document, ticket, or decision.",
      "Include a deadline only if you mean it.",
      "Match the greeting to the relationship you actually have.",
    ],
    before:
      "I am writing to follow up regarding the document that was previously sent for your review.",
    examples: {
      humanize: {
        after: "Could you review the pricing doc I sent on Monday?",
        note: "Swap in the real file name and day. The shape is the point, not this example's details.",
      },
      paraphrase: {
        after: "I wanted to check whether you have had a chance to review the document I sent.",
        note: "This is polite and still vague. Add the document name before sending.",
      },
      rewrite: {
        after: "Please review the pricing doc I sent on Monday, and reply by Thursday if a number looks wrong.",
        note: "The deadline is new information. Delete it unless Thursday is a real commitment.",
      },
    },
    review: [
      "Check names, amounts, and attachments yourself.",
      "Do not leave a revision that promises something your team has not approved.",
      "Read the subject line separately. The workspace does not update it.",
    ],
    faqs: [
      {
        q: "Can I use this for a follow-up?",
        a: "Yes. Paste the draft, keep the earlier context in front of you, and make sure the new note says what you still need.",
      },
      {
        q: "Which tone fits a client?",
        a: "Professional for a working relationship, Formal for a first contact, Friendly for someone you already write to that way.",
      },
    ],
    related: ["professionals", "freelancers", "businesses"],
  },
  {
    id: "businesses",
    slug: "businesses",
    name: "businesses",
    category: "Workplace",
    doc: "a company update",
    tone: "Professional",
    keeps: "the operational fact and the date it takes effect",
    outcome: "Replace a strategy slogan with the change customers or staff will notice.",
    context:
      "Company drafts reach for 'innovative solutions' and 'sustainable growth' when the news is a warehouse, a price, or a policy. The edit should say which one.",
    checks: [
      "Name the change in the first sentence.",
      "Keep dates, prices, and regions exact.",
      "Remove a superlative you cannot source.",
      "Make clear who is affected.",
    ],
    before:
      "Our organization is committed to leveraging innovative solutions in order to drive sustainable growth.",
    examples: {
      humanize: {
        after: "We are opening a second warehouse so orders can ship in two days.",
        note: "Keep this only if both the warehouse and the two-day promise are approved.",
      },
      paraphrase: {
        after: "The company is changing how it operates so it can keep growing.",
        note: "This is still a slogan. Prefer the sentence that names the change.",
      },
      rewrite: {
        after: "Orders should ship in two days once the second warehouse opens in March. That is the plan for this quarter.",
        note: "March and the two-day claim need sign-off. The rewrite is a structure, not a fact source.",
      },
    },
    review: [
      "Compare the paragraph with the approved announcement.",
      "Have legal or comms read anything about pricing, hiring, or compliance.",
      "Remove internal project names that should not be public.",
    ],
    faqs: [
      {
        q: "Can several people edit the same draft?",
        a: "Account history keeps past runs for the signed-in user. Share the reviewed text through your own doc if a colleague must approve it.",
      },
      {
        q: "Does the tool know our brand voice?",
        a: "No. Pick the closest tone, then restore the words your brand guide requires, especially product names.",
      },
    ],
    related: ["marketing", "professionals", "email-writing"],
  },
  {
    id: "professionals",
    slug: "professionals",
    name: "professionals",
    category: "Workplace",
    doc: "a workplace note",
    tone: "Formal",
    keeps: "the owner, the action, and the date",
    outcome: "Name who will do the work and by when. Cut 'at the earliest convenience.'",
    context:
      "Status notes hide the owner inside a nominal phrase. A colleague should be able to see the team, the object, and the deadline without rereading.",
    checks: [
      "Give each action an owner.",
      "Separate the decision from the background.",
      "Keep commitments you can actually make.",
      "Leave ticket IDs and document titles unchanged.",
    ],
    before:
      "A review of the proposal will need to be undertaken by the operations team at the earliest convenience.",
    examples: {
      humanize: {
        after: "The operations team will review the proposal.",
        note: "Add the day if one was agreed. 'Earliest convenience' was not a day.",
      },
      paraphrase: {
        after: "Operations is responsible for reviewing the proposal as soon as they can.",
        note: "'As soon as they can' is still loose. Use a date if you have one.",
      },
      rewrite: {
        after: "Operations will review the proposal by Friday. Send them the latest budget tab first.",
        note: "Friday and the budget tab are new specifics. Keep them only if they are true.",
      },
    },
    review: [
      "Check that you did not assign work to the wrong team.",
      "Remove commentary that was only for your own draft.",
      "If the note is an approval, make the approval explicit.",
    ],
    faqs: [
      {
        q: "Which tone should I use for leadership?",
        a: "Formal or Professional. Casual can drop the owner and the date, which are the parts leadership needs.",
      },
      {
        q: "Can I paste a slide's speaker notes?",
        a: "Yes. Edit them in short blocks so a note stays with the right slide.",
      },
    ],
    related: ["email-writing", "businesses", "freelancers"],
  },
  {
    id: "freelancers",
    slug: "freelancers",
    name: "freelancers",
    category: "Workplace",
    doc: "a client message",
    tone: "Friendly",
    keeps: "the invoice number, the amount, and the deliverable",
    outcome: "Ask for the specific invoice, date, or file. Leave the apology preamble out.",
    context:
      "Client messages often apologize for asking. The client needs the invoice number or the file name and the question.",
    checks: [
      "Include the invoice, proposal, or file name.",
      "State the amount or the next step once.",
      "Keep the scope inside the agreement you signed.",
      "Stay polite without burying the ask.",
    ],
    before:
      "I would like to take this opportunity to kindly request an update on the status of the invoice that was submitted.",
    examples: {
      humanize: {
        after: "Could you tell me when invoice 184 will be paid?",
        note: "Replace 184 with the real number. Do not send the example as-is.",
      },
      paraphrase: {
        after: "I am checking on the invoice I submitted and when I can expect payment.",
        note: "Add the number and the amount so the client does not have to search.",
      },
      rewrite: {
        after: "Invoice 184 was submitted on 2 March. Please confirm the payment date.",
        note: "The date must match your records. A cleaner sentence with the wrong date is worse.",
      },
    },
    review: [
      "Compare amounts with your accounting tool, not with memory.",
      "Remove scope you have not agreed to add.",
      "Keep the payment terms from the contract if you restate them.",
    ],
    faqs: [
      {
        q: "Is Friendly tone too casual for a late invoice?",
        a: "Friendly can still be direct. If the relationship is formal, switch to Professional and keep the invoice number either way.",
      },
      {
        q: "Can I rewrite a proposal I already sent?",
        a: "Revise the next version, and say what changed. Do not silently replace a price the client already accepted.",
      },
    ],
    related: ["email-writing", "professionals", "marketing"],
  },
  {
    id: "marketing",
    slug: "marketing",
    name: "marketing",
    category: "Workplace",
    doc: "marketing copy",
    tone: "Creative",
    keeps: "a benefit the product actually has and the action you want",
    outcome: "Swap an unsupported superlative for the job the reader is trying to finish.",
    context:
      "Campaign lines reach for 'unparalleled' when the useful sentence names the job: keeping the brief and the feedback in one place.",
    checks: [
      "Name the reader and the task.",
      "Delete a superlative you would not put on a spec sheet.",
      "Keep the offer, price, and deadline identical to the approved brief.",
      "Make the next click specific.",
    ],
    before:
      "Our innovative platform delivers unparalleled efficiency for modern teams seeking to optimize their workflow.",
    examples: {
      humanize: {
        after: "Keep the brief, the draft, and the feedback in one project.",
        note: "Use this only for a product that does that. The point is the concrete job, not this feature.",
      },
      paraphrase: {
        after: "The product helps teams move faster by putting the workflow in one place.",
        note: "'Move faster' is still a claim. Prefer the feature you can demonstrate.",
      },
      rewrite: {
        after: "Campaign feedback currently lives in three tools. This workspace keeps the brief and the comments together.",
        note: "The problem leads. Confirm the 'three tools' detail matches the campaign you are running.",
      },
    },
    review: [
      "Read the line next to the product's actual feature list.",
      "Have the claim reviewed if it mentions savings, rankings, or legal outcomes.",
      "Check the call to action still points at the right URL.",
    ],
    faqs: [
      {
        q: "Will the editor invent a product benefit?",
        a: "It can. Treat every feature in the revision as untrusted until you compare it with the approved description.",
      },
      {
        q: "Which tone fits an ad?",
        a: "Creative for a campaign line, Professional for a landing page that has to explain a product, Friendly for a lifecycle email.",
      },
    ],
    related: ["businesses", "seo", "social-media"],
  },
  {
    id: "social-media",
    slug: "social-media",
    name: "social media",
    category: "Social",
    doc: "a social post",
    tone: "Casual",
    keeps: "one idea and the link or asset it points to",
    outcome: "Lead with the point the reader should remember, then the link.",
    context:
      "Social drafts announce excitement and run out of characters before the topic appears. One idea is enough.",
    checks: [
      "Put the point in the first line.",
      "Remove a second idea rather than compressing both.",
      "Check the character limit on the destination platform.",
      "Keep hashtags only if you still want them after the edit.",
    ],
    before:
      "We are thrilled to share that our new guide is officially live and available to read now.",
    examples: {
      humanize: {
        after: "The new guide is up. It covers how to edit an AI draft before you publish.",
        note: "Two short sentences fit a caption better than the launch announcement.",
      },
      paraphrase: {
        after: "Our new guide has been published and is ready to read.",
        note: "Still add the topic. 'A guide' is not a reason to stop scrolling.",
      },
      rewrite: {
        after: "Edit an AI draft before you publish it. The new guide shows the checks. Link below.",
        note: "The instruction leads. Confirm the guide includes those checks.",
      },
    },
    review: [
      "Read the first line with the image hidden. It should still make sense.",
      "Check mentions and tags. The workspace may alter a handle if you pasted it inline.",
      "Do not add a claim that was only true of a different campaign.",
    ],
    faqs: [
      {
        q: "Does this post for me?",
        a: "No. Copy the reviewed text into the network you use.",
      },
      {
        q: "What if the post is now too long?",
        a: "Cut the second sentence before you cut the specific noun. A short vague post is worse than a short specific one.",
      },
    ],
    related: ["twitter", "linkedin", "content-creators"],
  },
  {
    id: "linkedin",
    slug: "linkedin",
    name: "LinkedIn",
    category: "Social",
    doc: "a LinkedIn post",
    tone: "Professional",
    keeps: "the role, the company, and the work you will actually do",
    outcome: "Name the company and the work. Cut 'humbled and excited' unless a specific reason follows.",
    context:
      "LinkedIn drafts stack announcements. Readers can use the company, the role, and the problem you are working on.",
    checks: [
      "Include the company and the title exactly as they should appear.",
      "Say what you will work on, if you are allowed to.",
      "Thank a person by name only if you mean to.",
      "Keep the first two lines specific, because that is what the feed shows.",
    ],
    before:
      "I am humbled and excited to announce that I have started a new position as a product manager.",
    examples: {
      humanize: {
        after: "I have joined Northwind as a product manager, working on onboarding.",
        note: "Replace Northwind and onboarding with your role. Do not announce work you cannot discuss.",
      },
      paraphrase: {
        after: "I have started a new role as a product manager.",
        note: "Add the company. The title alone is hard to congratulate usefully.",
      },
      rewrite: {
        after: "I have joined Northwind as a product manager. I will be working on onboarding for new customers.",
        note: "Two sentences: the job, then the scope. Confirm you can share the scope.",
      },
    },
    review: [
      "Check the company spelling and your start date.",
      "Remove a metric you do not have permission to post.",
      "Read the first two lines on a phone-width preview.",
    ],
    faqs: [
      {
        q: "Should a LinkedIn post use Storytelling tone?",
        a: "Use it when you are telling a specific work story. Use Professional for a role announcement or a company update.",
      },
      {
        q: "Can I humanize a comment?",
        a: "Yes. Keep it short enough that the reply still looks like a reply, and do not add a claim about the other person's post.",
      },
    ],
    related: ["professionals", "social-media", "businesses"],
  },
  {
    id: "twitter",
    slug: "twitter",
    name: "Twitter",
    category: "Social",
    doc: "a short post",
    tone: "Casual",
    keeps: "the change, the timing, and what will not change",
    outcome: "Say what is shipping and when. Cut 'it is important to note.'",
    context:
      "Short posts waste the first line on a preamble. The update itself has to fit in the first sentence.",
    checks: [
      "Lead with the change.",
      "Include the time window if you know it.",
      "Say what stays the same if users will worry about it.",
      "Stay inside the character limit after links are counted.",
    ],
    before:
      "It is important to note that the update will be rolling out to all users in the near future.",
    examples: {
      humanize: {
        after: "The update reaches every account next week.",
        note: "'Next week' must be the real window. Otherwise say 'this month' or name the date.",
      },
      paraphrase: {
        after: "Every account gets the update soon.",
        note: "'Soon' is what you had. Replace it with a date before posting if you have one.",
      },
      rewrite: {
        after: "Next week, every account gets the update. Saved drafts stay as they are.",
        note: "The second sentence prevents a predictable question. Only keep it if it is true.",
      },
    },
    review: [
      "Count characters with the link included.",
      "Check that 'every account' is not actually a staged rollout.",
      "Read it once without the thread. The first post should stand alone.",
    ],
    faqs: [
      {
        q: "Does Text Humanica post to X or Twitter?",
        a: "No. It only edits the text you paste.",
      },
      {
        q: "How do I handle a thread?",
        a: "Edit one post at a time so a later post does not repeat the first, and so a number does not change between them.",
      },
    ],
    related: ["social-media", "content-creators", "marketing"],
  },
  {
    id: "youtube",
    slug: "youtube",
    name: "YouTube",
    category: "Social",
    doc: "a video script or description",
    tone: "Storytelling",
    keeps: "the three points the video actually covers",
    outcome: "Replace 'in this video we are going to talk about' with the points a viewer will see.",
    context:
      "Scripts spend the opening announcing the video. Viewers need the promise: the steps, the example, or the constraint.",
    checks: [
      "Say what the video shows in the first two sentences.",
      "Keep the steps in the order you filmed them.",
      "Do not add a tip that is not in the cut.",
      "Put the same promise in the description and the spoken hook.",
    ],
    before:
      "In this video we are going to be talking about some of the best ways that you can edit AI text.",
    examples: {
      humanize: {
        after: "This video shows three edits to make before you publish an AI draft.",
        note: "Name the three edits in the next lines so the hook is not another vague promise.",
      },
      paraphrase: {
        after: "Here are practical ways to revise text that came from an AI tool.",
        note: "Still list the ways. A paraphrase of a vague intro stays vague.",
      },
      rewrite: {
        after: "Before you publish an AI draft, cut the intro, name the reader, and check every number. That is what this video walks through.",
        note: "Use those three steps only if the video includes them. Otherwise list the real ones.",
      },
    },
    review: [
      "Watch the opening against the new hook. The spoken line and the description should match.",
      "Check chapter titles if you renamed a step.",
      "Leave sponsor reads untouched unless the sponsor approved a change.",
    ],
    faqs: [
      {
        q: "Which tone fits a tutorial?",
        a: "Storytelling for the hook, Standard for the step-by-step description. Mixing them in one paste can make the steps too loose.",
      },
      {
        q: "Can I edit the whole script at once?",
        a: "If it exceeds your input limit, edit by section. Then read the hook and the last step together so you did not promise a step you cut.",
      },
    ],
    related: ["content-creators", "bloggers", "social-media"],
  },
];

export function getAudience(id: string) {
  return audiences.find((audience) => audience.id === id);
}
