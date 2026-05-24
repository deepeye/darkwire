## ADDED Requirements

### Requirement: Video content detail page
The system SHALL render a video detail page with player area, content metadata, interaction section, and recommended content sidebar.

#### Scenario: Video player area
- **WHEN** a user navigates to /content/:id for a video item
- **THEN** a video player area SHALL occupy the top section with surface-dim (#242424 dark) background, containing a placeholder video player or embedded player

#### Scenario: Content metadata section
- **WHEN** a video detail page is loaded
- **THEN** below the player, metadata SHALL display: title (heading font), author name + avatar, publish date (label font), category tag (Gold Badge), view count, and description (body font)

#### Scenario: Interaction section
- **WHEN** a video detail page is loaded
- **THEN** interaction buttons SHALL include: Like (Blood Red outline), Share, Bookmark, with counts displayed alongside

#### Scenario: Recommended content sidebar
- **WHEN** a video detail page is loaded
- **THEN** a right sidebar SHALL display 4-6 recommended content cards (similar category) as compact cards