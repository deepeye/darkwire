## ADDED Requirements

### Requirement: AI conversational search page
The system SHALL render an AI search page with a conversational interface: search input, AI response display, and search history.

#### Scenario: Search input with AI styling
- **WHEN** a user navigates to /search
- **THEN** a prominent search input SHALL be displayed at the top with: placeholder "Ask anything...", Blood Red border on focus, shimmer animation suggestion for AI-generated results

#### Scenario: AI response display
- **WHEN** a user submits a search query
- **THEN** AI response SHALL be displayed in a card with: subtle red tint background (2-3% opacity), gradient border transitioning from Blood Red to slate, and structured content (summary + source links)

#### Scenario: Search history sidebar
- **WHEN** the AI search page is loaded
- **THEN** a left panel SHALL display recent search history items as clickable links