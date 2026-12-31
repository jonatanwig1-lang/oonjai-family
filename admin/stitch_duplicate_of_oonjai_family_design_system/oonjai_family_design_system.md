---
name: "OonJai Family — Warm Quiet Luxury Healthcare"
description: "Accessible, multi-generational mobile health & family care design system in Thailand (ages 10–80), balancing calm residential warmth with clinical trustworthiness."
---

## Overview

**OonJai Family (อุ่นใจ แฟมิลี่)** is an all-in-one family health and care companion app designed for Thai households spanning ages 10 to 80—from a grandchild's vaccination schedule and a parent's daily caregiving coordination to a grandparent's medication reminders and one-tap emergency SOS.

The visual direction pairs **Warm Quiet Luxury** with **Friendly Healthcare**: a calm, sun-warmed cream canvas (`#FAF8F5`) layered with crisp pure white cards (`#FFFFFF`), subtle warm hairline borders (`#EDE8E0`), and generous whitespace. Deep forest sage green (`#1F5E4B`) anchors trust and clinical calm, warm terracotta coral (`#E06A4B`) brings human warmth to key calls to action, and soft crimson (`#D9383A`) is reserved strictly for SOS emergencies. Surfaces use 20px–24px rounded corners, soft diffused shadows, high-contrast typography, and oversized tap targets so every generation can navigate effortlessly without clutter or visual fatigue.

## Colors

The palette preserves the brand's exact warm neutral, botanical sage, terracotta, and SOS crimson colors while pairing them with WCAG AA-compliant foreground tones from the derived tonal spreads.

- **Warm Cream (`#FAF8F5`) & Pure White (`#FFFFFF`):** The soft cream canvas reduces glare for aging eyes, while pure white cards framed by `#EDE8E0` borders create clear, calm content boundaries.
- **Deep Forest Sage (`#1F5E4B`):** Primary brand and trust color used for primary navigation, confirmed health states, and primary action buttons with `#FFFFFF` text.
- **Warm Terracotta Coral (`#E06A4B`):** Friendly accent and secondary CTA color used for highlights, caregiving nudges, and warm badges. Pair with deep charcoal (`#1B1C1A`) or `#3C0800` for body-sized text on terracotta fills.
- **SOS Crimson (`#D9383A`):** Reserved **strictly** for emergency SOS triggers and life-safety alerts—never used for generic errors, promos, or decorative badges.

```yaml
colors:
  warm-cream: "#FAF8F5"
  pure-white: "#FFFFFF"
  warm-border: "#EDE8E0"
  forest-sage: "#1F5E4B"
  terracotta-coral: "#E06A4B"
  sos-crimson: "#D9383A"
  primary: "#1F5E4B"
  primary-pressed: "#174A3B"
  on-primary: "#FFFFFF"
  primary-container: "#B0F0D7"
  on-primary-container: "#002117"
  secondary: "#E06A4B"
  on-secondary: "#1B1C1A"
  secondary-container: "#FFEDE9"
  on-secondary-container: "#3C0800"
  surface: "#FAF8F5"
  on-surface: "#242A27"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F2F0ED"
  surface-container: "#EDE8E0"
  on-surface-variant: "#474745"
  outline: "#777775"
  outline-variant: "#EDE8E0"
  success: "#2F7A5B"
  on-success: "#FFFFFF"
  warning: "#B87928"
  on-warning: "#1B1C1A"
  warning-container: "#FEF3E2"
  on-warning-container: "#4A2E05"
  info: "#467A91"
  on-info: "#FFFFFF"
  info-container: "#E6F1F5"
  on-info-container: "#163340"
  disabled: "#B9BDB9"
  on-disabled: "#242A27"
  error: "#D9383A"
  on-error: "#FFFFFF"
  error-container: "#FFEDEB"
  on-error-container: "#410004"
  primary-10: "#002117"
  primary-30: "#0C503E"
  primary-90: "#B0F0D7"
  primary-95: "#BEFEE5"
  secondary-10: "#3C0800"
  secondary-90: "#FFDBD2"
  secondary-95: "#FFEDE9"
  neutral-10: "#242A27"
  neutral-30: "#474745"
  neutral-50: "#777775"
  neutral-90: "#E4E2DF"
  neutral-95: "#F2F0ED"
```

## Typography

