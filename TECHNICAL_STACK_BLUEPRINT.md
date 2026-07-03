# Mobile App Technical Stack & Infrastructure Blueprint

This document describes the current technical architecture for **Deeni Rahbar**, a modular Islamic utility app built primarily for Android and iOS. It updates the original planning document with the stack, folder structure, tooling, and testing approach now present in the repository.

## Current Status

The app foundation is in place:

- Expo React Native app with TypeScript
- Yarn v4 package management
- Expo Router app shell
- Bottom-tab mobile navigation shell
- NativeWind and Tailwind CSS styling setup
- Centralized theme tokens
- TanStack Query provider
- Zustand local state
- React Hook Form and Zod form validation
- Qasr and Qurbani module scaffolds
- Pure business-logic tests with Vitest
- React Native component tests with Jest and React Native Testing Library
- README with setup, run, and test instructions

The app currently runs without a backend. This is intentional for the prototype phase because early modules can be local-first calculators and guided eligibility helpers.

## Product Architecture Principle

### Approach: One App, Many Modules

Deeni Rahbar should remain a single umbrella mobile app with independent feature modules.

### Why

- One trusted brand and user experience
- Shared preferences, theme, saved records, and future account system
- Easier cross-linking between related Islamic utilities
- Lower app-store maintenance burden
- Faster development than maintaining separate apps
- Easier AI-assisted development because modules can be scoped independently

### Current And Planned Modules

Current scaffolded modules:

- Home
- Qasr
- Qurbani

Placeholder or planned modules:

- Zakat
- Warasat
- Ramadan
- Qadha
- Islamic Calendar
- Adhkar

Future modules can follow the same self-contained folder pattern.

## Layer 1: Mobile Application

### Current Stack

- **Framework:** Expo SDK 57
- **Runtime:** React Native 0.86
- **React:** React 19
- **Language:** TypeScript
- **Routing:** Expo Router
- **Bundler:** Metro through Expo
- **Package Manager:** Yarn v4

### Important Decision: Metro, Not Vite

The earlier architecture discussion considered Vite. The current app uses Expo's Metro bundler because Metro is the default and best-supported bundler for React Native and Expo mobile development.

Vite can still be useful later for a separate web/admin app, but it should not replace Metro for the mobile app unless Expo support changes meaningfully.

### App Responsibilities

The mobile app owns:

- mobile UI
- guided forms
- calculators and eligibility helpers
- local-first calculation engines
- module dashboards
- user preferences
- local draft state
- future saved calculation views
- future notification preferences

## Layer 2: Repository And Source Structure

The current source structure is:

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
  theme/        Global theme tokens and navigation themes
  types/        Shared TypeScript types
  utils/        Shared utility functions
```

Current module folders:

```text
src/modules/
  adhkar/
  calendar/
  home/
  qadha/
  qasr/
  qurbani/
  ramadan/
  warasat/
  zakat/
```

## Layer 3: Feature Module Architecture

Each Islamic utility should be implemented as a self-contained module. Shared code should move into global folders only when more than one module needs it.

Current module pattern:

```text
src/modules/qasr/
  api/        Module API adapters
  constants/  Module copy and constants
  engine/     Pure calculation and eligibility logic
  forms/      React Hook Form forms and component tests
  queries/    Module query hooks
  schemas/    Zod validation schemas
  screens/    Module screens
  state/      Module-local Zustand state
  types/      Module-local TypeScript types
  utils/      Module-local utility functions
