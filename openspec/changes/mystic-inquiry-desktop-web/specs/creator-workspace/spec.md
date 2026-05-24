## ADDED Requirements

### Requirement: Creator workspace layout with sidebar
The system SHALL render a creator workspace with unified left sidebar navigation containing links to Data Center, Content Management, Publishing, Revenue, and Withdrawal.

#### Scenario: Sidebar navigation within creator pages
- **WHEN** a user navigates to any /creator/* route
- **THEN** a left sidebar SHALL be present with navigation links, and the main content area SHALL display the corresponding page content

### Requirement: Creator Data Center page
The system SHALL render a data center dashboard showing creator statistics (views, followers, revenue, content count) with trend charts.

#### Scenario: Dashboard statistics display
- **WHEN** a user navigates to /creator/data
- **THEN** summary cards SHALL display: total views, total followers, total revenue, content count, each with a trend indicator (up/down arrow + percentage)

### Requirement: Content Management Center page
The system SHALL render a content management page listing the creator's published content with status indicators and management actions.

#### Scenario: Content list with status
- **WHEN** a user navigates to /creator/content
- **THEN** a table/list SHALL display published content items with: title, type, publish date, status badge (Published/Draft/Reviewing), and action buttons (Edit/Delete)

### Requirement: Content Publishing page
The system SHALL render a content publishing page with type selection (Step 1) and information form (Step 3).

#### Scenario: Type selection step
- **WHEN** a user navigates to /creator/publish
- **THEN** a grid of content type cards SHALL be displayed (Article, Video, Image Set, Audio), each selectable with Blood Red highlight on selection

#### Scenario: Information form step
- **WHEN** a user selects a content type and proceeds
- **THEN** a form SHALL display: title input, category select, description textarea, tags input, with "Submit" button (Blood Red)

### Requirement: Revenue Center page
The system SHALL render a revenue center showing earnings summary, recent transactions, and balance.

#### Scenario: Revenue summary display
- **WHEN** a user navigates to /creator/revenue
- **THEN** summary cards SHALL display: total earnings, available balance, pending income, with a transaction history table below

### Requirement: Withdrawal page
The system SHALL render a withdrawal flow page with amount input, payment method selection, and confirmation.

#### Scenario: Withdrawal form
- **WHEN** a user navigates to /creator/withdrawal
- **THEN** a form SHALL display: available balance display, withdrawal amount input, payment method selection (Bank/Alipay/WeChat), and "Confirm Withdrawal" button (Blood Red)