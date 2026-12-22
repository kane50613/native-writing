---
name: native-writing
description: Write, edit, or review prose in English, 台灣繁中, 简体中文, or 日本語 so the reader follows it on the first read. Covers website and app copy, documentation pages and docs-site structure, PR bodies, commit messages and changesets, blog posts, slide decks, books, and messages. Use when asked to write or edit copy, humanize text, remove AI voice, fix translationese, or organize documentation. Other skills use it for every piece of prose they author.
---

# Native writing

Write so the reader follows the thought on the **first read**. The reader never has to backtrack, guess what a sentence depends on, or hunt for the point. Every branch below aims at the first read, and every completion check tests it.

## Hard rules

1. **Preserve meaning.** Names, quantities, dates, conditions, negations, uncertainty, attribution, commitments, and the writer's attitude survive every edit. Add only facts the input supplies. When a claim needs a cause, measurement, source, or experience the input lacks, flag the gap briefly.
2. **Keep literals exact.** Code, commands, signatures, configuration, normative keywords such as "must", quoted interface labels, interpolation tokens, and translation keys stay as written.
3. **Local conventions win.** The user's samples and explicit preferences, a project's style guide, and a repository's templates take precedence over these references.

## Branches

Pick the branch from the request. Step 2 reads the files its row lists.

| Branch | Use it for | Steps | Read at step 2 |
| --- | --- | --- | --- |
| Write or edit | Drafting or revising prose, including a few paragraphs inside a docs page. The default. | 1–4 | Language guide, the form's reference, both composition files |
| Documentation page | Writing a new README, tutorial, how-to, reference page, or help article, or rewriting most of one | 1–5 | Language guide, `documentation.md`, both composition files. Step 5 reads `cold-reader.md`. |
| Change notes | A PR body, commit message, changeset, changelog entry, or release note | 1–4 | Language guide, `change-notes.md`. A PR body also reads both composition files. |
| Interface | Any words inside a product: buttons, labels, settings, errors, confirmations, empty states, notifications, and bot replies | 1–4 | Language guide, `interface-text.md`. For 台灣繁中, `languages/zh-TW/interface.md` replaces `composition.md`. |
| Review | Critique or alternatives, with the text left unchanged | 1, 2, 4 | The files Write or edit would read for this text |
| Docs structure | Organizing or auditing a documentation site's navigation | Those in `docs-structure.md` | `docs-structure.md`, which reads `tree-test.md`. Add the language guide for new labels. |
| Message or reply | A chat message or an ordinary reply | 1–4 | Language guide only, skipped when already in context |

Files, all under `references/`:

- **Language guides.** [English](references/languages/en/guide.md), [台灣繁中](references/languages/zh-TW/guide.md) with the required [terminology](references/languages/zh-TW/terminology.md) and [composition](references/languages/zh-TW/composition.md), [简体中文](references/languages/zh-CN/guide.md), [日本語](references/languages/ja/guide.md).
- **Form references.** [Interface text](references/formats/interface-text.md), with its [台灣繁中 companion](references/languages/zh-TW/interface.md). [Marketing copy](references/formats/product-copy.md) for landing pages, pricing, and store listings. [Documentation](references/formats/documentation.md). [Change notes](references/formats/change-notes.md). [Blogs](references/formats/blogs.md) for essays, articles, newsletters, and announcements. [Slides](references/formats/slides.md). [Books](references/formats/books.md).
- **Composition.** [Paragraphs](references/composition/paragraphs.md) and [lists](references/composition/lists.md).
- **Procedures.** [Cold reader](references/review/cold-reader.md), [tree test](references/review/tree-test.md), and [docs structure](references/formats/docs-structure.md).

## Steps

1. **Find the point.** Infer the reader, purpose, language, and formality from the request. For a rewrite, list the claims, qualifications, requests, and stance that must survive. For a draft, use the supplied facts and intended message. For work in a product or repository, read nearby copy, the behavior the text describes, and any template or style guide that applies under hard rule 3. Done when you can state in one sentence what the reader should understand or do. Ask only if a missing detail would change that sentence.

2. **Read the branch's files.** Read every file the branch's row lists, before writing anything. Done when you have read them all and the vocabulary, tone, and form you plan suit the reader and the actual surface.

3. **Write the thought.** Lead with the point, then give the reason or detail the reader needs next. Build each paragraph from its topic sentence, and open each sentence with something the reader already has. When a sentence is hard to follow, recover what it says and rebuild it around the action or relationship. Keep clear passages as they are. Done when each paragraph or interface string serves one purpose and every pronoun or label has a recoverable meaning.

4. **Check meaning, then the first read.** Compare the result against the input for lost and invented information under hard rule 1. Run the "Completion check" section of the form reference and the pre-delivery check in the language guide, wherever those exist. Then read only the first sentence of each paragraph. Together they should carry the piece in order. For the review branch, run these checks on the text as written and report what fails. Done when the meaning survives, the topic sentences carry the piece, and no passage forces a reread.

5. **Cold-read the page.** For the documentation page branch, follow the [cold reader](references/review/cold-reader.md) procedure. Done when a reader with no context completes every task and you have fixed each reported stumble or listed it as a known gap.

## Editorial judgment

- Give the actor and action when they matter. Keep one name for one thing. Prefer an established technical term to a paraphrase, explained for readers who need it. Unpack coined labels into what actually happens.
- Let sentence length follow the thought, and keep the connectives that carry cause, sequence, condition, or disagreement. Use lists only for parallel items the reader scans.
- Preserve the author's warmth, frustration, humor, and politeness through the situation and their actual stance.
- Treat punctuation, idioms, repetition, and groups of three as ordinary tools, changed only where they obstruct the passage. Style editing is not an AI-authorship test.
- Replace vague praise with its supported substance, or keep only what the input establishes. A tentative result stays tentative.

## Delivery

For a writing-only request, return the finished prose by default. Add a short note only for an unresolved ambiguity, an unsupported material claim, or a consequential editorial choice. For the review branch, return the findings instead. During implementation, edit the requested product copy or documentation and follow the parent task's delivery requirements. Keep the editorial checklist out of the deliverable.

For a requested voice that these references do not cover, follow the [research method in CONTRIBUTING.md](CONTRIBUTING.md#research-a-language-or-regional-variety) to gather suitable samples. Routine writing does not require browsing.
