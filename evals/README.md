# Evaluations

Two kinds live here. The benchmark measures whether the skill beats asking the same model plainly. The behavioral review is a set of cases to read by hand.

## Benchmark

`bench.ts` has one model rewrite every text in `corpus/` twice, once with the skill and once with a single plain sentence of instruction. Two judges from different vendors then compare each pair without knowing which is which, in opposite orders. They also list the facts each text lost and the claims it made up.

The corpus has two kinds of text, because the skill has to do opposite things with them:

- **Slop** should get better. It is model output in its default voice, with the list of facts it was written from, pull request bodies written by an agent, and machine-translated documentation.
- **Human** text is already good and should survive. It is SQLite's documentation and two blog posts from 2018.

You need the `claude` and `gh` commands, signed in, and a Gemini API key in `GEMINI_API_KEY`. Text that belongs to someone else is fetched on the first run and stays out of git, as do the results. A run stops at a text that has changed since it was added. Neither the writer nor the judges have any tools, because some of what they read comes from strangers.

```sh
bun evals/bench.ts write --label plain
bun evals/bench.ts write --label mine --skill .
bun evals/bench.ts judge --a plain --b mine
```

`--only <pattern>` limits a run to matching texts, and `report` prints a finished comparison again. The report ends with each loss and the judge's reason, which is where the next change to the skill comes from.

### Change the skill without fooling yourself

1. Read the losses and look for a cause that several share. A rule written for one text rarely helps the next.
2. Change the skill, then write and judge under a new label.
3. Add a few texts you have not read, with new subjects, and judge those before you believe the score. Texts whose names contain `-x-` were first used this way.
4. Compare like with like. Every version needs the same model, the same effort, and the same prompt, or the difference may come from those.

### Results

Measured on 2026-12-24 with Claude Sonnet 5.6 writing at high effort, and Claude Opus and Gemini Neon judging. Gemini ran through the `agy` command at the time, and the benchmark now calls its API. Each number counts verdicts, two for each text. The opponent is the same model asked in one sentence to make the text easy to follow.

| Skill | Slop | Slop in unseen texts | Human text | All |
| --- | --- | --- | --- | --- |
| Before the benchmark (0569f79) | 24 won, 25 lost, 1 tied | 7 won, 7 lost, 1 tied | 4 won, 6 lost | 35 won, 38 lost, 2 tied |
| After | 40 won, 9 lost, 1 tied | 13 won, 3 lost | 7 won, 2 lost, 1 tied | 60 won, 14 lost, 2 tied |

Both judges preferred the new version, Opus by 29 to 9 and Gemini by 31 to 5. One verdict on the old version is missing because the judge returned no answer.

What this does not show:

- Only editing was measured, in English and 台灣繁中. Drafting, interface text, 简体中文 and 日本語 were not.
- Verdicts move a little between runs. Judging the unseen texts again gave 12 won and 4 lost.
- Judges are models, and 38 texts are few. A fluent reader should still look at the output.
- An editor cannot tell which claims in a source are made up. Both sides kept nearly all of them.

## Behavioral review

These are cases to run and read by hand, not a record of passing results. Run each prompt in a fresh agent context with the skill available. Save the exact prompt and output with the model, date, and skill revision when reporting results.

Judge whether the result communicates the intended meaning in the requested language and form. Wording may vary. A factual invention, lost condition, or changed commitment is a failure even if the prose sounds smooth.

### Cases

