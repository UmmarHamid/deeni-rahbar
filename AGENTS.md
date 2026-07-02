# AI Agent Instructions

These instructions are for Google Antigravity, Codex, Claude, Gemini, and any other AI coding agent working in this repository.

## Project Mission

Deeni Rahbar is a mobile-first Islamic utility app for Muslims. It is built as one umbrella app with independent modules for religious and life-admin workflows such as Qasr, Qurbani, Zakat, Warasat, Ramadan, Qadha, Islamic Calendar, and Adhkar.

The product should feel calm, premium, trustworthy, and modern. It must treat religious guidance carefully. Outputs should be framed as guidance unless methodology and content have been reviewed by qualified scholars.

## Required Context Files

Read these files before making meaningful changes:

- `README.md` for setup, scripts, and developer workflow.
- `TECHNICAL_STACK_BLUEPRINT.md` for architecture and infrastructure direction.
- `DESIGN.md` for product design, UI rules, and Stitch prompting context.
- `src/theme/index.ts` for current design tokens.
- `tailwind.config.js` for NativeWind token names.

Important: Expo changes often. This app uses Expo SDK 57. When touching Expo config, routing, Metro, native dependencies, or build behavior, consult the versioned Expo SDK 57 docs: `https://docs.expo.dev/versions/v57.0.0/`.

## Current Stack

- Expo SDK 57
- React Native 0.86
- React 19
- TypeScript
- Expo Router
- Metro bundler
- Yarn v4
- NativeWind and Tailwind CSS
- React Hook Form
- Zod
- TanStack Query
- Zustand
- AsyncStorage
- Lucide React Native
- Vitest for pure logic tests
- Jest, jest-expo, and React Native Testing Library for component tests

Do not migrate the mobile app to Vite. Metro is the current mobile bundler.

## Commands

Use Yarn, not npm.

```bash
yarn install
yarn start
yarn android
yarn ios
yarn web
yarn typecheck
yarn lint
yarn test:logic
yarn test:components
yarn test:run
```

Before considering work complete, run:

```bash
yarn typecheck
yarn lint
yarn test:run
```

If a change is documentation-only, tests are optional, but mention that they were skipped.

## Source Structure

Keep the current structure:

```text
src/
  app/          Expo Router routes and navigation shell
  assets/       App images, icons, and fonts
  components/   Global reusable components
  constants/    Shared constants
  modules/      Feature modules grouped by Islamic utility
  providers/    App-level providers
  queries/      Shared TanStack Query client and query keys
  state/        Global Zustand stores
  styles/       NativeWind global CSS
  theme/        Global design tokens and navigation themes
  types/        Shared TypeScript types
  utils/        Shared utility functions
```

Each module should own its local files:

```text
src/modules/<module>/
  api/
  components/
  constants/
  engine/
  forms/
  queries/
  schemas/
  screens/
  state/
  types/
  utils/
```

Only move code into global folders when at least two modules need it.

## Module Implementation Rules

Religious calculation logic must not live inside UI components.

Use this flow:

```text
Screen
-> Form
-> Zod Schema
-> Calculation Engine
-> Methodology / Constants
-> Explanation Copy
-> Result Display
-> Optional Saved Record
```

Rules:

- Put pure calculation or eligibility logic in `engine/`.
- Put validation in `schemas/`.
- Put user-facing explanatory copy in `constants/`.
- Put React Hook Form UI in `forms/`.
- Put route-level composition in `screens/`.
- Add tests for any calculation or eligibility logic.
- Keep methodology assumptions explicit and easy to review.
- Do not present complex religious cases as final fatwa.

## Design Rules

Use the design system in `DESIGN.md`.

Implementation tokens live in:

- `src/theme/index.ts`
- `tailwind.config.js`

Use NativeWind token classes where practical:

- `bg-main`
- `bg-surface`
- `bg-surface-variant`
- `border-line`
- `text-content-primary`
- `text-content-secondary`
- `bg-primary-deep-teal`
- `text-primary-deep-teal`
- `text-semantic-error`
- `text-accent-copper-rose`

Prefer:

- mobile-first layouts
- responsive dark/light mode support using theme tokens
- clear hierarchy
- generous spacing
- 48px minimum touch targets
- calm, sparse screens
- Lucide icons when an icon is needed

Avoid:

- dense dashboards too early
- marketing-style landing pages inside the app
- decorative clutter
- hard-coded colors when tokens exist
- one-off components that should be module-local

## Testing Rules

Use Vitest for pure TypeScript logic:

```text
*.test.ts
```

Use Jest and React Native Testing Library for React Native component tests:

```text
*.component.test.tsx
```

React Native Testing Library v14 APIs are async in this repo. Await `render` and `fireEvent` calls.

Example:

```tsx
const { getByTestId } = await render(<MyComponent />);
await fireEvent.press(getByTestId('submit'));
```

## Backend Rules

There is no backend yet. Do not add one unless the task explicitly requires it.

When backend work becomes necessary, Supabase is the preferred default. Use it for:

- auth
- saved calculations
- profile/preferences sync
- reviewed content
- methodology versions
- audit logs

Keep calculations local-first where practical.

## Privacy And Religious-Sensitivity Rules

The app may handle religious, financial, and family information.

- Do not require login for basic calculators.
- Minimize data collection.
- Avoid sending detailed financial or inheritance inputs to third-party AI services.
- Store methodology and content version with future saved results.
- Make disclaimers visible for ruling-sensitive outputs.
- Ask for expert review before claiming final religious authority.

## Git And Change Hygiene

- Keep changes scoped to the requested task.
- Do not rewrite unrelated files.
- Do not remove user changes unless explicitly asked.
- Prefer small, reviewable commits.
- Update docs when architecture, scripts, or workflow changes.
- Mention any tests that were not run.

## Useful Prompt Pattern For Agents

When starting a task, first summarize:

1. Which module or layer is affected.
2. Which files you will inspect.
3. Whether the change needs tests.
4. Whether religious methodology or expert review is involved.

Then implement, verify, and summarize the result.