```

### Module Rule

Religious calculation logic must not be hardcoded inside UI components.

Preferred flow:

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

This keeps Islamic rulings, methodology notes, explanations, and UI concerns separated enough for future scholar review.

## Layer 4: UI, Styling, And Theme

### Current Styling Stack

- NativeWind
- Tailwind CSS
- React Native StyleSheet fallbacks where helpful
- Lucide React Native icons

### Theme Structure

Theme values live in:

```text
src/theme/index.ts
```

This file currently contains:

- brand colors
- semantic colors
- border colors
- dark-mode colors
- typography sizes
- typography weights
- spacing scale
- radius scale
- React Navigation compatible light and dark themes

The older separate colors file has been removed. Keep global design tokens in `src/theme/index.ts` unless the theme grows large enough to justify splitting it later.

### Current Brand Palette

The active design system is a premium, calm, modern Islamic visual system inspired by the Kashmir landscape.

Core palette:

- Primary deep teal: `#0F4C4C`
- Primary sage green: `#6B8F71`
- Primary moss green: `#8DAF8A`
- Accent saffron gold: `#D4A017`
- Accent warm sand: `#EAD7B5`
- Accent sky blue: `#A7C7E7`
- Accent soft indigo: `#5E6FA3`
- Accent copper rose: `#B8735A`
- Accent lavender mist: `#CAC7E0`

Light theme:

- Main background: `#F6F8FA`
- Surface: `#FFFFFF`
- Surface variant: `#F1F3F5`
- Border default: `#E1E4E8`
- Text primary: `#1C1F24`
- Text secondary: `#586069`

Dark theme:

- Main background: `#0F1114`
- Surface: `#181B22`
- Surface variant: `#1F2630`
- Border default: `#2A313C`
- Text primary: `#F5F7FA`
- Text secondary: `#A8B0BC`

## Layer 5: Forms And Validation

### Current Stack

- React Hook Form for form state
- Zod for schemas
- `@hookform/resolvers` for connecting Zod and React Hook Form

### Rules

- Each meaningful form should have a Zod schema.
- Keep schema files inside the owning module.
- Do not validate important ruling-sensitive inputs only in UI components.
- Use typed form values derived from schemas where practical.

Example:

```text
src/modules/qasr/schemas/qasr.schema.ts
src/modules/qasr/forms/QasrEligibilityForm.tsx
```

## Layer 6: State Management

### Current Stack

- Zustand for local app state
- AsyncStorage for persisted local state
- TanStack Query for server-state patterns, even before a backend exists

### Current Provider Setup

App-level providers live in:

```text
src/providers/AppProviders.tsx
```

Current providers:

- `QueryClientProvider`
- `SafeAreaProvider`

### State Rules

- Use Zustand for user preferences and local UI/application state.
- Use module-local state folders for module-specific state.
- Use global `src/state/` only for state shared across the app.
- Use TanStack Query for remote or async resource flows, even if the first implementation is mocked/local.

## Layer 7: Calculation Engines

### Current Approach

Calculation and eligibility logic lives in module `engine/` folders as pure TypeScript.

Current examples:

```text
src/modules/qasr/engine/
src/modules/qurbani/engine/
```

### Why

- Easier unit testing
- Easier scholar/expert review
- Easier regression testing
- Less risk of UI changes affecting calculation logic
- Easier future reuse in web/admin tools

### Testing Requirement

Every serious calculation engine should include tests for:

- normal cases
- edge cases
- invalid inputs
- methodology differences where applicable
- regression cases after scholar review

No ruling-sensitive module should be released without engine tests.

## Layer 8: Backend

### Current State

There is no backend connected yet.

This is acceptable for the current phase because Qasr and Qurbani can be built as local-first eligibility helpers.

### Recommended Future Backend

Supabase remains the preferred future backend unless project needs change.

Supabase would provide:

- Postgres database
- authentication
- row-level security
- generated APIs
- edge functions
- storage for reviewed content
- audit-friendly relational data

### Backend Should Be Added When Needed For

- user accounts
- saved calculations across devices
- scholar-reviewed content management
- methodology version publishing
- reminders and notification sync
- admin workflows
- audit logs

### Local-First Rule

Calculations should run locally whenever practical. The backend should store saved inputs/results only when the user chooses to save or sync them.

Saved records should eventually include:

- module name
- input summary
- result summary
- methodology version
- content version
- timestamp
- user ID, if logged in

