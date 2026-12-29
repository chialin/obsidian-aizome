# Aizome

An Obsidian theme. This file holds the project rules for Claude and for human contributors. To change a rule, edit this file in a pull request.

## Files

| File | Purpose |
| --- | --- |
| `theme.css` | The whole theme. Plain CSS, no build step. |
| `manifest.json` | Theme name and version, read by Obsidian. |
| `README.md` | User documentation, in English and Traditional Chinese. |
| `.github/workflows/release.yml` | Release workflow, run by hand. |
| `.github/release-notes/<version>.md` | Optional release notes for a version. |

## Language

- `README.md` is bilingual. Update the English and Traditional Chinese sections together.
- Everything else is in English: code comments, commits, branches, pull requests and release notes.

## Workflow

- Every change goes through a pull request, documentation included. Never push to `main`.
- Only the repository owner (`chialin`) merges. Claude and other contributors open the pull request and stop there.
- Start each branch from the latest `main`. Name it `feature/<topic>`, `fix/<topic>` or `docs/<topic>`. Branches named `claude/<topic>` by Claude Code sessions are fine too.
- Keep one topic per pull request.
- Write commit subjects as a short sentence starting with a verb, without a prefix or a final period: `Add a manual release workflow`.

## Version

Set `version` in `manifest.json` in the same pull request as the change:

| Change | Bump | Example |
| --- | --- | --- |
| New feature | Middle number, last number back to 0 | 0.1.0 → 0.2.0 |
| Fix | Last number | 0.1.0 → 0.1.1 |
| Only documentation, comments or workflows | None | |

If another pull request merges first and takes the same version, update from `main` and bump again.

## Editing theme.css

- The file is split into numbered sections. Add rules to the section they belong to.
- Sections 1–16 cover light mode and shared rules. Section 17 is dark mode. A change to a color or a `.theme-light` rule usually needs a matching change in section 17.
- Use the `--aizome-*` variables for colors. Define a new color in both palettes (sections 1 and 17).
- Prefer setting Obsidian's own CSS variables over overriding its selectors.
- Obsidian adds its own styles on mobile under `.is-mobile`, `.is-phone` and `.is-tablet`. These can clash with desktop rules, so check them whenever you change spacing, borders or backgrounds.

## Checks for visual changes

Test in Obsidian by copying `theme.css` and `manifest.json` to `.obsidian/themes/Aizome/` in a vault. If you can only check in a simulated page, say so in the pull request.

Include in the pull request:

- [ ] Before and after screenshots of the same view
- [ ] Both light and dark mode
- [ ] Both desktop and phone
- [ ] Text contrast of at least 4.5:1 against its background, for any color you changed

## Release

The owner releases from `main`: Actions > Release > Run workflow. The workflow tags the version in `manifest.json`, without a `v`, and attaches `manifest.json` and `theme.css`. It uses `.github/release-notes/<version>.md` if that file exists, and generates notes otherwise. It fails if the version is already released.
