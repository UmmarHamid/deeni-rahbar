# Deeni Rahbar

Deeni Rahbar is a mobile-first Islamic utility app built with Expo and React Native. The goal is to grow the product gradually as a modular app, where each Islamic utility such as Qasr, Qurbani, Zakat, Warasat, Ramadan, Qadha, Calendar, and Adhkar can be developed, tested, and maintained independently.

## Tech Stack

- **Runtime:** Expo SDK 58, React Native 0.88, React 19
- **Routing:** Expo Router
- **Language:** TypeScript
- **Package manager:** Yarn v4
- **Styling:** NativeWind, Tailwind CSS
- **Forms:** React Hook Form
- **Validation:** Zod
- **Server state:** TanStack Query
- **Local state:** Zustand
- **Persistence:** AsyncStorage
- **Icons:** Lucide React Native
- **Logic tests:** Vitest
- **Component tests:** Jest, jest-expo, React Native Testing Library
- **Linting/formatting:** ESLint, Prettier

See [TECHNICAL_STACK_BLUEPRINT.md](./TECHNICAL_STACK_BLUEPRINT.md) for the current architecture and infrastructure blueprint.
See [DESIGN.md](./DESIGN.md) for the design system and Stitch prompting context.
See [AGENTS.md](./AGENTS.md) and [AI_TOOL_MIGRATION_GUIDE.md](./AI_TOOL_MIGRATION_GUIDE.md) for AI coding-agent and design-tool workflows.

## Prerequisites

Install the following before working on the app:

- Node.js LTS. Node 22 is recommended.
- Corepack, usually included with recent Node versions.
- Expo Go on your Android or iOS device for quick physical-device testing.
- Android Studio only if you want to run an Android emulator or create native Android builds.
- Xcode only if you want to run an iOS simulator or create native iOS builds. Xcode requires macOS.

Enable Yarn through Corepack:

```bash
corepack enable
```

## Setup

Install dependencies:

```bash
yarn install
```

This repo uses Yarn v4 with `node_modules` linking. Prefer Yarn commands instead of npm commands so the lockfile stays consistent.

### Environment Variables

Location search uses Ola Maps via `EXPO_PUBLIC_OLA_MAPS_API_KEY`:

- **Local dev & manual `eas update`:** Create `.env.local` in the repo root (gitignored via `.env*.local`):
  ```env
  EXPO_PUBLIC_OLA_MAPS_API_KEY=your_ola_maps_api_key
  ```
  Restart Expo (`yarn start -c`) after updating `.env.local`.
- **GitHub Actions OTA updates:** Add `EXPO_PUBLIC_OLA_MAPS_API_KEY` in GitHub **Settings → Secrets and variables → Actions**.
- **EAS Cloud native builds (`eas build`):** `.env.local` is gitignored, so add `EXPO_PUBLIC_OLA_MAPS_API_KEY` in **EAS Environment Variables** (Expo dashboard or `eas env:create`) for the `development`, `preview`, and `production` environments.

## Running The App

Start the Expo development server:

```bash
yarn start
```

Run directly for a platform:

```bash
yarn android
yarn ios
yarn web
```

The app is mobile-first. Web is supported through Expo/Metro, but mobile behavior should be treated as the main development target.

## Testing On A Real Device

1. Install **Expo Go** from the Google Play Store or Apple App Store.
2. Connect your phone and development machine to the same Wi-Fi network.
3. Start the app:

```bash
yarn start
```

4. Scan the QR code shown by Expo.
5. The app should open inside Expo Go.

If the local network connection does not work, use tunnel mode:

```bash
yarn expo start --tunnel
```

Expo may ask to install tunnel support the first time. Accept the prompt if needed.

Expo Go is enough for the current stack. If future modules require custom native code that Expo Go does not include, use an Expo development build instead.

## Project Structure

```text
src/
  app/          Expo Router app routes and navigation shells
  components/   Global reusable UI components
  modules/      Feature modules grouped by product area
  providers/    App-level providers such as React Query and safe area
  queries/      Shared query client and query key helpers
  state/        Global Zustand stores
  styles/       NativeWind global CSS
  theme/        Global design tokens and navigation themes
  types/        Shared TypeScript types
  utils/        Shared utility functions
```

Each feature module should own its local concerns:

```text
src/modules/qasr/
  api/          Module API adapters
  components/   Module-only reusable components, when needed
  constants/    Module copy and constants
  engine/       Pure business logic
  forms/        Module forms and form tests
  queries/      Module query hooks
  schemas/      Zod schemas
  screens/      Module screens
  state/        Module-local Zustand state
  types/        Module-local TypeScript types
  utils/        Module-local utility functions
```

