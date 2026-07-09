---
name: Warm Kitchen Minimalist
colors:
  surface: '#fff8f6'
  surface-dim: '#fbd1c4'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff1ed'
  surface-container: '#ffe9e3'
  surface-container-high: '#ffe2da'
  surface-container-highest: '#ffdbd0'
  on-surface: '#2c160e'
  on-surface-variant: '#574235'
  inverse-surface: '#442a22'
  inverse-on-surface: '#ffede8'
  outline: '#8b7263'
  outline-variant: '#dec1af'
  surface-tint: '#964900'
  primary: '#964900'
  on-primary: '#ffffff'
  primary-container: '#f57c00'
  on-primary-container: '#572800'
  inverse-primary: '#ffb786'
  secondary: '#835500'
  on-secondary: '#ffffff'
  secondary-container: '#feb64c'
  on-secondary-container: '#704800'
  tertiary: '#106d20'
  on-tertiary: '#ffffff'
  tertiary-container: '#5ab059'
  on-tertiary-container: '#003f0b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdcc6'
  primary-fixed-dim: '#ffb786'
  on-primary-fixed: '#311300'
  on-primary-fixed-variant: '#723600'
  secondary-fixed: '#ffddb4'
  secondary-fixed-dim: '#ffb954'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#633f00'
  tertiary-fixed: '#9df898'
  tertiary-fixed-dim: '#82db7e'
  on-tertiary-fixed: '#002204'
  on-tertiary-fixed-variant: '#005312'
  background: '#fff8f6'
  on-background: '#2c160e'
  surface-variant: '#ffdbd0'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-md:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 64px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style

The design system is centered around the concept of a "Warm Kitchen Minimalist" aesthetic. It targets families and home cooks who prioritize utility and clarity over visual clutter. The personality is nourishing, reliable, and approachable, designed to feel like a well-organized pantry.

The visual style blends **Modern Minimalism** with **Tactile/Skeuomorphic** accents. While the overall layout is clean and structured, individual elements use soft shadows and subtle depth to make the interface feel tangible and easy to interact with during the physical activity of cooking. The goal is to evoke an emotional response of domestic calm and culinary inspiration.

## Colors

This design system utilizes a high-appetite palette. The primary orange evokes heat and energy, while the secondary peach-orange provides a softer secondary accent for highlights and active states. 

- **Primary**: Used for key actions (Add Recipe, Save, Primary Buttons).
- **Secondary**: Used for subtle backgrounds behind icons or secondary chips.
- **Tertiary**: A deep herbaceous green used for "Health" or "Vegetarian" tags.
- **Neutral**: A dark cocoa brown used for typography to avoid the harshness of pure black, maintaining the warm kitchen theme.
- **Background**: A creamy off-white that reduces eye strain in bright kitchen environments.

## Typography

The typography strategy prioritizes legibility at a distance, such as when a phone is sitting on a kitchen counter. 

**Plus Jakarta Sans** is used for headlines to provide a friendly, rounded, and contemporary feel. **Work Sans** is used for body text and labels because its optimized spacing and clean glyphs remain highly readable even when displaying complex ingredient lists or long instructions. Body text is intentionally set larger than standard (18px for primary reading) to accommodate users who are multi-tasking while cooking.

## Layout & Spacing

The design system employs a **Fluid Grid** with generous white space to prevent the interface from feeling cramped. 

- **Desktop**: A 12-column grid with a 24px gutter. Content is centered in a 1200px max-width container.
- **Tablet**: An 8-column grid with 24px margins.
- **Mobile**: A 4-column grid with 16px margins. 

Spacing follows an 8px base unit. Vertical rhythm is relaxed, ensuring that touch targets for ingredients (checkboxes) and recipe steps are large enough to be activated with a single tap, even with "kitchen hands."

## Elevation & Depth

Hierarchy is established using **Tonal Layers** combined with **Ambient Shadows**. 

The background sits at the lowest level. **Surface/Cards** use a 1px soft stroke in a slightly darker neutral tint and a diffuse, low-opacity shadow (Color: #F57C00 at 8% opacity) to provide a warm glow rather than a cold grey shadow. 

- **Level 0 (Background)**: #FFF8F2, no shadow.
- **Level 1 (Cards/Sheet)**: White surface, 4px blur shadow.
- **Level 2 (Active/Hover States)**: White surface, 12px blur shadow, slightly lifted.
- **Level 3 (Modals/Overlays)**: White surface, 24px blur shadow.

## Shapes

The shape language is "Full-Rounded." There are no sharp corners in the design system, reflecting the friendly and safe nature of a family kitchen. 

Standard components (Cards, Inputs) use the **Rounded** (0.5rem) setting. Floating Action Buttons (FABs) and specialized category chips use the **Pill-shaped** (1rem+) setting to distinguish them as highly interactive or filterable elements.

## Components

### Buttons
Primary buttons are high-contrast Orange (#F57C00) with white text, utilizing a bold weight. Secondary buttons use a ghost style with a 2px stroke. All buttons have a minimum height of 48px for easy tapping.

### Cards
Recipe cards feature a top-aligned image with a 0.5rem corner radius on the container. Typography within cards is left-aligned with generous padding (24px) to ensure the title and cooking time are immediately legible.

### Input Fields
Inputs use a solid white background with a 1px neutral border. Upon focus, the border thickens to 2px in Primary Orange. Labels are always visible above the field, never hidden as placeholders, to maintain accessibility.

### Chips & Tags
Used for categories (e.g., "Dinner," "Baking"). These are pill-shaped with a light secondary background (#FFB74D at 20% opacity) and dark neutral text.

### Recipe Step List
A specialized component featuring large, circular numerals in Primary Orange. Each step is separated by 16px of vertical space to ensure the user doesn't lose their place while reading.

### Checkboxes
Used for ingredient lists. These feature a larger-than-standard hit box (44x44px) and a smooth strike-through animation for the text when checked.