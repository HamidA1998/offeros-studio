---
name: OfferOS Studio
description: A premium dark-first design system for a custom offer builder that helps agencies sell productized service packages to local businesses.
colors:
  background: "#070A0D"
  surface: "#0D1217"
  surfaceRaised: "#131B22"
  surfaceSoft: "#18232B"
  text: "#F4F2EC"
  textMuted: "#9CA8A6"
  textSubtle: "#67736F"
  primary: "#2BE0A3"
  primaryDeep: "#0E9F75"
  premium: "#D8B25D"
  coral: "#F07B61"
  line: "#243039"
  success: "#38D38E"
  warning: "#E9BE64"
  danger: "#F06C6C"
typography:
  fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
  displayFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
  baseSize: "16px"
  lineHeight: 1.5
rounded:
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "24px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  xxl: "56px"
components:
  buttonPrimary:
    backgroundColor: "{colors.primary}"
    textColor: "#04110D"
    rounded: "{rounded.md}"
    height: "42px"
    padding: "0 {spacing.md}"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  input:
    backgroundColor: "{colors.surfaceRaised}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: "46px"
    padding: "0 {spacing.md}"
---

## Overview

OfferOS Studio is designed as a high-trust sales workspace, not a decorative landing page. The first screen should make the product feel immediately sellable: an agency can sit with a business owner, adjust offer economics, and show a polished revenue-backed package in seconds.

The design is dark-first, dense enough for real work, and refined enough to justify a premium subscription. It uses a quiet command-center structure with one vivid emerald action color and restrained gold highlights for proof, value, and premium moments.

## Colors

The base palette is near-black and deep graphite so the app feels calm, focused, and expensive. Emerald is reserved for primary actions, selected states, revenue lift, and generated readiness. Gold is used sparingly for premium proof and high-value plan signals. Coral is reserved for urgency, friction, or underperforming metrics.

Avoid broad rainbow accents, cheap neon glows, and large gradients. Surfaces should separate through tone, subtle borders, spacing, and text hierarchy before shadows are added.

## Typography

Use a single modern sans-serif family with disciplined scale. Headings are compact and confident. Product labels, metrics, and controls should be easy to scan at speed. Avoid oversized hero typography inside the product workspace; this is a tool surface.

Important numbers should feel editorial and precise. Body copy should be short, practical, and conversion-oriented.

## Layout

The primary layout is a three-zone studio: configuration, live offer preview, and deal economics. Desktop should feel like a premium operator console. Mobile stacks the same zones in a clear sequence without hiding core controls.

Spacing should be calm and rhythmic. Panels may be used for core work areas, but avoid cards inside cards. Repeated rows, metric strips, and preview sections should use dividers and tone changes instead of excessive boxes.

## Elevation & Depth

Depth is created with subtle surface contrast, hairline borders, and soft inner highlights. Shadows should be quiet and mostly used for sticky navigation, active previews, and toast feedback.

Avoid floating decorative shapes, generic background blobs, and noisy glass effects. The interface should feel premium because it is controlled, not because it is ornamented.

## Shapes

Use small-to-medium radii for a crisp professional feel. Buttons and inputs use 8-12px radii. Larger panels may use 18-24px radii. Keep shapes consistent so the workspace feels like a product, not a collage.

## Components

Primary actions are emerald with dark text and strong hover states. Secondary actions are transparent or surface-toned. Selected pills should be filled with muted emerald, not outlined only.

Sliders and toggles should update business value immediately. Metric cards should use large numbers, short labels, and one-line explanatory text. Empty states should give the user a next action. Errors should be human and specific.

## Do's and Don'ts

Do make the generated offer look client-ready. Do keep the product name visible in the first viewport. Do make revenue math feel transparent and credible. Do preserve strong contrast and large touch targets.

Do not make the product look like a generic SaaS dashboard. Do not overuse cards. Do not bury the sellable outcome below explanatory copy. Do not add decorative gradients or random colors.