A dual-sans-serif + monospace strategy ensures effortless legibility across both Thai and Latin scripts for ages 10 to 80. **Prompt** (clean, modern, slightly rounded Thai + Latin sans-serif) leads all display headings, greetings, and card titles. **Plus Jakarta Sans** handles body copy, instructions, and interactive labels with open counters and generous line height. **Geist Mono** renders blood pressure readings, medication dosages, and timestamps with crisp tabular alignment.

Minimum body text for primary reading is `16px` (`body-md`), with `18px` (`body-lg`) preferred for senior-facing instructions and medication schedules.

```yaml
typography:
  display-lg:
    fontFamily: "Prompt"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Prompt"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Prompt"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Prompt"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Prompt"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Geist Mono"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 22px
    letterSpacing: 0px
```

## Layout & Spacing

The mobile layout uses a **4-column Fluid Grid** with `20px` outer page margins and `16px` column gutters, expanding to a centered max-width container (`480px` for mobile-first views, `768px` on tablet) with generous breathing room. Spacing follows a strict `8px` base rhythm (with a `4px` half-step for tight icon-to-label pairing).

To support seniors and users with reduced dexterity, interactive controls enforce oversized tap targets: `56px` minimum height for primary CTAs and SOS controls, and `48px` minimum height for all secondary buttons, list rows, and chips.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 20px
  gutter-xl: 24px
  section: 32px
  page-margin: 20px
  card-padding: 20px
  tap-target: 56px
```

## Elevation & Depth

Hierarchy relies on **warm tonal separation and soft diffused ambient shadows** rather than heavy drop shadows or busy gradients:

- **Canvas Layer (`#FAF8F5`):** Quiet, matte warm cream base that eliminates stark white screen glare.
- **Elevated Card Layer (`#FFFFFF`):** Pure white cards sit directly on the cream canvas with a `1px solid #EDE8E0` warm hairline border and a soft, low-opacity warm-tinted ambient shadow (`0 8px 24px -4px rgba(27, 28, 26, 0.06), 0 2px 6px -1px rgba(27, 28, 26, 0.03)`).
- **Inset / Grouping Layer (`#F2F0ED`):** Soft warm-stone inset wells inside cards for secondary metadata, medication schedules, or family member pills.
- **No Neon or Glassmorphism:** Avoid translucent neon blurs, harsh `#000000` shadows, or multi-stop gradients.

## Shapes

Generous, pillowy corner radii soften the clinical feel of healthcare and communicate safety and approachability. Cards and primary containers use `20px`–`24px` corners, buttons use `16px`–`20px` (or full pills for compact actions), and status badges use full pill radii.

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is **calm, unhurried, and reassuring**. Interactive presses respond immediately (`150ms`) with subtle scale (`0.98`) or background shifts, while bottom sheets and care cards enter with a smooth, decelerating curve (`280ms`). Nothing loops or bounces playfully, and all transitions honor `prefers-reduced-motion` by falling back to instant opacity fades.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Warm, respectful, and reassuring—like a caring family doctor or attentive younger relative (*อุ่นใจ* — peace of mind). Never clinical-cold, never patronizing, and never alarmist outside of SOS.
- **Bilingual Clarity:** Supports natural Thai (`อุ่นใจ แฟมิลี่`) and English copy side by side or per locale, using sentence case in English and polite, concise Thai phrasing (`ครับ/ค่ะ` omitted in UI buttons for brevity; used warmly in empty states and greetings).
- **Action-Oriented Labels:** Buttons name the exact outcome (`Log Medication`, `Book Checkup`, `Call SOS Now` / `บันทึกค่ายา`, `นัดตรวจสุขภาพ`, `โทรฉุกเฉิน SOS`), never vague `"OK"` or `"Submit"`.
- **Numbers & Vitals:** Display vital signs, times, and dosages in `Geist Mono` with clear units (`120/80 mmHg`, `08:00 น.`, `500 mg`).
- **Empty & Error States:** Always reassure first and offer one clear next step (e.g., *"No medications scheduled for this afternoon. Add a reminder if needed."*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** maintain generous whitespace (`20px` card padding, `16px`–`32px` vertical rhythm) and `20px`–`24px` rounded corners on all cards.
- **Do** enforce at least `48px`–`56px` tap target heights and `16px+` body text for senior accessibility.
- **Do** reserve `#D9383A` (`sos-crimson`) strictly for SOS emergency triggers and life-safety alerts.
- **Don't** use neon gradients, saturated cyan/purple glows, or dark high-density dashboards.
- **Don't** use tiny `< 12px` text or low-contrast light gray text on `#FAF8F5` cream backgrounds.
