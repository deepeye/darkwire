## ADDED Requirements

### Requirement: Other user profile page
The system SHALL render a public user profile page showing user information, stats, and content list from another user's perspective.

#### Scenario: Profile header display
- **WHEN** a user navigates to /user/:id
- **THEN** a profile header SHALL display: avatar, username, bio text, follower/following counts, and "Follow" button (Gold outline ghost button)

#### Scenario: User content list
- **WHEN** a user profile page is loaded
- **THEN** below the header, a tabbed content list SHALL display the user's published content, filterable by type (All/Articles/Videos/Images)

#### Scenario: Follow action
- **WHEN** a user clicks the "Follow" button
- **THEN** the button SHALL change to "Following" state (Blood Red solid), and follower count SHALL increment