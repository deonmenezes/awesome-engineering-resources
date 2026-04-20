#!/usr/bin/env node
// Transpiles the TS source of resources.ts and writes data/resources.json.
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const esbuildPath = require.resolve("esbuild", {
  paths: [join(dirname(fileURLToPath(import.meta.url)), "..", "..", "vibrant-web-portfolio-forge")],
});
const { buildSync } = await import(pathToFileURL(esbuildPath).href);

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const tsSrc = join(root, "..", "vibrant-web-portfolio-forge", "src", "data", "resources.ts");

const result = buildSync({
  entryPoints: [tsSrc],
  bundle: false,
  write: false,
  format: "esm",
  target: "node18",
  loader: { ".ts": "ts" },
});

const js = result.outputFiles[0].text;
const tmp = join(root, "scripts", ".resources.mjs");
writeFileSync(tmp, js, "utf8");

const mod = await import(pathToFileURL(tmp).href + `?t=${Date.now()}`);

// Rewrite local portfolio image paths to relative paths usable from branches/*.md.
const rewriteImagePath = (p) =>
  typeof p === "string" && p.startsWith("/resources/")
    ? `../assets/${p.slice("/resources/".length)}`
    : p;

const branches = mod.branches.map((b) => ({
  ...b,
  heroImage: rewriteImagePath(b.heroImage),
  topics: b.topics.map((t) => ({ ...t, image: rewriteImagePath(t.image) })),
}));

const payload = {
  branches,
  communities: mod.communities,
  linkedInCreators: mod.linkedInCreators ?? [],
  redditThreads: mod.redditThreads ?? [],
};

writeFileSync(
  join(root, "data", "resources.json"),
  JSON.stringify(payload, null, 2) + "\n",
  "utf8"
);

console.log(
  `wrote data/resources.json — ${payload.branches.length} branches, ` +
    `${payload.branches.reduce((n, b) => n + b.topics.length, 0)} topics, ` +
    `${payload.branches.reduce((n, b) => n + b.topics.reduce((m, t) => m + t.links.length, 0), 0)} links`
);
