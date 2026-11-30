// node tools/validate.mjs [--write]   Checks every pattern; --write also rebuilds references/index.md.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
const root = join(dirname(fileURLToPath(import.meta.url)), ".."), S = join(root, "skills/ux-that-sells"), R = join(S, "references");
const errors = [], err = (f, m) => errors.push(`${f}: ${m}`), read = p => readFileSync(p, "utf8");
const FIELDS = ["When", "Problem", "Do", "Avoid", "Build", "Check", "Evidence"], LEVELS = ["research", "standard", "case-study", "practice"];
const patterns = [];
for (const f of readdirSync(R).filter(f => f.endsWith(".md") && f !== "index.md").sort()) {
  for (const part of read(join(R, f)).split(/^## /m).slice(1)) {
    const head = part.split("\n")[0], m = head.match(/^([A-Z]+-\d{2}) — (.+)$/);
    if (!m) { err(f, `bad heading "${head}" (expected "ID-00 — Title")`); continue; }
    const [, id, title] = m, get = k => part.match(new RegExp(`^\\*\\*${k}:\\*\\*[ ]?(.*)$`, "m"));
    for (const k of FIELDS) if (!get(k)) err(f, `${id} is missing "${k}"`);
    if (!/\*\*Do:\*\*\n- /.test(part)) err(f, `${id}: "Do" must be a list`);
    const ev = get("Evidence")?.[1] || "", level = ev.split(/[ ·]/)[0];
    if (!LEVELS.includes(level)) err(f, `${id}: unknown evidence level "${level}"`);
    if (level === "case-study" && !/https?:/.test(ev)) err(f, `${id}: case-study needs a link`);
    if (level !== "practice" && !/https?:|WCAG|\(\d{4}\)/.test(ev)) err(f, `${id}: ${level} needs a source`);
    if (patterns.some(p => p.id === id)) err(f, `duplicate id ${id}`);
    patterns.push({ id, title, file: f, when: get("When")?.[1] || "", level });
  }
}
const skill = read(join(S, "SKILL.md")), fm = skill.match(/^---\n([\s\S]+?)\n---/)?.[1] || "";
const desc = fm.match(/^description: (.+)$/m)?.[1] || "", version = fm.match(/version: "(.+)"/)?.[1];
if (!/^name: ux-that-sells$/m.test(fm)) err("SKILL.md", "name must stay ux-that-sells");
if (desc.length < 100 || desc.length > 1024) err("SKILL.md", `description has ${desc.length} characters (100-1024)`);
if (/[<>]/.test(desc) || /: /.test(desc)) err("SKILL.md", "description must be YAML-safe: no <, > or ': '");
if (skill.split("\n").length > 300) err("SKILL.md", "over 300 lines");
for (const [, p] of skill.matchAll(/`(references\/[\w-]+\.md)`/g)) if (!existsSync(join(S, p)) && !p.endsWith("index.md")) err("SKILL.md", `missing ${p}`);
for (const f of readdirSync(R)) if (f !== "index.md" && !skill.includes(`references/${f}`)) err("SKILL.md", `does not route to ${f}`);
const known = new Set(patterns.map(p => p.id));
const all = [["SKILL.md", skill], ["README.md", read(join(root, "README.md"))], ["CHANGELOG.md", read(join(root, "CHANGELOG.md"))], ...readdirSync(R).filter(f => f !== "index.md").map(f => [f, read(join(R, f))])];
for (const [f, t] of all) {
  for (const [id] of t.matchAll(/\b(?:SELL|PAY|FORM|FB|NAV|CONT|MOT|VIS|LOOK)-\d{2}\b/g)) if (!known.has(id)) err(f, `refers to unknown ${id}`);
  for (const [re, what] of [[/[\w.+-]+@[\w-]+\.\w+/, "an e-mail"], [/\/Users\/|\/home\//, "a local path"], [/instagram\.com|tiktok\.com/, "a social link"], [/(?:^|\s)@[a-z][\w.]{3,}/m, "a social handle"], [/\b(?:sk|xi)[-_][A-Za-z0-9]{16,}/, "a key"], [/\bguarantee[ds]? (?:a |to )?(?:lift|increase|sales)/i, "a guaranteed result"]])
    if (re.test(t.replace(/@[\w-]+\/[\w-]+/g, "").replace(/\S+@\S*marketplace\S*/g, ""))) err(f, `contains ${what}`);
}
for (const f of [".claude-plugin/plugin.json", ".claude-plugin/marketplace.json"]) { const j = JSON.parse(read(join(root, f))), v = j.version || j.metadata?.version; if (v !== version) err(f, `version ${v} ≠ ${version}`); }
if (!read(join(root, "CHANGELOG.md")).includes(`## ${version}`)) err("CHANGELOG.md", `no entry for ${version}`);
let idx = `# Pattern index\n\nGenerated from the pattern files. ${patterns.length} patterns.\n`;
for (const f of [...new Set(patterns.map(p => p.file))]) idx += `\n## ${f}\n\n| ID | Rule | Use it for | Evidence |\n|---|---|---|---|\n` + patterns.filter(p => p.file === f).map(p => `| ${p.id} | ${p.title} | ${p.when.replace(/\|/g, "/")} | ${p.level} |`).join("\n") + "\n";
const rp = join(root, "README.md"), rd = read(rp), rn = rd.replace(/<b>\d+ rules<\/b>/, `<b>${patterns.length} rules</b>`);
if (process.argv.includes("--write")) writeFileSync(rp, rn); else if (rn !== rd) err("README.md", "rule count is out of date: run with --write");
for (const [, p] of rd.matchAll(/(?:src|href)="((?!https?:|#)[^"]+)"/g)) if (!existsSync(join(root, p))) err("README.md", `missing ${p}`);
const ip = join(R, "index.md");
if (process.argv.includes("--write")) writeFileSync(ip, idx); else if (!existsSync(ip) || read(ip) !== idx) err("index.md", "out of date: run with --write");
if (errors.length) { console.error(errors.map(e => "✗ " + e).join("\n")); process.exit(1); }
console.log(`✓ ${patterns.length} patterns, version ${version}`);
