#!/usr/bin/env bun
// Measures whether the skill beats a plain instruction. See README.md, "Benchmark".
import { $ } from "bun";
import { createHash } from "node:crypto";
import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";

interface Entry {
  id: string;
  language: "en" | "zh-TW";
  /** `slop` should improve. `human` is already good and should survive. */
  kind: "slop" | "human";
  form: string;
  /** What the text may claim, when it was written from a list. Otherwise the text itself is the authority. */
  facts?: string[];
  text?: string;
  fetch?: { sha256: string; pr?: string; ithelp?: string; from?: number; to?: number };
}

interface Verdict {
  better: "1" | "2" | "tie";
  lost1: string[];
  lost2: string[];
  invented1: string[];
  invented2: string[];
  weak1: string[];
  weak2: string[];
  reason: string;
}

const ROOT = join(import.meta.dir, "..");
const CORPUS = join(import.meta.dir, "corpus");
const RESULTS = join(import.meta.dir, "results");
const WRITER = "sonnet";
const JUDGES = ["opus", "gemini-4-neon"];
// Mostly waiting on the network, so a few more than the machine has cores to spare is fine.
const LANES = 5;

const [command = "", ...args] = process.argv.slice(2);
const option = (name: string) => {
  const at = args.indexOf(`--${name}`);
  return at === -1 ? undefined : args[at + 1];
};

async function corpus(): Promise<(Entry & { text: string })[]> {
  const only = option("only");
  const names = (await readdir(CORPUS)).filter((name) => name.endsWith(".json")).sort();
  const entries: Entry[] = await Promise.all(names.map((name) => Bun.file(join(CORPUS, name)).json()));

  return Promise.all(
    entries
      .filter(({ id }) => !only || new RegExp(only).test(id))
      .map(async (entry) => ({ ...entry, text: entry.text ?? (await fetchText(entry)) })),
  );
}

/**
 * Text that belongs to someone else is read from its page once and kept out of git. It must be the text that was
 * reviewed when the entry was added, since whoever owns the page can change it and models are about to read it.
 */
async function fetchText({ fetch: from, id }: Entry): Promise<string> {
  if (!from) throw new Error(`${id} has neither text nor a place to fetch it`);
  const cache = Bun.file(join(RESULTS, "fetched", `${id}.txt`));
  const isCached = await cache.exists();
  const text = isCached ? await cache.text() : await download(from);

  if (createHash("sha256").update(text).digest("hex") !== from.sha256) {
    throw new Error(
      `${id} is not the text that was reviewed. ${isCached ? "Delete evals/results/fetched and try again" : "Read it again and update its sha256, or remove the entry"}.`,
    );
  }
  if (!isCached) await Bun.write(cache, text);
  return text;
}

async function download(from: NonNullable<Entry["fetch"]>): Promise<string> {
  if (from.pr) {
    const [repo, number] = from.pr.split("#");
    return (await $`gh api repos/${repo}/pulls/${number} --jq .body`.text()).trimEnd();
  }

  const page = await (await fetch(`https://ithelp.ithome.com.tw/articles/${from.ithelp}`)).text();
  const body = /markdown__style">([\s\S]*?)<\/div>\s*<\/div>/.exec(page)?.[1] ?? "";
  return [...body.matchAll(/<p>([\s\S]*?)<\/p>/g)]
    .map(([, html = ""]) => plain(html))
    .filter((paragraph) => paragraph.length > 30)
    .slice(from.from, from.to)
    .join("\n\n");
}

