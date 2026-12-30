# Aizome

An Obsidian theme. This file holds the project rules for Claude and for human contributors. To change a rule, edit this file in a pull request.

## Files

| File                                 | Purpose                                                   |
| ------------------------------------ | --------------------------------------------------------- |
| `theme.css`                          | The whole theme. Plain CSS, no build step.                |
| `manifest.json`                      | Theme name and version, read by Obsidian.                 |
| `README.md`                          | User documentation, in English and Traditional Chinese.   |
| `screenshot.png`                     | Preview for the Obsidian theme directory, 512×288 pixels. |
| `docs/images/`                       | Images shown in `README.md`.                              |
| `.github/workflows/checks.yml`       | Checks run on every pull request.                         |
| `.github/workflows/release.yml`      | Release workflow, run by hand.                            |
| `.github/release-notes/<version>.md` | Optional release notes for a version.                     |
| `tests/`, `scripts/`, `package.json` | Development checks. Not part of the theme.                |

## Language

- `README.md` is bilingual. Update the English and Traditional Chinese sections together.
- Everything else is in English: code comments, commits, branches, pull requests and release notes.
- Exception: the labels in the settings block of `theme.css` have a Traditional Chinese translation, in `title.zh-TW` and `description.zh-TW`.

## Workflow

- Every change goes through a pull request, documentation included. Never push to `main`.
- Only the repository owner (`chialin`) merges. Claude and other contributors open the pull request and stop there.
- Start each branch from the latest `main`. Name it `feature/<topic>`, `fix/<topic>` or `docs/<topic>`. Branches named `claude/<topic>` by Claude Code sessions are fine too.
- Keep one topic per pull request.
- Write commit subjects as a short sentence starting with a verb, without a prefix or a final period: `Add a manual release workflow`.

## Version

Set `version` in `manifest.json` in the same pull request as the change:

| Change                                    | Bump                                 | Example       |
| ----------------------------------------- | ------------------------------------ | ------------- |
| New feature                               | Middle number, last number back to 0 | 0.1.0 → 0.2.0 |
| Fix                                       | Last number                          | 0.1.0 → 0.1.1 |
| Only documentation, comments or workflows | None                                 |               |

The settings block in `theme.css` is a comment, so `version:check` does not see it. Bump the version by hand when you change only that block.

If another pull request merges first and takes the same version, update from `main` and bump again.

## Editing theme.css

- The file is split into numbered sections. Add rules to the section they belong to.
- Sections 1–16 cover light mode and shared rules. Section 17 is dark mode. A change to a color or a `.theme-light` rule usually needs a matching change in section 17.
- Use the `--aizome-*` variables for colors. Define a new color in both palettes (sections 1 and 17).
- The `@settings` comment at the top defines the options of the Style Settings plugin. The theme must look the same without the plugin, so each default repeats the value in the CSS, and each on/off setting is off by default.
- Prefer setting Obsidian's own CSS variables over overriding its selectors.
- Obsidian adds its own styles on mobile under `.is-mobile`, `.is-phone` and `.is-tablet`. These can clash with desktop rules, so check them whenever you change spacing, borders or backgrounds.

## Automated checks

Every pull request runs these checks. Run them locally with Node 22 or later: `npm ci` once, then `npm run check`.

| Command                 | Checks                                                                                                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run format:check`  | Prettier formatting. Fix with `npm run format`.                                                                                                                         |
| `npm run lint`          | CSS errors, with Stylelint.                                                                                                                                             |
| `npm test`              | Every `--aizome-*` variable in use is defined in each mode, and the main text colors have at least 4.5:1 contrast. The settings block has the same defaults as the CSS. |
| `npm run version:check` | `manifest.json` has a newer version when the styles in `theme.css` changed. Compares with `origin/main`; comments and formatting do not count.                          |

When you add a text color, add its pair to `PAIRS` in `tests/palette.test.js`.

## Checks for visual changes

Test in Obsidian by copying `theme.css` and `manifest.json` to `.obsidian/themes/Aizome/` in a vault. If you can only check in a simulated page, say so in the pull request.

Include in the pull request:

- [ ] Before and after screenshots of the same view
- [ ] Both light and dark mode
- [ ] Both desktop and phone
- [ ] Text contrast of at least 4.5:1 against its background, for any color you changed

## Release

The owner releases from `main`: Actions > Release > Run workflow. The workflow tags the version in `manifest.json`, without a `v`, and attaches `manifest.json` and `theme.css`. It uses `.github/release-notes/<version>.md` if that file exists, and generates notes otherwise. It fails if the version is already released.