Keep reusable code global only when at least two modules need it. Otherwise, keep it inside the module that owns it.

## Development Commands

```bash
yarn start            # Start Expo
yarn android          # Start Expo and open Android target
yarn ios              # Start Expo and open iOS target
yarn web              # Start Expo web target
yarn lint             # Run ESLint
yarn lint:fix         # Run ESLint with auto-fixes
yarn format           # Format files with Prettier
yarn typecheck        # Run TypeScript checks
yarn test:logic       # Run Vitest logic tests
yarn test:components  # Run React Native component tests
yarn test:run         # Run logic and component tests
```

See [Deployment & CI/CD](#deployment--cicd) below for EAS native builds and OTA updates.

## Testing Strategy

Use two test layers:

- **Business logic tests:** Put pure calculation/ruling helper tests in `engine/*.test.ts` and run them with Vitest.
- **Component tests:** Put React Native UI tests in `*.component.test.tsx` and run them with Jest + React Native Testing Library.

Before committing, run:

```bash
yarn typecheck
yarn lint
yarn test:run
```

## Module Guidelines

- Keep Islamic calculation logic pure and testable inside `engine/`.
- Keep forms typed with React Hook Form and validated with Zod schemas.
- Keep explanatory copy, warnings, and scholarly-review notes in module constants where practical.
- Avoid hard-coding rulings deep inside UI components.
- **Theme Support:** The app must strictly respect the device's dark/light mode preferences. When developing a feature, ensure it works in both modes by exclusively using NativeWind semantic theme tokens.
- Add tests for any ruling-sensitive calculation or eligibility flow.
- Treat outputs as guidance unless reviewed and approved by qualified scholars.

## Deployment & CI/CD

The app uses **Expo Application Services (EAS)** for deployments and **GitHub Actions** for CI/CD.

### CI/CD Pipelines

- **PR Checks (`pr-checks.yml`)**: Runs typechecks, linting, and tests on all Pull Requests to `main`.
- **Preview Deployment (`deploy-preview.yml`)**: Pushes an Over-The-Air (OTA) update via `eas update` to the `preview` channel whenever code is merged to `main`.
- **Production Deployment (`deploy-production.yml`)**: Manual workflow to push OTA updates to the `production` channel.

### Manual Deployments (EAS CLI)

Install and sign in to EAS CLI once:

```bash
npm install -g eas-cli
eas login
```

#### When to use Native Builds vs. OTA Updates

- **Native Build (`eas build`):** Required when upgrading the Expo SDK / React Native, adding or updating native libraries or Expo `plugins`, changing native settings in `app.json` (permissions, icon, splash, scheme, package ID), or bumping `version` in `app.json` (`runtimeVersion` uses `policy: "appVersion"`).
- **OTA Update (`eas update`):** Use when only JavaScript/TypeScript code, styles, Metro-bundled assets, or `EXPO_PUBLIC_*` values change, and users already have a native build with the matching `app.json` `version`.

#### Native Builds (`eas build`)

Ensure `EXPO_PUBLIC_OLA_MAPS_API_KEY` is configured in EAS Environment Variables before running cloud builds:

```bash
# Development client builds
eas build --profile development --platform android
eas build --profile development --platform ios

# Preview builds (internal QA, listens to the "preview" OTA channel)
eas build --profile preview --platform android
eas build --profile preview --platform ios
eas build --profile preview --platform all

# Production builds (App Store / Play Store, listens to the "production" OTA channel)
eas build --profile production --platform android
eas build --profile production --platform ios
eas build --profile production --platform all
```

#### Over-The-Air Updates (`eas update`)

When run locally, `eas update` bundles with your `.env.local` values:

```bash
# Development channel (for custom development client builds)
eas update --channel development --message "Describe your changes"

# Preview channel (also runs automatically on merge to main via GitHub Actions)
eas update --channel preview --message "Describe your changes"

# Production channel (or trigger the manual "Deploy Production" GitHub Action)
eas update --channel production --message "Describe your changes"

# Or auto-fill the branch and commit message from git
eas update --auto --channel preview
```

#### Inspecting Builds & Updates

```bash
eas build:list
eas channel:view preview
eas update:list --branch preview
```

## Notes For Future Backend Work

The current app can run without a backend for local calculators and eligibility helpers. Add backend services only when a feature needs one, such as:

- user accounts
- saved calculations
- scholar-reviewed content management
- notifications
- audit logs
- server-side integrations

Until then, prefer local-first modules with pure logic, local state, and carefully tested calculation engines.
