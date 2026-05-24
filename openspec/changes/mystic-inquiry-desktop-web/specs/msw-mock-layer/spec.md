## ADDED Requirements

### Requirement: MSW browser worker setup
The system SHALL configure MSW (Mock Service Worker) to intercept HTTP requests in the development environment, returning mock JSON data without requiring a real backend.

#### Scenario: MSW activates in development
- **WHEN** the app runs in development mode (NODE_ENV=development)
- **THEN** MSW worker SHALL be initialized before API calls are made, using `setupWorker()` with all domain handlers

#### Scenario: MSW is inactive in production
- **WHEN** the app runs in production mode (NODE_ENV=production)
- **THEN** MSW SHALL NOT be initialized, and no mock interception SHALL occur

### Requirement: Domain-based handler organization
The system SHALL organize MSW handlers by domain: auth, content, creator, revenue, user, each in a separate file under `src/mocks/handlers/`.

#### Scenario: Auth handler intercepts login/register
- **WHEN** a POST request is made to `/api/auth/login` or `/api/auth/register`
- **THEN** MSW SHALL return a mock response with a JWT token and user object, matching the `ApiResponse<User>` type

#### Scenario: Content handler intercepts feed/content/search
- **WHEN** a GET request is made to `/api/feed`, `/api/content/:id`, or `/api/search`
- **THEN** MSW SHALL return mock feed items, content detail, or search results from JSON data files

#### Scenario: Creator handler intercepts stats/content
- **WHEN** a GET request is made to `/api/creator/stats` or `/api/creator/content`
- **THEN** MSW SHALL return mock creator dashboard data and content management list

#### Scenario: Revenue handler intercepts revenue/withdrawals
- **WHEN** a GET request is made to `/api/creator/revenue` or `/api/creator/withdrawals`
- **THEN** MSW SHALL return mock revenue summary and withdrawal history

#### Scenario: User handler intercepts profile
- **WHEN** a GET request is made to `/api/user/:id`
- **THEN** MSW SHALL return mock user profile data

### Requirement: Static mock JSON data files
The system SHALL provide static JSON data files under `src/mocks/data/` containing realistic mock data for all domains.

#### Scenario: Feed data available
- **WHEN** the content handler processes a feed request
- **THEN** it SHALL return data from `feed-items.json` containing at least 20 items with varied content types (article, video, image-set), categories, and timestamps

#### Scenario: Category data available
- **WHEN** the content handler processes a category/trending request
- **THEN** it SHALL return data from `categories.json` containing at least 10 categories with names and icon slugs