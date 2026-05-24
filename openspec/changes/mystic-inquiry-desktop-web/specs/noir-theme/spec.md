## ADDED Requirements

### Requirement: Dual-mode Noir theme system
The system SHALL provide a CSS variable-based theme system with two modes: dark (Cinematic Noir, strictly following Stitch design system) and light (Warm Paper, derived by inverting surface layers while keeping accent colors unchanged).

#### Scenario: Dark mode renders with Noir palette
- **WHEN** the theme is set to "dark"
- **THEN** background SHALL be #131313, surface SHALL be #1A1A1A, primary SHALL be #C41E3A (Blood Red), secondary SHALL be #D4A017 (Gold), foreground SHALL be #E5E2E1, muted foreground SHALL be #9E9E9E

#### Scenario: Light mode renders with Warm Paper palette
- **WHEN** the theme is set to "light"
- **THEN** background SHALL be #F5F5F0, surface SHALL be #FFFFFF, primary SHALL be #C41E3A (unchanged), secondary SHALL be #D4A017 (unchanged), foreground SHALL be #1A1A1A, muted foreground SHALL be #9E9E9E, border SHALL be #D4D0CC

#### Scenario: Theme defaults to dark on first visit
- **WHEN** a user visits the site for the first time with no theme preference stored
- **THEN** the system SHALL render in dark mode

### Requirement: Noir font system
The system SHALL use Space Grotesk as heading font, Manrope as body font, and JetBrains Mono as label/metadata font, loaded via next/font/google with CSS variable export.

#### Scenario: Heading text uses Space Grotesk
- **WHEN** any heading-level text (h1-h3, display-lg, headline-lg, title-md) is rendered
- **THEN** the font-family SHALL be Space Grotesk via `--font-heading` CSS variable

#### Scenario: Body text uses Manrope
- **WHEN** any body-level text (body-lg, body-md) is rendered
- **THEN** the font-family SHALL be Manrope via `--font-body` CSS variable

#### Scenario: Label/metadata text uses JetBrains Mono
- **WHEN** any label-level text (label-sm, timestamps, categories, tags) is rendered
- **THEN** the font-family SHALL be JetBrains Mono via `--font-label` CSS variable, uppercase for category tags

### Requirement: Noir spacing and radius tokens
The system SHALL define spacing based on 8px increments and radius base of 0.5rem (8px).

#### Scenario: Radius token applied
- **WHEN** components use border-radius
- **THEN** the base radius SHALL be 0.5rem (8px), with sm=0.25rem, md=0.75rem, lg=1rem, xl=1.5rem

#### Scenario: Spacing token applied
- **WHEN** components use spacing
- **THEN** the base spacing unit SHALL be 8px (0.5rem), with increments at 16px, 24px, 32px, 64px