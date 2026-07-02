# Antigravity And Stitch Migration Guide

This guide explains how to use Google Antigravity for development and Google Stitch for design while keeping Deeni Rahbar aligned with its architecture, design system, and religious-sensitivity requirements.

## Goal

Use AI tools as accelerators, not as the source of architectural truth.

The source of truth remains:

- `README.md`
- `TECHNICAL_STACK_BLUEPRINT.md`
- `DESIGN.md`
- `AGENTS.md`
- `src/theme/index.ts`
- `tailwind.config.js`

## Step 1: Open The Repo In Antigravity

Open the repository root:

```text
deeni-rahbar/
```

Before asking the agent to code, ask it to read:

```text
AGENTS.md
README.md
TECHNICAL_STACK_BLUEPRINT.md
DESIGN.md
package.json
src/theme/index.ts
tailwind.config.js
```

Suggested first prompt:

```text
Read AGENTS.md, README.md, TECHNICAL_STACK_BLUEPRINT.md, DESIGN.md, package.json, src/theme/index.ts, and tailwind.config.js.

Summarize the app architecture, module structure, design system, test setup, and the rules you must follow before making changes.
Do not edit files yet.
```

Use this as a sanity check. If the summary misses the module structure, testing split, or religious-calculation separation, correct it before proceeding.

## Step 2: Use Antigravity In Small Tasks

Prefer focused tasks:

```text
Implement the Qasr result explanation card using the existing module structure and design tokens.
Only touch files inside src/modules/qasr unless a shared component is clearly needed.
Add or update tests if behavior changes.
Run yarn typecheck, yarn lint, and yarn test:run.
```

Avoid broad prompts:

```text
Build the whole Zakat module.
Redesign the entire app.
Refactor the architecture.
```

Break large features into:

1. requirements
2. schema
3. engine
4. tests
5. form UI
6. result UI
7. screen composition
8. manual QA

## Step 3: Ask For A Plan Before Code

For each non-trivial feature, use:

```text
Create an implementation plan first.
List files to inspect, files likely to change, tests to add, and religious methodology assumptions.
Wait for confirmation before editing.
```

This helps prevent the agent from mixing UI, methodology, and calculation logic.

## Step 4: Use Stitch For UI Exploration

Start Stitch from `DESIGN.md`, not from a blank prompt.

Paste or attach:

```text
DESIGN.md
TECHNICAL_STACK_BLUEPRINT.md
```

Then use the prompt template inside `DESIGN.md`.

For each screen, ask Stitch for:

- default state
- validation state
- result state
- empty state
- review/disclaimer state

For calculation modules, always include:

```text
The screen must communicate that this is an estimate or guidance unless scholar-reviewed methodology is explicitly provided.
```

## Step 5: Convert Stitch Output Into A Handoff

Do not paste Stitch-generated code directly into the app as-is.

First create a handoff:

```text
Screen name:
Module:
User goal:
States:
Inputs:
Actions:
Result display:
Validation rules:
Design tokens used:
Components needed:
Notes for implementation:
```

Then give that handoff to Antigravity with this instruction:

```text
Implement this design using the existing Expo React Native app, NativeWind tokens, and module structure.
Do not hard-code colors if a token exists.
Do not place calculation logic in UI components.
Add tests for behavior changes.
Run the verification commands.
```

## Step 6: Keep Design And Code In Sync

When a design token changes:

1. Update `DESIGN.md`.
2. Update `src/theme/index.ts`.
3. Update `tailwind.config.js`.
4. Replace stale class names in app code.
5. Run:

```bash
yarn typecheck
yarn lint
yarn test:run
```

6. Update `TECHNICAL_STACK_BLUEPRINT.md` if the design system changed materially.

## Step 7: Recommended Agent Workflow Per Feature

Use this loop:

```text
1. Requirements in Notion or markdown
2. Stitch UI exploration
3. Stitch handoff summary
4. Antigravity implementation plan
5. Code implementation
6. Tests
7. Real-device Expo Go check
8. Commit
```

## Step 8: Real Device Verification

After UI work:

```bash
yarn start
```

Scan the QR code with Expo Go.

If LAN fails:

```bash
yarn expo start --tunnel
```

Check:

- bottom navigation remains fixed and reachable
- content is not hidden behind navigation
- forms are readable
- touch targets are comfortable
- result cards fit on small screens
- no text overlaps
- dark mode does not break contrast, if touched

## Step 9: Commit Discipline

Use small commits:

```text
feat(qasr): add eligibility result details
test(qasr): cover boundary cases
style(theme): apply Kashmir design tokens
docs(ai): add Antigravity and Stitch workflow
```

Before commit:

```bash
yarn typecheck
yarn lint
yarn test:run
git status --short
```

## Step 10: What Not To Delegate Fully

Do not fully delegate these without human review:

- religious methodology choices
- Zakat calculation rules
- Warasat inheritance distribution
- saved financial/family data design
- privacy policy wording
- production release setup
- app-store descriptions involving religious claims

AI can draft these, but qualified human review is required.

## Best Working Prompts

### Architecture-Aware Implementation Prompt

```text
You are working in the Deeni Rahbar Expo React Native repo.
Read AGENTS.md, DESIGN.md, and TECHNICAL_STACK_BLUEPRINT.md first.

Task:
[describe feature]

Constraints:
- preserve the module structure
- keep calculation logic in engine/
- keep validation in schemas/
- use NativeWind design tokens
- do not add backend unless explicitly needed
- add tests for behavior changes
- run yarn typecheck, yarn lint, and yarn test:run

Before editing, provide a plan and list files you expect to touch.
```

### Stitch-To-Code Prompt

```text
Implement the approved Stitch handoff below in the current module.
Use existing design tokens from src/theme/index.ts and tailwind.config.js.
Do not paste generated web code directly.
Translate the design into React Native + NativeWind.

Handoff:
[paste handoff]
```

### Review Prompt

```text
Review this change for architecture drift, design-token drift, test gaps, and religious-sensitivity risks.
Prioritize concrete bugs or risks with file references.
```
