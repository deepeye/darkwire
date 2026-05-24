## ADDED Requirements

### Requirement: Top navigation bar
The system SHALL render a persistent top navigation bar on all pages containing logo, primary navigation links, search trigger, and user menu.

#### Scenario: Navigation bar renders on all pages
- **WHEN** any page is loaded
- **THEN** a top navigation bar SHALL be visible with: site logo/name (Space Grotesk), links to Home/Explore/AI Search, search icon button, and user avatar dropdown (Profile/Settings/Logout)

#### Scenario: Navigation bar dark mode styling
- **WHEN** the theme is dark
- **THEN** the navigation bar SHALL use background #131313 with 80% opacity and backdrop-blur(12px), foreground text #E5E2E1, active link highlighted with Blood Red (#C41E3A)

#### Scenario: Navigation bar light mode styling
- **WHEN** the theme is light
- **THEN** the navigation bar SHALL use background #F5F5F0 with backdrop-blur(12px), foreground text #1A1A1A, active link highlighted with Blood Red (#C41E3A)

### Requirement: Creator sidebar navigation
The system SHALL render a left sidebar navigation within creator workspace pages, containing links to Data Center, Content Management, Content Publishing, Revenue Center, and Withdrawal.

#### Scenario: Sidebar visible on creator pages
- **WHEN** a user navigates to any page under /creator/*
- **THEN** a left sidebar SHALL be visible with links to Data Center, Content Management, Publishing, Revenue, and Withdrawal, each with an icon and label

#### Scenario: Sidebar active state
- **WHEN** a user is on a specific creator page
- **THEN** the corresponding sidebar link SHALL be highlighted with Blood Red accent

### Requirement: Theme toggle in navigation
The system SHALL provide a theme toggle (dark/light) within the top navigation bar user menu.

#### Scenario: Theme toggle switches mode
- **WHEN** a user clicks the theme toggle
- **THEN** the entire UI SHALL transition between dark and light mode, persisting the preference