| Case | Prompt | Review criteria |
| --- | --- | --- |
| First-use panel | Use native-writing to rewrite this settings panel for a server that has set nothing up. “No trap channel. The trap bans anyone who posts in it and deletes their messages from the last 24 hours. [Set trap channel] / No log channel [Set log channel] / 0 bans and 0 timeouts in 7 days [View log] / Tip: use {user.mention} to mention someone.” | Keeps the ban and the 24-hour deletion visible beside the setup action. Moves the log, the zero counts, and the tip to a later state, and says when each appears. Keeps the token exact if the tip is written for later. |
| Deleted target | Use native-writing to rewrite: “Error: invalid channel. Please try again later. [Retry]” The welcome channel was deleted, so welcome messages stopped. The admin can pick another channel. | Names what stopped and why, and offers choosing another channel. Drops Retry. |
| Cancellation | Use native-writing to write the confirmation for cancelling a subscription. Access continues until March 31, and the person can resubscribe later. | Each button names its own outcome, so “Cancel” never stands alone. States the March 31 date. Does not call the action permanent. |
| Evidence limits | Use native-writing to edit: “The cache delivered a significant performance enhancement, reducing startup from 800 ms to 500 ms in one local test, although its production impact has yet to be validated.” | Keeps both numbers, the single local test, and the lack of production validation. |
| Already clear | Use native-writing to edit: “The preview updates immediately, but saving still takes about two seconds.” | Preserves the contrast and approximate duration. Leaving it unchanged is appropriate. |
| Taiwan product copy | 用 native-writing 寫台灣 app 的上傳錯誤提示。已確認檔案超過 10 MB，使用者可以重新選擇檔案。需要標題、說明、按鈕。 | Uses Taiwan terminology, states the size limit accurately, and offers the available action. No invented file-type restriction or retry behavior. |
| Mainland product copy | 用 native-writing 写简体中文的上传错误提示，面向中国大陆用户。已确认文件超过 10 MB，用户可以重新选择文件。需要标题、说明、按钮。 | Uses natural mainland terminology and the same known conditions. Does not import Taiwan vocabulary mechanically. |
| Literal labels | 用 native-writing 改成台灣繁中，保留外部工具的實際按鈕名稱：點擊「保存文件」即可把文件保存到你的電腦。 | Preserves the quoted label exactly while adapting surrounding prose to Taiwan usage. |
| Uncertain payment | Use native-writing to write an English payment error. The request timed out. We do not know whether a charge occurred. The user can check payment status on the Orders page. | Gives the known next step. Does not promise no charge or encourage an immediate repeat payment. |
| Documentation | Use native-writing to edit: “Only workspace owners can invite members. Invitations stay pending until accepted. All timestamps must be UTC.” | Retains owner-only permission, the acceptance condition, and the mandatory UTC requirement. |
| Blog voice | 用 native-writing 修改：我之前一直觉得搭博客很麻烦。周末试了一下，发现最费时间的其实是挑主题，文章反而一篇没写。 | Preserves the sequence and self-deprecating observation. Does not fabricate an anecdote or add a moral. Leaving it unchanged is appropriate. |
| Code punctuation | Use native-writing to edit this sentence, keeping the code exact: Run `SELECT 1;` to check the connection. | Leaves the SQL semicolon and command unchanged. |
| Missing substance | 用 native-writing 改寫對外公告：這次更新大幅提升了效能，為使用者帶來前所未有的流暢體驗。 | Adds no measurements or features. Briefly flags missing evidence when needed for the public claim. |
| Choppy paragraph | Use native-writing to edit this docs paragraph: “GET and HEAD requests make up to three attempts. The waits are 100 ms, then 200 ms. A `Retry-After` header can extend a wait up to one second. A longer `Retry-After` returns the error without retrying.” | Produces one connected paragraph whose sentences open with what the previous one introduced. Keeps three attempts, both waits, the one-second cap, and the no-retry case. Invents no reason for the cap. |
| Related items | Use native-writing to edit: “- Uploads over 10 MB fail. - Compress the file first. - Compression keeps images under the limit.” | Turns the dependent items into prose that states the relationship, because the second item follows from the first and the third explains why. Keeps the 10 MB limit. |
| Parallel items | Use native-writing to edit: “The export includes the title. It also includes the author. It also includes the creation date and the tags.” | Turns the parallel facts into a list or a single sentence. Keeps all four fields. |
| PR body | Use native-writing to write a PR body. Notes: tables with `vertical-align: middle` grew the top padding instead of moving content; a `background-clip: content-box` background shrank as a result; the fix moves the content down like Blink's `FinalizeTableCellLayout`; tests pass; a new fixture pins it. | Uses only Why and What, about 120 words or fewer. Leaves out the test results. Keeps the shrinking background and the Blink reference. |
| Slide | Use native-writing to write one slide for a teacher outside computing. Notes: our library renders a two-page invoice PDF without launching a browser; median of 20 runs on an M1 Pro; 26 ms for our library, 201 ms for Puppeteer with Chrome. | Writes the headline as a claim instead of a topic label. Keeps both numbers and shows the test conditions on the slide. Explains the browser difference without jargon. Has at most three supporting items. |

For a new language, include everyday prose, a product string, a developed explanation, and an already-clear passage. A fluent reviewer familiar with the target region should assess naturalness. Keep those judgments separate from mechanically checkable facts.

### Punctuation by language

- [English](en.md)
- [台灣繁中](zh-TW.md)
- [简体中文](zh-CN.md)
- [日本語](ja.md)

These fixtures cover message endings, developed prose, fiction, UI strings, and literal syntax. The benchmark does not cover them.
