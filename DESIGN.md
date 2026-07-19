# Deeni Rahbar Design Instructions

Use this file as the design context for Google Stitch and as implementation guidance for coding agents.

## Product Vision

Deeni Rahbar is a premium, calm, modern Islamic super app for Muslims. It should help users complete religious and life-admin tasks with confidence, clarity, and humility.

The app should feel:

- trustworthy
- soft
- spacious
- modern
- technology-first
- respectful of Islamic guidance

The visual inspiration is nature-inspired elegance from the Kashmir landscape: valleys, cedar, snow, saffron, cool skies, and calm dusk tones.

## Design Goal

Design mobile-first screens for Android and iOS. Web can be considered later, but mobile ergonomics are the priority.

The app should not feel like a marketing website. It should feel like a useful, polished mobile utility with clear forms, readable explanations, and gentle visual hierarchy.

## Core Palette

```text
primary-deep-teal     #0F4C4C
primary-sage-green    #6B8F71
primary-moss-green    #8DAF8A
accent-saffron-gold   #D4A017
accent-warm-sand      #EAD7B5
accent-sky-blue       #A7C7E7
accent-soft-indigo    #5E6FA3
accent-copper-rose    #B8735A
accent-lavender-mist  #CAC7E0
```

## Semantic Colors

```text
success  #27AE60
warning  #F0B429
error    #E05D5D
info     #4A90E2
```

## Theme Tokens

Light theme:

```text
bg-main             #F6F8FA
bg-surface          #FFFFFF
bg-surface-variant  #F1F3F5
border-default      #E1E4E8
text-primary        #1C1F24
text-secondary      #586069
```

Dark theme:

```text
bg-main             #0F1114
bg-surface          #181B22
bg-surface-variant  #1F2630
border-default      #2A313C
text-primary        #F5F7FA
text-secondary      #A8B0BC
```

## Typography

Use this type scale:

```text
Display  32 / 40  Bold or Semibold
H1       28 / 36  Bold or Semibold
H2       24 / 32  Semibold or Medium
H3       20 / 28  Semibold or Medium
Body     16 / 24  Regular or Medium
Small    14 / 20  Regular or Medium
Caption  12 / 16  Regular
```

Preferred font direction:

- UI: Plus Jakarta Sans
- Arabic/localized UI: Tajawal
- Quranic display text: Amiri Quran

If fonts are not installed yet, design with these names but implementation may temporarily use system fonts.

## Spacing

Use an 8pt (vw scaled) spacing rhythm:

```text
xs   1.07vw (~4px)
sm   2.13vw (~8px)
md   4.27vw (~16px)
lg   5.33vw (~20px)
xl   6.40vw (~24px)
xxl  8.53vw (~32px)
```

Screens should breathe. Do not overpack information. Use sections, cards, and forms with enough vertical rhythm.

## Radius

```text
sm   2.13vw (~8px)    Inputs and chips
md   3.20vw (~12px)   Small components
lg   4.27vw (~16px)   Standard components
xl   5.33vw (~20px)   Default cards
xxl  6.40vw (~24px)   Large panels and sheets
```

## Elevation

Use soft shadows only:

```text
0  none
1  0px 1px 2px rgba(16, 24, 40, 0.05)
2  0px 4px 8px rgba(16, 24, 40, 0.08)
3  0px 8px 16px rgba(16, 24, 40, 0.10)
4  0px 20px 40px rgba(16, 24, 40, 0.12)
```

## Navigation

Use a floating bottom navigation style:

- rounded container
- surface background
- subtle border
- soft elevation
- active item uses primary deep teal
- inactive item uses secondary text
- minimum touch target around 48px

## Component Rules

Theme Responsiveness:

- Every feature and UI component must respect the device theme (dark mode and light mode).
- Both versions must be supported and implemented using semantic NativeWind tokens (e.g., `bg-surface`, `text-primary`). Do not hardcode colors.

Cards:

- use `radius-xl`
- use `bg-surface`
- use subtle border
- use low elevation only when interactive or structurally important

Buttons:

- primary button: filled `primary-deep-teal` with white text
- secondary button: surface background with border
- minimum touch target: 48px high
- use concise labels

Inputs:

- surface background
- subtle border
- `radius-sm`
- clear label above the input
- validation message below the input in semantic error

Result panels:

- use cards, not alerts, unless the case is critical
- show short result title first
- show supporting reasons below
- use warm/copper tone for review notes

Icons:

- use Lucide or Material Symbols Rounded
- keep stroke consistent around 2px
- avoid crowded icon clusters

## Content Rules

Text should be clear, respectful, and humble.

Use:

- "Likely eligible"
- "Needs review"
- "This estimate is guidance only"
- "Please confirm complex cases with a qualified scholar"

Avoid:

- absolute religious claims without review
- alarmist language
- long paragraphs inside forms
- excessive Arabic decoration where it reduces readability

## Current App Screens

Current implemented surfaces:

- Home dashboard placeholder
- Qasr module screen
- Qurbani module screen
- bottom navigation shell
- not-found screen

Planned modules:

- Zakat
- Warasat
- Ramadan
- Qadha
- Islamic Calendar
- Adhkar

## Stitch Prompt Template

Use this template when generating screens in Stitch:

```text
Design a mobile-first screen for Deeni Rahbar, a premium, calm, modern Islamic utility app.

Screen/module:
[name of module]

User goal:
[what the user is trying to complete]

Required UI:
[form fields, cards, result panel, navigation, actions]

Design system:
Use the Deeni Rahbar design system from DESIGN.md:
- primary deep teal #0F4C4C
- sage/moss greens for secondary accents
- saffron gold for premium/high-priority highlights
- warm sand and sky blue as subtle atmospheric accents
- light background #F6F8FA
- surface #FFFFFF
- text primary #1C1F24
- text secondary #586069
- rounded cards, soft shadows, 8pt spacing, 48px touch targets

Style:
Calm, spacious, mobile utility app, Apple and Material 3 inspired, not a marketing page.

Constraints:
- prioritize Android and iOS phone screens
- do not create a landing page
- do not overuse decoration
- keep religious guidance humble and review-aware
- show clear form states, result state, empty state, and validation state if relevant

Output:
Generate high-fidelity mobile UI variants and a developer handoff summary.
```

## Stitch Review Checklist

Before accepting a Stitch output, check:

- Does it use the current palette?
- Is it mobile-first?
- Are touch targets large enough?
- Is the screen too dense?
- Are religious claims phrased carefully?
- Are form labels and results clear?
- Is there a result/review/disclaimer pattern for ruling-sensitive flows?
- Can this map cleanly to existing module structure?
- Can NativeWind implement it without one-off hard-coded colors?

## Developer Handoff Format

When a Stitch design is approved, capture:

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
