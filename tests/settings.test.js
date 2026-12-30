import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { load } from "js-yaml";
import postcss from "postcss";

const css = readFileSync("theme.css", "utf8");
const root = postcss.parse(css);
// The same pattern as the Style Settings plugin
const blocks = [
  ...css.matchAll(/\/\*!?\s*@settings[\r\n]+?([\s\S]+?)\*\//g),
].map((match) => load(match[1]));
const settings = blocks[0]?.settings ?? [];
const ofType = (type) => settings.filter((setting) => setting.type === type);

// Follows var() until it reaches a plain value
function valueOf(selectors, name) {
  let value;
  root.walkRules((rule) => {
    if (!selectors.includes(rule.selector)) return;
    rule.each((node) => {
      if (node.type === "decl" && node.prop === name) value = node.value;
    });
  });
  const reference = value?.match(/^var\(\s*(--[\w-]+)\s*\)$/);
  return reference ? valueOf(selectors, reference[1]) : value;
}

test("there is one settings block, and its ids are unique", () => {
  assert.equal(blocks.length, 1);
  assert.ok(settings.length > 0);
  const ids = settings.map((setting) => setting.id);
  assert.deepEqual(ids, [...new Set(ids)]);
});

test("every label has a Traditional Chinese translation", () => {
  const missing = settings.flatMap((setting) =>
    ["title", "description"]
      .filter((key) => setting[key] && !setting[`${key}.zh-TW`])
      .map((key) => `${setting.id}: ${key}`),
  );
  assert.deepEqual(missing, []);
});

for (const setting of ofType("variable-themed-color")) {
  for (const mode of ["light", "dark"]) {
    test(`${setting.id}: the ${mode} default matches the palette`, () => {
      assert.equal(
        setting[`default-${mode}`],
        valueOf([`.theme-${mode}`], `--${setting.id}`),
      );
    });
  }
}

for (const setting of ofType("variable-number-slider")) {
  test(`${setting.id}: the default matches theme.css`, () => {
    assert.equal(
      `${setting.default}${setting.format ?? ""}`,
      valueOf(["body"], `--${setting.id}`),
    );
  });
}

test("every on/off setting is off by default and has rules, and the other way around", () => {
  const toggles = ofType("class-toggle");
  assert.deepEqual(
    toggles.filter((setting) => setting.default !== false),
    [],
  );
  const used = new Set();
  root.walkRules((rule) => {
    for (const [, name] of rule.selector.matchAll(/\.(aizome-[\w-]+)/g)) {
      used.add(name);
    }
  });
  assert.deepEqual([...used].sort(), toggles.map(({ id }) => id).sort());
});