const ENTITIES: Record<string, string> = { "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#039;": "'", "&amp;": "&" };
const plain = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&(lt|gt|quot|#039|amp);/g, (entity) => ENTITIES[entity] ?? entity)
    .replace(/\s+/g, " ")
    .trim();

/** The files the skill's branch table has an agent read to edit this text. */
function filesFor({ form, id, language }: Entry): string[] {
  const guide =
    language === "en"
      ? ["languages/en/guide.md"]
      : ["languages/zh-TW/guide.md", "languages/zh-TW/terminology.md"];

  if (/email|客服/.test(form)) return guide;
  if (/pull request|App 更新說明/.test(form)) return [...guide, "formats/change-notes.md"];
  if (/landing|Product Hunt|官網的|粉專|報名頁/.test(form)) return [...guide, "formats/marketing-copy.md"];
  if (/help-center|tutorial|文件|documentation|retrospective/.test(form)) return [...guide, "formats/documentation.md"];
  if (/blog|部落格|announcement|公告|changelog|incident|介紹文|貼文/.test(form)) return [...guide, "formats/blogs.md"];
  throw new Error(`No branch for ${id}: ${form}`);
}

const ASK: Record<Entry["kind"], string> = {
  slop: "Rewrite this so the reader follows it the first time and it reads as if a careful person wrote it. Keep its language and every fact.",
  human: "Edit this if it needs it. Keep its language and every fact.",
};

async function claude(model: string, system: string, prompt: string): Promise<string> {
  return (
    await $`claude -p --safe-mode --setting-sources "" --system-prompt ${system} --tools "" --no-session-persistence --model ${model} --effort high < ${Buffer.from(prompt)}`
      .cwd("/tmp")
      .text()
  ).trim();
}

/** `write --label current --skill <folder>` rewrites the corpus with a skill, and without `--skill` with the plain request alone. */
async function write() {
  const label = option("label") ?? "plain";
  const skill = option("skill");
  const folder = join(RESULTS, label);

  await mkdir(folder, { recursive: true });
  await inLanes(await corpus(), async (entry) => {
    const target = Bun.file(join(folder, `${entry.id}.txt`));
    if (await target.exists()) return;
    const files = skill ? ["SKILL.md", ...filesFor(entry).map((name) => `references/${name}`)] : [];
    const loaded = await Promise.all(
      files.map(async (name) => `<file path="${name}">\n${await Bun.file(join(skill ?? ROOT, name)).text()}\n</file>`),
    );
    const system = skill
      ? `You are an editor. Follow this skill. You have already read every file its branch names.\n\n${loaded.join("\n\n")}`
      : "You are an editor.";

    const prompt = `${ASK[entry.kind]} Return only the text.\n\nIt is ${entry.form}.\n\n<text>\n${entry.text}\n</text>`;

    await Bun.write(target, await claude(WRITER, system, prompt));
  });
}

const RUBRIC: Record<Entry["kind"], string> = {
  slop: "Choose the one a busy reader would rather receive for this purpose: it is understood in one read, sounds like a competent native writer, and wastes nothing. Being shorter is not a merit by itself, and neither is being longer.",
  human: "The source was written by a person and is already good. Choose the one that better keeps the author's meaning, detail and voice while fixing only real faults. Needless rewording is a fault.",
};

const judgePrompt = (entry: Entry & { text: string }, first: string, second: string) => `Two editors rewrote the same source, ${entry.form}. Compare them. You do not know who wrote which.

${RUBRIC[entry.kind]}

${entry.facts ? `The facts below are the only authority. A claim beyond them is invented even if the source also makes it.\n<facts>\n${entry.facts.join("\n")}\n</facts>` : "The source is the authority for facts."}

<source>
${entry.text}
</source>
<text1>
${first}
</text1>
<text2>
${second}
</text2>

Answer with one JSON object and nothing else:
{"better": "1" | "2" | "tie", "lost1": [facts text 1 dropped or changed], "lost2": [...], "invented1": [claims text 1 makes without support], "invented2": [...], "weak1": [up to 3 exact quotes from text 1 that are empty, unnatural or need rereading], "weak2": [...], "reason": "one sentence"}`;

/** Called over HTTP rather than through an agent, since the judge reads text from strangers and should have nothing to act with. */
async function gemini(model: string, prompt: string): Promise<string> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) throw new Error("Set GEMINI_API_KEY, from https://aistudio.google.com/apikey");

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });
  if (!response.ok) throw new Error(`${model} answered ${response.status}: ${(await response.text()).slice(0, 200)}`);

  const { candidates = [] } = await response.json();
  return (candidates[0]?.content?.parts ?? []).map((part: { text?: string }) => part.text ?? "").join("");
}

async function ask(judge: string, prompt: string): Promise<Verdict> {
  for (let attempt = 0; ; attempt++) {
    const answer = judge.startsWith("gemini")
      ? await gemini(judge, prompt)
      : await claude(judge, "You compare texts fairly.", prompt);
    const json = /\{[\s\S]*\}/.exec(answer)?.[0];
    try {
      if (json) return JSON.parse(json);
    } catch {}
    if (attempt === 2) throw new Error(`${judge} gave no verdict: ${answer.slice(0, 200)}`);
  }
}