## Layer 9: Auth, Privacy, And Security

### Current State

Auth is not implemented yet.

### Future Auth Options

- Supabase email/password
- magic links
- social login if needed later

### Privacy Principles

The app may handle religious, financial, and family information. The default should be data minimization.

Rules:

- Do not require login for basic calculators.
- Allow anonymous/local use where possible.
- Sync only after explicit user action or account creation.
- Avoid sending detailed financial or inheritance inputs to third-party AI tools.
- Encrypt sensitive local storage if needed.
- Use backend row-level security when a backend is added.
- Store methodology and content version with saved results.

## Layer 10: Scholar And Content Review

### Current State

There is no admin review system yet.

### Future Admin Tool

A lightweight web admin app can be added later. Suggested future stack:

- Next.js
- TypeScript
- Supabase Auth
- Supabase Postgres
- Vercel

### Admin Responsibilities

- manage FAQs
- manage methodology notes
- approve module copy
- review calculation examples
- publish content versions
- maintain scholar review history

### Important Separation

Each module should clearly separate:

- calculation
- methodology
- explanation
- disclaimer
- expert escalation path

## Layer 11: Public Web App

### Current State

The mobile app can run on web through Expo, but web is not the primary product target right now.

### Future Public Web Use Cases

A separate public web app may be useful later for:

- landing page
- SEO-focused public calculators
- guides and articles
- scholar bios
- privacy policy and terms
- support pages

Suggested future stack:

- Next.js
- Vercel

## Layer 12: Testing And Quality

### Current Test Setup

The repo uses two test runners:

- Vitest for pure TypeScript business logic
- Jest with jest-expo and React Native Testing Library for React Native component tests

Current commands:

```bash
yarn typecheck
yarn lint
yarn test:logic
yarn test:components
yarn test:run
```

Before committing, run:

```bash
yarn typecheck
yarn lint
yarn test:run
```

### File Naming

Use:

```text
*.test.ts
```

for pure logic tests run by Vitest.

Use:

```text
*.component.test.tsx
```

for React Native component tests run by Jest.

### Future Test Layers

Add later when flows become more complex:

- form validation test cases
- snapshot/reference cases for complex calculators
- E2E tests with Maestro or Detox
- manual QA checklists for real Android and iOS devices

### Release Gate For Serious Modules

No serious calculation module should be released without:

- documented methodology
- scholar or expert review
- unit tests
- example cases
- user-facing disclaimer
- versioned methodology notes

## Layer 13: Local Development And Device Testing

### Setup

```bash
corepack enable
yarn install
```

### Run Locally

```bash
yarn start
```

Platform shortcuts:

```bash
yarn android
yarn ios
yarn web
```

### Real Device Testing

Install Expo Go on the phone, then run:

```bash
yarn start
```

Scan the QR code with Expo Go.

If local network discovery fails:

```bash
yarn expo start --tunnel
```

Expo Go is enough for the current app. If custom native modules are added later, switch to Expo development builds.

## Layer 14: CI/CD And Deployment

### Current State

CI/CD is fully configured using **GitHub Actions** and **Expo Application Services (EAS)**.

- `eas.json` defines `development`, `preview`, and `production` profiles.
- Automated PR checks run `yarn typecheck`, `yarn lint`, and `yarn test:run`.
- Merging to `main` auto-deploys OTA updates to the `preview` channel via EAS.
- Production OTA updates are manually dispatched.

### Recommended Source Control Flow

Use GitHub for:

- repository hosting
- pull requests
- branch protection
- GitHub Actions
- release tags

Suggested branch strategy:

```text
main        -> production-ready
staging     -> internal QA, optional
feature/*   -> active development
```

### Recommended Mobile Build System

Use Expo Application Services later for:

- Android builds
- iOS builds
- internal testing
- TestFlight submission
- Google Play internal testing
- production releases
- over-the-air updates

### Deployment Flow

