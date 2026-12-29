// Fails when the styles in theme.css changed but manifest.json has no newer version.
// Changes to comments or formatting do not count.
// Usage: node scripts/check-version.js <base commit>
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import postcss from "postcss";
import prettier from "prettier";

const base = process.argv[2] ?? "origin/main";
const readBase = (file) =>
  execFileSync("git", ["show", `${base}:${file}`], { encoding: "utf8" });

async function normalize(css) {
  const root = postcss.parse(css);
  root.walkComments((comment) => comment.remove());
  const formatted = await prettier.format(root.toString(), { parser: "css" });
  return formatted.replace(/\n{2,}/g, "\n").trim();
}

function parseVersion(manifest) {
  const { version } = JSON.parse(manifest);
  if (!/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`Invalid version in manifest.json: ${version}`);
  }
  return version.split(".").map(Number);
}

function isNewer(a, b) {
  const i = a.findIndex((n, index) => n !== b[index]);
  return i !== -1 && a[i] > b[i];
}

const before = parseVersion(readBase("manifest.json"));
const after = parseVersion(readFileSync("manifest.json", "utf8"));
const stylesChanged =
  (await normalize(readBase("theme.css"))) !==
  (await normalize(readFileSync("theme.css", "utf8")));

if (stylesChanged && !isNewer(after, before)) {
  console.error(
    `theme.css changed, but the version is still ${after.join(".")} (base: ${before.join(".")}).\n` +
      "Bump version in manifest.json: middle number for a feature, last number for a fix.",
  );
  process.exit(1);
}
console.log(
  stylesChanged
    ? `Version bumped: ${before.join(".")} -> ${after.join(".")}`
    : "No style changes, so no version bump is needed.",
);
