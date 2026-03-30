# Design System Strategy: The Clinical Sanctuary

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Clinical Sanctuary."** 

In healthcare, the digital experience must act as a calming, authoritative presence. We are moving away from the "Dashboard Fatigue" of dense, boxed-in grids. Instead, we embrace an editorial layout that prioritizes cognitive ease. By blending the precision of Apple’s hardware-software integration with Google’s logical layering, this system breaks the "template" look through **intentional asymmetry** and **tonal depth**. We treat the screen not as a flat canvas, but as a series of soft, floating planes that guide the patient or clinician through a frictionless narrative.

## 2. Colors & Surface Philosophy
The palette is rooted in trust (Primary Blue) and vitality (Secondary Green), but its premium feel comes from how these colors interact with the neutral "Surface" tiers.

### The "No-Line" Rule
**Explicit Instruction:** Use of 1px solid borders for sectioning or containment is strictly prohibited. Boundaries must be defined solely through background color shifts or subtle tonal transitions. For example, a `surface-container-low` component should sit directly on a `surface` background to create a "soft" edge.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of semi-translucent materials. 
- **Base Layer:** `surface` (#f9f9fe)
- **Secondary Sectioning:** `surface-container-low` (#f3f3f8)
- **Interactive Cards:** `surface-container-lowest` (#ffffff)
- **High-Priority Modals:** `surface-container-highest` (#e2e2e7)

By nesting a `surface-container-lowest` card inside a `surface-container-low` section, you create natural hierarchy without a single line of "ink."

### The "Glass & Gradient" Rule
To elevate the "high-tech" vibe, use **Glassmorphism** for floating elements (like navigation bars or persistent action buttons). Apply the `surface` color at 80% opacity with a `backdrop-blur` of 20px. 
**Signature Textures:** For primary CTAs and Hero Data points, apply a subtle linear gradient from `primary` (#0052d1) to `primary-container` (#156aff) at a 135-degree angle. This adds "soul" and prevents the interface from feeling clinically cold.

## 3. Typography
We utilize a dual-typeface system to balance authority with readability.

*   **Display & Headlines (Manrope):** Chosen for its geometric precision. Use `display-lg` to `headline-sm` for high-impact data points (e.g., heart rate numbers or section titles). These should feel editorial—generous tracking (0.02em) and bold weights.
*   **Body & Labels (Inter):** The workhorse. Use `body-lg` for patient instructions and `label-sm` for micro-data. Inter’s tall x-height ensures legibility even in stressful healthcare contexts.

**Hierarchy Note:** Always maintain a 2:1 ratio of white space to text height for headlines to ensure the "Sanctuary" vibe.

## 4. Elevation & Depth
Depth is a functional tool, not just a decoration.

*   **The Layering Principle:** Avoid shadows for static elements. Simply stack tones. A `surface-container-lowest` card on a `surface-container` background provides a clean, "physical" lift.
*   **Ambient Shadows:** For "floating" elements like FABs or Modals, use an extra-diffused shadow: `box-shadow: 0 12px 32px -4px rgba(26, 28, 31, 0.06)`. Note the use of `on-surface` (#1a1c1f) at a very low opacity rather than pure black.
*   **The "Ghost Border" Fallback:** If a layout requires a boundary for accessibility, use the `outline-variant` (#c1c6d7) at **15% opacity**. This creates a "suggestion" of a line that disappears into the background.

## 5. Components

### Buttons & CTAs
*   **Primary:** Gradient fill (`primary` to `primary-container`), `xl` (1.5rem) corner radius. No border.
*   **Secondary:** `surface-container-high` background with `on-primary-fixed-variant` text.
*   **Tertiary:** Ghost style. No background, `primary` text, with a `0.5rem` hover state in `primary-fixed-dim` at 10% opacity.

### Medical Data Cards
**Constraint:** Forbid the use of divider lines. Use `spacing-6` (2rem) of vertical white space to separate vitals. 
*   **Visual Style:** Use `surface-container-lowest` background, `xl` (1.5rem) corner radius, and a `secondary` (#006e28) accent bar (4px width) on the left side to denote "Healthy" status.

### Progress & Health Charts
*   **Progress Bars:** Use `surface-container-highest` as the track and a gradient of `secondary` to `secondary-fixed` for the fill. 
*   **Charts:** Use a 3pt stroke weight for line charts, utilizing `primary` and `tertiary` colors. Fill the area under the curve with a 5% opacity version of the line color.

### Input Fields
*   **Style:** `surface-container-low` background with an `xl` corner radius. 
*   **State:** On focus, transition the background to `surface-container-lowest` and apply a 2px "Ghost Border" using `primary` at 20% opacity.

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts. Place a large headline on the left and a floating data card offset to the right to create a premium, non-templated feel.
*   **Do** use `spacing-12` and `spacing-16` for section margins. Breathing room is the "luxury" of this system.
*   **Do** use `secondary` (Green) for positive health trends and `error` (Red) only for critical alerts.

### Don't
*   **Don't** use 100% opaque black for text. Always use `on-surface` (#1a1c1f) for a softer, high-contrast charcoal.
*   **Don't** use "Default" 4px or 8px corners. Only use `xl` (1.5rem) for containers and `lg` (1rem) for inner elements.
*   **Don't** use standard dividers. If you feel the need for a line, increase your `spacing` token by two levels instead. 

---
*Director's Note: Every pixel should feel like it was placed by a human, not a grid. If the layout feels too "safe," increase the white space and soften the surface transitions.*