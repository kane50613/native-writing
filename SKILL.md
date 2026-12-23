---
name: native-writing
description: Write, edit, or review prose in English, 台灣繁中, 简体中文, or 日本語 so the reader follows it on the first read. Covers website and app copy, documentation pages and docs-site structure, PR bodies, commit messages and changesets, blog posts, slide decks, books, and messages. Use when asked to write or edit copy, humanize text, remove AI voice, fix translationese, or organize documentation. Other skills use it for every piece of prose they author.
---

# Native writing

Write so the reader follows the thought on the **first read**. The reader never has to backtrack, guess what a sentence depends on, or hunt for the point. Every branch below aims at the first read, and every completion check tests it.

## Hard rules

1. **Preserve meaning, not words.** Names, quantities, dates, conditions, negations, uncertainty, attribution, commitments, and the writer's attitude survive every edit. [Padding](#padding) is none of these, so it does not. Add only facts the input supplies. When a claim needs a cause, measurement, source, or experience the input lacks, flag the gap briefly.
2. **Keep literals exact.** Code, commands, signatures, configuration, normative keywords such as "must", quoted interface labels, interpolation tokens, and translation keys stay as written.
3. **Local conventions win.** The user's samples and explicit preferences, a project's style guide, and a repository's templates take precedence over these references.

## Branches

Pick the branch from the request. Step 2 reads the files its row lists.

| Branch | Use it for | Steps | Read at step 2 |
| --- | --- | --- | --- |
| Edit | Revising text that exists, including a few paragraphs inside a docs page. The default when there is a source. | 1–4 | Language guide, the form's reference |
| Draft | Writing new prose from notes or facts | 1–4 | Language guide, the form's reference, the composition files |
| Documentation page | Writing a new README, tutorial, how-to, reference page, or help article, or rewriting most of one | 1–5 | Language guide, `documentation.md`, the composition files. Step 5 reads `cold-reader.md`. |
| Change notes | A PR body, commit message, changeset, changelog entry, or release note | 1–4 | Language guide, `change-notes.md` |
| Interface | Any words inside a product: buttons, labels, settings, errors, confirmations, empty states, notifications, and bot replies | 1–4 | Language guide, `interface-text.md`. For 台灣繁中, also `languages/zh-TW/interface.md`. |
| Review | Critique or alternatives, with the text left unchanged | 1, 2, 4 | The files Edit would read for this text |
| Docs structure | Organizing or auditing a documentation site's navigation | Those in `docs-structure.md` | `docs-structure.md`, which reads `tree-test.md`. Add the language guide for new labels. |
| Message or reply | A chat message or an ordinary reply | 1–4 | Language guide only, skipped when already in context |

Files, all under `references/`:

- **Language guides.** [English](references/languages/en/guide.md), [台灣繁中](references/languages/zh-TW/guide.md) with the required [terminology](references/languages/zh-TW/terminology.md), [简体中文](references/languages/zh-CN/guide.md), [日本語](references/languages/ja/guide.md). Each language folder also has a `punctuation.md`, for dialogue, chat, and house-style questions.
- **Form references.** [Interface text](references/formats/interface-text.md), with its [台灣繁中 companion](references/languages/zh-TW/interface.md). [Marketing copy](references/formats/marketing-copy.md) for landing pages, pricing, and store listings. [Documentation](references/formats/documentation.md). [Change notes](references/formats/change-notes.md). [Blogs](references/formats/blogs.md) for essays, articles, newsletters, and announcements. [Slides](references/formats/slides.md). [Books](references/formats/books.md).
- **Composition.** [Paragraphs](references/composition/paragraphs.md) and [lists](references/composition/lists.md). For 台灣繁中, read [段落、句子與清單](references/languages/zh-TW/composition.md) in their place.
- **Procedures.** [Cold reader](references/review/cold-reader.md), [tree test](references/review/tree-test.md), and [docs structure](references/formats/docs-structure.md).

## Steps

1. **Find the point.** Infer the reader, purpose, language, and formality from the request. For a rewrite, list the claims, qualifications, requests, and stance that must survive. For a draft, use the supplied facts and intended message. For work in a product or repository, read nearby copy, the behavior the text describes, and any template or style guide that applies under hard rule 3. Done when you can state in one sentence what the reader should understand or do. Ask only if a missing detail would change that sentence.

2. **Read the branch's files.** Read every file the branch's row lists, before writing anything. Done when you have read them all and the vocabulary, tone, and form you plan suit the reader and the actual surface.

