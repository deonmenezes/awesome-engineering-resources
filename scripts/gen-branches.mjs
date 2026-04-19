#!/usr/bin/env node
// Generates branches/*.md from the shared resources data in the portfolio repo.
// Run: node scripts/gen-branches.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const dataFile = join(root, "data", "resources.json");

const { branches } = JSON.parse(readFileSync(dataFile, "utf8"));

mkdirSync(join(root, "branches"), { recursive: true });

for (const b of branches) {
  const lines = [];
  lines.push(`# ${b.name}`);
  lines.push("");
  lines.push(`> ${b.tagline}`);
  lines.push("");
  lines.push(b.description);
  lines.push("");
  lines.push(`![${b.name}](${b.heroImage})`);
  lines.push("");
  lines.push("## Contents");
  lines.push("");
  for (const t of b.topics) lines.push(`- [${t.name}](#${t.slug})`);
  lines.push("");
  for (const t of b.topics) {
    lines.push(`## <a id="${t.slug}"></a>${t.name}`);
    lines.push("");
    lines.push(t.description);
    lines.push("");
    for (const l of t.links) {
      const free = l.free ? " **FREE**" : "";
      lines.push(`- [${l.title}](${l.url}) — _${l.platform}_ · ${l.difficulty}${free}. ${l.description}`);
    }
    lines.push("");
  }
  lines.push("---");
  lines.push("");
  lines.push("[← Back to main list](../README.md)");
  writeFileSync(join(root, "branches", `${b.slug}.md`), lines.join("\n"), "utf8");
  console.log(`wrote branches/${b.slug}.md`);
}