```text
Local branch
-> Pull request
-> GitHub Actions checks
-> Merge to main
-> EAS Update for JS-only changes
-> EAS Build for native changes
-> TestFlight / Play Internal Testing
-> Production release
```

### OTA Update Rule

Use EAS Update for:

- UI fixes
- copy changes
- non-native JavaScript changes
- calculation bug fixes

Use EAS Build for:

- native dependency changes
- app permission changes
- Expo SDK upgrades
- iOS or Android config changes

## Layer 15: Analytics And Monitoring

### Current State

Analytics and crash monitoring are not configured yet.

### Recommended MVP Approach

Start minimal and privacy-conscious.

Possible future tools:

- Expo and app-store analytics initially
- Supabase logs if Supabase is added
- Sentry for error tracking
- PostHog or Firebase Analytics only if product analytics are truly needed

### Privacy Rule

Avoid tracking sensitive religious, financial, or inheritance inputs.

Acceptable high-level events may include:

- module opened
- flow completed
- reminder created
- calculation saved

Do not casually track detailed user inputs.

## Cost Model

### Current Prototype

The current prototype can be developed mostly for free:

- local Expo development
- Expo Go device testing
- Yarn and open-source dependencies
- GitHub repository
- Notion documentation
- Linear or GitHub Issues for tracking

### Expected Public Launch Costs

- Apple Developer Program: paid yearly
- Google Play Console: one-time fee
- domain name: usually paid yearly

### Likely Future Costs

- Supabase paid tier when usage grows
- Expo paid tier when build/update limits are exceeded
- Vercel paid tier for public/admin web apps if needed
- Sentry or analytics paid tiers
- scholar, legal, or financial expert consultation

## Current MVP Stack Summary

```text
Mobile:
Expo React Native + TypeScript

Navigation:
Expo Router

Bundler:
Metro

Package Manager:
Yarn v4

Styling:
NativeWind + Tailwind CSS

Forms:
React Hook Form + Zod

Global/Local State:
Zustand

Server State:
TanStack Query

Persistence:
AsyncStorage

Logic Testing:
Vitest

Component Testing:
Jest + jest-expo + React Native Testing Library

Backend:
Not implemented yet; Supabase recommended later

Admin Web:
Not implemented yet; Next.js recommended later

Public Web:
Not implemented yet; Next.js recommended later

CI/CD:
GitHub Actions + Expo EAS (OTA Updates enabled for Preview and Production)
```

## Updated Build Plan

### Phase 1: Foundation

Status: mostly in place.

- Expo app shell
- TypeScript
- Yarn v4
- module-based source structure
- NativeWind
- theme tokens
- Zustand
- TanStack Query
- React Hook Form
- Zod
- Vitest
- Jest and React Native Testing Library
- README

### Phase 2: First Working Modules

Status: in progress.

- Qasr eligibility helper
- Qurbani eligibility helper
- Home dashboard
- module placeholder screens
- module-level copy, schemas, engines, and tests

### Phase 3: Design System And UX Polish

Status: next.

- import final color palette and design tokens
- refine mobile-first screen layouts
- improve reusable components
- add loading, empty, and error states
- improve accessibility labels and touch targets

### Phase 4: Reviewed Content And Methodology

Status: planned.

- methodology documents per module
- scholar-reviewed examples
- disclaimers
- versioned explanation copy
- clear escalation path for complex cases

### Phase 5: Accounts, Sync, And Backend

Status: planned.

- Supabase backend
- auth
- saved calculations
- profile and preferences sync
- content versioning
- admin review workflow

### Phase 6: Production Delivery

Status: in progress (CI/CD foundation set up).

- GitHub Actions
- EAS Build
- EAS Update
- internal testing tracks
- release checklist
- privacy policy and terms
- app-store submission

## Core Engineering Principle

Keep UI, form validation, calculation logic, methodology, explanatory content, and saved data separate.

That separation lets Deeni Rahbar grow from simple local utilities into serious, scholar-reviewed Islamic tools without turning the codebase into one large unreviewable surface.
