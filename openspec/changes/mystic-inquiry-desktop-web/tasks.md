## 0. Infrastructure — Theme, Fonts, Tokens

- [ ] 0.1 Replace globals.css color palette with Noir dual-mode variables (dark: Cinematic Noir, light: Warm Paper derived)
- [ ] 0.2 Replace globals.css `@theme inline` font families: heading→Space Grotesk, body→Manrope, label→JetBrains Mono
- [ ] 0.3 Update `--radius` to 0.5rem (8px) and define spacing tokens (base=8px, sm=16px, md=24px, lg=32px, xl=64px)
- [ ] 0.4 Update layout.tsx font imports: replace Geist with Space Grotesk, Manrope, JetBrains Mono via next/font/google, set CSS variables --font-heading, --font-body, --font-label
- [ ] 0.5 Update ThemeProvider defaultTheme from "system" to "dark", keep enableSystem and disableTransitionOnChange

## 1. Infrastructure — shadcn Components

- [ ] 1.1 Install shadcn Button component (noir-theme adapted via CSS variables)
- [ ] 1.2 Install shadcn Card component
- [ ] 1.3 Install shadcn Input component
- [ ] 1.4 Install shadcn Badge component
- [ ] 1.5 Install shadcn Tabs component
- [ ] 1.6 Install shadcn Dialog component
- [ ] 1.7 Install shadcn DropdownMenu component
- [ ] 1.8 Install shadcn Avatar component
- [ ] 1.9 Install shadcn Separator component
- [ ] 1.10 Install shadcn Toast component (with Sonner)
- [ ] 1.11 Install shadcn Skeleton component

## 2. Infrastructure — MSW Mock Layer

- [ ] 2.1 Create `web/src/mocks/browser.ts` with setupWorker and handler registration
- [ ] 2.2 Create `web/src/mocks/handlers/auth.ts` — POST /api/auth/login, /api/auth/register returning mock JWT + user
- [ ] 2.3 Create `web/src/mocks/handlers/content.ts` — GET /api/feed (paginated), /api/content/:id, /api/search, /api/categories
- [ ] 2.4 Create `web/src/mocks/handlers/creator.ts` — GET /api/creator/stats, /api/creator/content
- [ ] 2.5 Create `web/src/mocks/handlers/revenue.ts` — GET /api/creator/revenue, /api/creator/withdrawals
- [ ] 2.6 Create `web/src/mocks/handlers/user.ts` — GET /api/user/:id, /api/user/:id/content
- [ ] 2.7 Create `web/src/mocks/data/feed-items.json` — 20+ feed items with varied content types, categories, timestamps
- [ ] 2.8 Create `web/src/mocks/data/categories.json` — 10+ topic categories with names and slugs
- [ ] 2.9 Create `web/src/mocks/data/users.json` — 5+ mock user profiles
- [ ] 2.10 Create `web/src/mocks/data/creator-stats.json` — creator dashboard statistics
- [ ] 2.11 Create `web/src/mocks/data/revenue-data.json` — revenue summary and withdrawal history
- [ ] 2.12 Integrate MSW activation in providers (conditional on NODE_ENV=development, non-blocking)
- [ ] 2.13 Generate MSW service worker file (`public/mockServiceWorker.js`)

## 3. Infrastructure — Cleanup & Route Skeleton

- [ ] 3.1 Delete `web/lib/api/items.ts` and `web/components/dashboard/item-list.tsx` (and related pagination/skeleton)
- [ ] 3.2 Delete `web/lib/validations/item.ts`
- [ ] 3.3 Simplify auth store to support mock JWT flow (remove unused fields, align with mock user type)
- [ ] 3.4 Create route directories with placeholder page.tsx: /explore, /search, /content/[id]
- [ ] 3.5 Create route directories: /creator/data, /creator/content, /creator/publish, /creator/revenue, /creator/withdrawal (with shared sidebar layout)
- [ ] 3.6 Create route directory: /user/[id]
- [ ] 3.7 Update (dashboard)/layout.tsx with Noir top navigation bar (logo, nav links, theme toggle, user menu)

## 4. Core Pages — Homepage Feed

- [ ] 4.1 Create FeedItem type definition and Zod schema in `lib/validations/content.ts`
- [ ] 4.2 Create feed API functions in `lib/api/content.ts` (fetchFeed, fetchContentById, fetchCategories) using ky apiClient
- [ ] 4.3 Create TanStack Query key factory for content (`contentKeys`)
- [ ] 4.4 Implement homepage `/` page with FeedStream component (card grid, category chips)
- [ ] 4.5 Implement FeedCard component (thumbnail, title, category tag in Gold JetBrains Mono, metadata)
- [ ] 4.6 Implement FeedCard hover interaction (1px Blood Red border + inner glow transition)
- [ ] 4.7 Implement CategoryChips component (4px radius, label font uppercase, filter on click)
- [ ] 4.8 Implement feed skeleton loading state (pulse cards matching FeedCard layout)
- [ ] 4.9 Implement feed pagination (load-more button or infinite scroll)

## 5. Core Pages — Login/Register

- [ ] 5.1 Rewrite LoginForm with Noir styling (dark background, Blood Red primary button, shadcn Input + Button)
- [ ] 5.2 Add RegisterForm toggle (switch between login/register modes)
- [ ] 5.3 Wire login form submit to MSW auth handler → auth store → redirect to homepage
- [ ] 5.4 Wire register form submit to MSW auth handler → auth store → redirect to homepage
- [ ] 5.5 Update (auth)/layout.tsx styling for Noir theme (centered dark container)

## 6. Core Pages — Explore & Discover

- [ ] 6.1 Implement ExplorePage with topic category grid (icon + name + description cards)
- [ ] 6.2 Implement TrendingSection (compact feed cards, 6-8 items, view counts)
- [ ] 6.3 Implement category click → filtered content view or navigation

## 7. Core Pages — Content Detail

- [ ] 7.1 Implement VideoDetailPage with video player area (surface-dim background)
- [ ] 7.2 Implement content metadata section (title, author, date, category, views, description)
- [ ] 7.3 Implement interaction section (Like/Share/Bookmark buttons with counts)
- [ ] 7.4 Implement recommended content sidebar (4-6 compact cards)

## 8. Creator Workspace

- [ ] 8.1 Implement CreatorLayout with left sidebar navigation (Data/Content/Publish/Revenue/Withdrawal)
- [ ] 8.2 Implement CreatorDataPage (summary stat cards with trend indicators)
- [ ] 8.3 Implement CreatorContentPage (content table/list with status badges)
- [ ] 8.4 Implement CreatorPublishPage (type selection grid + information form)
- [ ] 8.5 Implement CreatorRevenuePage (earnings summary + transaction table)
- [ ] 8.6 Implement CreatorWithdrawalPage (balance display + withdrawal form)

## 9. Supplementary Pages

- [ ] 9.1 Implement AISearchPage (search input + AI response card + history sidebar)
- [ ] 9.2 Implement UserProfilePage (profile header + tabbed content list + follow button)