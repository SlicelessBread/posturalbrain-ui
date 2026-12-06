# AGENTS.md

Rules for whoever reviews a change to this repository. It is a design system as an installable package: one
stylesheet, design tokens and React components that several apps install from GitHub at a version tag.
User-facing text and guides are in Italian; code, comments, commits and pull requests are in English.

## Code Review Rules

### Security

- The repository is public: no real names of people or of a business, no logo that is not the system's own,
  no data, no secrets. Finding one is P0.
- `ThemeScript` is an inline script made of constants only: nothing may let markup close the `<script>` early.
- `dangerouslySetInnerHTML` is used twice, with the package's own strings only (`Icon`: an icon picked by
  name from the generated table; `ThemeScript`). Never with a value an app passes.
- Tags are made only by `.github/workflows/release.yml`; a change to that workflow or to
  `scripts/release-version.mjs` is reviewed as P0 territory.

### Data integrity

- Single sources: values in `design-system/project/tokens.json`, styles in
  `design-system/project/components/bundle.css`. `styles.css`, `src/icons.generated.ts`,
  `src/theme/colors.generated.ts` and the previews are generated: a hand edit, or a stale generated file, is P1.
- A renamed or removed prop, component, class or token breaks the apps: the pull request must say so and
  advise a `minor` release.

### Correctness

- Every colour is a token variable: no literal colour, no `[data-theme]` selector in `bundle.css`. Contrast
  pairs in `design-system/contrast-pairs.json` must hold in both themes.
- The entry (`src/index.ts`) has no `"use client"` and uses named re-exports; a file gets `"use client"` only
  if it holds state or creates handlers.
- The package does not depend on Next (links come through `as` / `linkAs`) and never formats money or dates.
- Nothing travels with reduced motion. New movement is declared inside `prefers-reduced-motion:
  no-preference`; older rules are stopped by the override under `.pb-app`, the class an app puts on its
  `body`. Real `backdrop-filter` only on bars and overlays; `Sheet` and `ConfirmDialog` are real `<dialog>`s.
- Decorative marks and icons stay out of what is read aloud; a control has an accessible name (`IconButton`
  requires `label`; a `Button` takes it from its text).

### Tests

- `npm run typecheck`, `npm test` and `npm run test:example` pass; there is no CI here, so the pull request
  says they were run.
- A new class is shown in a preview (a test fails otherwise). A new component has an example in `examples/`
  and a check in a test file: no test enforces this, so the reviewer does.
- The pull request fills in the release advice (what, which number, why). Nothing is tagged automatically.

## Severity

- **P0**: must be fixed before merge. Someone could read or change data they should not, real data could be
  lost or corrupted, something real would be sent or deleted by mistake, or production would not start.
- **P1**: should be fixed before merge, or the pull request says why not. Wrong behaviour a person would meet
  in normal use, a rule of this file broken without that harm yet, or a change with no test where one fits.
- Anything else (style, naming, a nicer way) is a suggestion: say so, and do not block on it.

## Maintaining this file

- This file is for reviewers (people and review bots). How the code is built is in `CLAUDE.md`; when the two
  disagree, `CLAUDE.md` describes the code and this file must be corrected.
- Change it in the same pull request that changes a rule it states (a new public route, a new thing sent
  outside, a new table, a new kind of test). Remove a rule when the code it protects is gone.
- Keep it short: one line per rule, each naming the file or function that holds it. No secrets, no real
  people's data, no values of environment variables.