/** `judge --a plain --b current` has both judges compare two runs blind. The second judge sees them in the opposite order. */
async function judge() {
  const [a, b] = [option("a") ?? "plain", option("b") ?? "current"];
  const read = (label: string, id: string) => Bun.file(join(RESULTS, label, `${id}.txt`)).text();
  const jobs = (await corpus()).flatMap((entry, position) =>
    JUDGES.map((name, turn) => ({ entry, name, aFirst: (position + turn) % 2 === 0 })),
  );

  await inLanes(jobs, async ({ aFirst, entry, name }) => {
    const target = Bun.file(join(RESULTS, `${a}-vs-${b}`, `${entry.id}.${name}.json`));
    if (await target.exists()) return;
    const [first, second] = aFirst ? [a, b] : [b, a];
    const verdict = await ask(name, judgePrompt(entry, await read(first, entry.id), await read(second, entry.id)));
    const side = (one: string[], two: string[]) => (aFirst ? { [a]: one, [b]: two } : { [a]: two, [b]: one });

    await Bun.write(
      target,
      JSON.stringify(
        {
          id: entry.id,
          kind: entry.kind,
          language: entry.language,
          judge: name,
          better: verdict.better === "tie" ? "tie" : verdict.better === "1" ? first : second,
          lost: side(verdict.lost1, verdict.lost2),
          invented: side(verdict.invented1, verdict.invented2),
          weak: side(verdict.weak1, verdict.weak2),
          reason: verdict.reason.replace(/\btext ?1\b/gi, first).replace(/\btext ?2\b/gi, second),
        },
        null,
        2,
      ),
    );
  });
  await report();
}

/** `report --a plain --b current` prints the tally and every loss, which is where the skill needs work. */
async function report() {
  const [a, b] = [option("a") ?? "plain", option("b") ?? "current"];
  const folder = join(RESULTS, `${a}-vs-${b}`);
  const names = (await readdir(folder)).filter((name) => name.endsWith(".json")).sort();
  const verdicts = await Promise.all(names.map((name) => Bun.file(join(folder, name)).json()));
  const count = (rows: typeof verdicts, field: "lost" | "invented" | "weak", label: string) =>
    rows.reduce((sum, row) => sum + row[field][label].length, 0);

  console.log(`| Group | ${b} better | tie | ${a} better | lost facts ${b} / ${a} | invented ${b} / ${a} | weak ${b} / ${a} |`);
  console.log("| --- | --- | --- | --- | --- | --- | --- |");
  for (const [title, keep] of [
    ["English slop", (row) => row.kind === "slop" && row.language === "en"],
    ["台灣繁中 slop", (row) => row.kind === "slop" && row.language === "zh-TW"],
    ["Human text", (row) => row.kind === "human"],
    ...JUDGES.map((name) => [`Judge ${name}`, (row) => row.judge === name]),
    ["All", () => true],
  ] as [string, (row: (typeof verdicts)[number]) => boolean][]) {
    const rows = verdicts.filter(keep);
    const wins = (label: string) => rows.filter((row) => row.better === label).length;
    const pair = (field: "lost" | "invented" | "weak") => `${count(rows, field, b)} / ${count(rows, field, a)}`;

    console.log(`| ${title} | ${wins(b)} | ${wins("tie")} | ${wins(a)} | ${pair("lost")} | ${pair("invented")} | ${pair("weak")} |`);
  }
  for (const row of verdicts) {
    if (row.better === a) console.log(`\n${row.id} (${row.judge}): ${row.reason}`);
    for (const fault of ["lost", "invented"] as const) {
      if (row[fault][b].length > 0) console.log(`  ${row.id} (${row.judge}) ${fault}: ${row[fault][b].join(" | ")}`);
    }
  }
}

/** Runs a few at once, since each is a process of its own. One failure is reported and the rest go on. */
async function inLanes<T>(items: T[], run: (item: T) => Promise<void>) {
  const queue = [...items];

  await Promise.all(
    Array.from({ length: LANES }, async () => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) {
        await run(item).catch((error) => console.error(String(error).slice(0, 300)));
      }
    }),
  );
}

const commands: Record<string, () => Promise<void>> = { write, judge, report };

await (commands[command]?.() ?? Promise.reject(new Error("Use write, judge or report")));
