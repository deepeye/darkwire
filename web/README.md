# Frontend App

A full-stack Next.js application built with modern tools and best practices.

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 15.2 (App Router, RSC, Streaming SSR) |
| Language | TypeScript 5.x (strict mode) |
| React | 19.2 |
| Styling | Tailwind CSS v4 (@theme directives, CSS variables) |
| Components | shadcn/ui (Radix + Tailwind, CLI-based) |
| State | Zustand (with immer + devtools + persist) |
| Data Fetching | TanStack Query v5 |
| Forms | React Hook Form + Zod |
| Auth | NextAuth.js v5 / Auth.js |
| ORM | Prisma |
| BaaS | Supabase |
| API Client | ky |
| Icons | Lucide React |
| i18n | next-intl |
| Testing | Vitest + Testing Library + MSW |
| Package Manager | pnpm 9 |
| Runtime | Node.js 22 LTS+ |

## Getting Started

### Prerequisites

- Node.js 22+ (LTS recommended)
- pnpm 9+

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Start dev server
pnpm dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Adding shadcn/ui Components

```bash
pnpm dlx shadcn@latest add button
pnpm dlx shadcn@latest add dialog
```

Components are added to `components/ui/` — do not manually edit them.

## Project Structure

```
frontend-app/
├── app/                        # App Router routes
│   ├── (auth)/                 #   Auth route group (login, register)
│   ├── (dashboard)/            #   Dashboard route group (main business pages)
│   ├── api/                    #   Route Handlers
│   ├── globals.css             #   Tailwind v4 entry + theme tokens
│   ├── layout.tsx              #   Root layout (fonts, metadata, providers)
│   ├── page.tsx                #   Home page
│   ├── error.tsx               #   Root error boundary
│   ├── loading.tsx             #   Root loading state
│   └── not-found.tsx           #   404 page
├── components/
│   ├── ui/                     #   shadcn/ui components (CLI-managed)
│   ├── auth/                   #   Auth-related components
│   ├── dashboard/              #   Dashboard components
│   └── form/                   #   Form components
├── lib/
│   ├── utils.ts                #   cn() and utility functions
│   ├── api/                    #   API client and endpoint functions
│   └── validations/            #   Zod schemas
├── stores/                     #   Zustand store slices
├── hooks/                      #   Custom React hooks
├── types/                      #   Global type definitions
├── constants/                  #   Constants and config values
├── providers/                  #   React context providers
├── public/                     #   Static assets
├── next.config.ts              #   Next.js config
├── tsconfig.json               #   TypeScript config (@/ alias)
├── vitest.config.ts            #   Test config
├── eslint.config.mjs           #   ESLint flat config
├── postcss.config.mjs          #   PostCSS (Tailwind v4)
├── components.json             #   shadcn/ui config
└── package.json                #   Dependencies and scripts
```

## Development Conventions

### Server vs Client Components

- Default to **Server Components** — only add `'use client'` when necessary
- Data fetching belongs in Server Components; pass data via props
- Client Components receive data through props, not useEffect

### Styling

- Tailwind v4 with CSS variables (no `tailwind.config.js`)
- Theme tokens defined in `app/globals.css` via `@theme inline {}`
- Use shadcn/ui CSS variable system (`--background`, `--primary`, etc.)
- Avoid arbitrary values (`w-[732px]`) — abstract to tokens

### State Management

- Zustand stores split by domain (`stores/auth.ts`, `stores/ui.ts`)
- Always use `devtools` + `immer` middleware
- Use `persist` only for data that should survive page reloads
- **Never** use Zustand in Server Components

### Forms

- React Hook Form with `zodResolver` for all forms
- Zod schemas defined in `lib/validations/`
- Server Actions for mutations

### Images & Links

- Always use `next/image` for images
- Always use `next/link` for internal links

### Environment Variables

- Client-accessible: `NEXT_PUBLIC_` prefix
- Server-only: no prefix

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server with Turbopack |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Fix ESLint issues |
| `pnpm format` | Format with Prettier |
| `pnpm typecheck` | Run TypeScript type check |
| `pnpm test` | Run Vitest |
| `pnpm test:ui` | Vitest with UI |
| `pnpm test:coverage` | Vitest with coverage |

## Performance Targets

- LCP < 2.5s
- FID < 100ms
- CLS < 0.1