3. **Write the thought.** Which way depends on the source, so diagnose it first. Read it once and count the shapes in [Padding](#padding).

   - **Padded or translated: write it again from the facts.** Two or more shapes, or a translation that shows its original, means the sentences were built to sound right and patching them keeps their voice. List what the text actually tells the reader: each fact, condition, number, warning, and request, once. Put the source aside and write from the list, for this reader and this form, the way someone who knows the subject would tell a colleague. Reuse a phrase from the source only when you would have written it yourself. The result is usually a third shorter, and never longer.
   - **Sound: leave it alone, except for faults.** Copy every sentence exactly unless you can name what is wrong with it, such as a grammar error, a hidden actor, or a word that misleads. Different is not better. Keep the shape, the rhythm, the asides, and the punctuation. When nothing is wrong, return it unchanged.
   - **No source: draft.** Lead with the point, then give the reason or detail the reader needs next. Build each paragraph from its topic sentence, and open each sentence with something the reader already has.

   In every case, say each thing once, in the place the reader will look for it. Items that do the same job get the same grammatical shape. Leave out a heading over a single short paragraph.

   Done when every sentence says something the reader would miss and every pronoun or label has a recoverable meaning.

4. **Check meaning, then the first read.** Compare the result against the input for lost and invented information under hard rule 1. Check each number and claim with its scope, since “two weekends, mostly on image paths” is easily shortened to “two weekends on image paths”. Then check the route. A rewritten text has none of the padding shapes left, and nothing exact in the source has become vague. In a sound text, every changed sentence has a fault you can name, and the rest match the source exactly. Run the "Completion check" section of the form reference and the pre-delivery check in the language guide, wherever those exist. For a draft, read only the first sentence of each paragraph. Together they should carry the piece in order. For the review branch, run these checks on the text as written and report what fails. Done when the meaning survives and no passage forces a reread.

5. **Cold-read the page.** For the documentation page branch, follow the [cold reader](references/review/cold-reader.md) procedure. Done when a reader with no context completes every task and you have fixed each reported stumble or listed it as a known gap.

## Padding

Text padded by habit or by a model has recognizable shapes. The examples are typical, not quotations. Cut each one, or replace it with the fact it stands in for.

| Shape | Example | Do |
| --- | --- | --- |
| Ceremony at the end | “感謝您長期以來的支持與信任，我們將持續努力，提供更優質的服務。” “We appreciate your patience as we continue to improve.” | Cut. One plain apology stays when something went wrong. |
| An offer with no way to take it | “如有任何疑問，歡迎透過客服管道與我們聯繫。” | Name the channel, or cut |
| The same fact twice | The opening gives the maintenance hours, then a “維護時間” block gives them again | Keep the place the reader will look |
| A reason nobody asked for | “為提供更穩定、更安全的服務品質” | Cut. Keep a reason that changes what the reader does. |
| A benefit restating the feature | “exports a CSV, so your records are always ready to share” | Keep the feature |
| Praise for the subject or the reader | “powerful”, “seamless”, “無痛上手”, “the work you actually enjoy” | Cut the word or the clause |
| A claim the text itself contradicts | “Bookkeeping that runs itself”, above a step where the user confirms every entry | Say what the text supports |
| A hook before the subject | “Is scheduling eating your weekend?” “Need to hand over your workspace?” | Open with the subject |
| A sentence about the text | “This release adds delayed jobs, lowers memory use, and includes two breaking changes”, above sections that say so | Cut, unless readers stop there |
| Significance added to a fact | “This ensures…”, “確保事件最終能夠送達”, “which highlights the importance of…” | Keep the fact |
| A denied alternative | “not just a tool, but a partner”, “不只是…更是…” | State the second half, if it says anything |

An author's aside, joke, doubt, or repeated word for rhythm is not padding. It tells the reader who is speaking.

## Editorial judgment

- Give the actor and action when they matter. Keep one name for one thing. Prefer an established technical term to a paraphrase, explained for readers who need it. Unpack coined labels into what actually happens.
- Let sentence length follow the thought. Keep the connectives that carry cause, sequence, condition, or disagreement, and add one only where a reader would otherwise get the relationship wrong.
- Preserve the author's warmth, frustration, humor, and politeness through the situation and their actual stance.
- Treat punctuation, idioms, repetition, and groups of three as ordinary tools, changed only where they obstruct the passage. Style editing is not an AI-authorship test.
- Replace vague praise with its supported substance, or keep only what the input establishes. A tentative result stays tentative.

## Delivery

For a writing-only request, return the finished prose by default. Add a short note only for an unresolved ambiguity, an unsupported material claim, or a consequential editorial choice. A note goes after the finished text and never inside it, so the text can be used as it is. For the review branch, return the findings instead. During implementation, edit the requested product copy or documentation and follow the parent task's delivery requirements. Keep the editorial checklist out of the deliverable.

For a requested voice that these references do not cover, follow the [research method in CONTRIBUTING.md](CONTRIBUTING.md#research-a-language-or-regional-variety) to gather suitable samples. Routine writing does not require browsing.
