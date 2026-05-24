## ADDED Requirements

### Requirement: Homepage feed stream display
The system SHALL render a card-based content feed on the homepage, displaying varied content types (articles, videos, image sets) with category tags, thumbnails, and metadata.

#### Scenario: Feed cards render with Noir styling
- **WHEN** the homepage is loaded
- **THEN** each feed card SHALL have background #1A1A1A (dark) or #FFFFFF (light), 8px border-radius, full-width top-aligned thumbnail with dark gradient overlay, title in heading font, category tag in Gold (#D4A017) with JetBrains Mono uppercase

#### Scenario: Feed card hover interaction
- **WHEN** a user hovers over a feed card
- **THEN** the card border SHALL transition to 1px solid Blood Red (#C41E3A) with a faint red inner glow

#### Scenario: Category filter chips
- **WHEN** the homepage is loaded
- **THEN** category chips SHALL be displayed above the feed, rectangular with 4px radius, background #242424 (dark) or #E8E8E8 (light), text in label font, Gold for featured categories

### Requirement: Feed pagination
The system SHALL support paginated loading of feed items via TanStack React Query.

#### Scenario: Initial feed load
- **WHEN** the homepage is first loaded
- **THEN** the system SHALL fetch and display the first page of feed items (20 items per page)

#### Scenario: Load more pagination
- **WHEN** a user scrolls to the bottom or clicks "load more"
- **THEN** the system SHALL fetch the next page of feed items and append to the existing list

### Requirement: Feed skeleton loading state
The system SHALL display skeleton placeholders matching the feed card layout during data loading.

#### Scenario: Skeleton cards shown during fetch
- **WHEN** feed data is being fetched
- **THEN** skeleton cards SHALL be displayed with pulse animation, matching the card dimensions and layout structure