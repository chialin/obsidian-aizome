import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import postcss from "postcss";

const root = postcss.parse(readFileSync("theme.css", "utf8"));
const MODES = ["light", "dark"];
const MIN_CONTRAST = 4.5;

// [text, background] pairs, named without the --aizome- prefix
const TEXT = ["text", "muted", "accent", "h1", "h2", "h3", "h4", "h5", "h6"];
const PAIRS = [
  ...TEXT.map((name) => [name, "bg"]),
  ["text", "side"],
  ["muted", "side"],
  ["accent", "side"],
  // The "Plain background" setting shows these on single colors
  ["gradient-text", "side"],
  ["text", "desk"],
  ["gradient-text", "desk"],
  // The open file with the "Plain top-level folders" setting
  ["accent", "blue-soft"],
  ["code-ink", "code-bg"],
  ["text", "highlight"],
  ...["text", "gradient-text", "accent"].flatMap((name) => [
    [name, "drawer-top"],
    [name, "drawer-bottom"],
  ]),
  ["text", "card"],
  ["muted", "card"],
  ...["0", "1", "2", "3", "4", "other"].map((n) => ["text", `folder-${n}`]),
];

function readPalette(mode) {
  const palette = new Map();
  root.walkRules(`.theme-${mode}`, (rule) => {
    rule.each((node) => {
      if (node.type === "decl" && node.prop.startsWith("--aizome-")) {
        palette.set(node.prop, node.value);
      }
    });
  });
  return palette;
}

const palettes = Object.fromEntries(MODES.map((m) => [m, readPalette(m)]));

// Variables set on specific elements, such as --aizome-task-color.
// Settings only override palette variables, so their rules do not count as definitions.
const localVariables = new Set();
root.walkDecls(/^--aizome-/, (decl) => {
  const { selector } = decl.parent;
  if (
    !MODES.some((m) => selector === `.theme-${m}`) &&
    !selector.startsWith("body.aizome-")
  ) {
    localVariables.add(decl.prop);
  }
});

// Text on the desktop gradients has to pass on every color stop
const GRADIENT_PAIRS = [
  ["gradient-text", "desk-gradient"],
  ["text", "desk-gradient"],
  ["gradient-text", "side-gradient"],
  ["text", "side-gradient"],
  ["accent", "side-gradient"],
];

function luminance(hex) {
  assert.match(hex ?? "", /^#[0-9a-f]{6}$/i, "expected a six-digit hex color");
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

for (const mode of MODES) {
  const other = mode === "light" ? "dark" : "light";

  test(`${mode}: every --aizome-* variable in use is defined`, () => {
    const missing = new Set();
    root.walkDecls((decl) => {
      const appliesToMode = decl.parent.selectors.some(
        (s) => !s.includes(`.theme-${other}`),
      );
      if (!appliesToMode) return;
      for (const [, name] of decl.value.matchAll(
        /var\(\s*(--aizome-[\w-]+)/g,
      )) {
        if (!palettes[mode].has(name) && !localVariables.has(name)) {
          missing.add(`${name} (line ${decl.source.start.line})`);
        }
      }
    });
    assert.deepEqual([...missing], []);
  });

  for (const [text, background] of PAIRS) {
    test(`${mode}: ${text} on ${background} has at least ${MIN_CONTRAST}:1 contrast`, () => {
      const ratio = contrast(
        palettes[mode].get(`--aizome-${text}`),
        palettes[mode].get(`--aizome-${background}`),
      );
      assert.ok(ratio >= MIN_CONTRAST, `contrast is ${ratio.toFixed(2)}:1`);
    });
  }

  for (const [text, gradient] of GRADIENT_PAIRS) {
    test(`${mode}: ${text} on ${gradient} has at least ${MIN_CONTRAST}:1 contrast`, () => {
      const stops =
        palettes[mode].get(`--aizome-${gradient}`)?.match(/#[0-9a-f]{6}/gi) ??
        [];
      assert.ok(stops.length > 1, "expected a gradient with hex color stops");
      for (const stop of stops) {
        const ratio = contrast(palettes[mode].get(`--aizome-${text}`), stop);
        assert.ok(
          ratio >= MIN_CONTRAST,
          `contrast on ${stop} is ${ratio.toFixed(2)}:1`,
        );
      }
    });
  }
}
