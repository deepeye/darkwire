## ADDED Requirements

### Requirement: Login/Register page with Noir styling
The system SHALL render a login/register page with dark background, Blood Red primary button, and form validation using react-hook-form + zod.

#### Scenario: Login form renders
- **WHEN** a user navigates to /login
- **THEN** a centered form SHALL be displayed with: email input, password input, "Sign In" button (Blood Red background, white text, 8px radius), "Register" link

#### Scenario: Register form renders
- **WHEN** a user clicks "Register" link on login page
- **THEN** the form SHALL switch to register mode with: email input, username input, password input, confirm password input, "Create Account" button

#### Scenario: Mock login success
- **WHEN** a user submits valid credentials on the login form
- **THEN** the system SHALL call MSW auth handler, receive a mock JWT, store it in auth store, and redirect to homepage

#### Scenario: Form validation error display
- **WHEN** a user submits invalid credentials (empty fields, invalid email format)
- **THEN** validation error messages SHALL be displayed below each invalid field in Blood Red text