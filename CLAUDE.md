# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the waitlist landing page for Wisdomous, an Agentic Product Management platform that uses AI agents to simulate stakeholders and validate requirements before code generation. The landing page is built with Next.js 14, uses Clerk for waitlist management, and PostHog for analytics.

## Key Commands

```bash
# Development
npm run dev        # Start development server on http://localhost:3000

# Production
npm run build      # Build for production
npm run start      # Start production server

# Code Quality
npm run lint       # Run ESLint for code quality checks
```

## Architecture

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Authentication/Waitlist**: Clerk (handles email collection and user management)
- **Analytics**: PostHog (tracks user interactions)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel-optimized
- **TypeScript**: Strict mode enabled

### Directory Structure
- `/app` - Next.js App Router pages and layouts
  - `page.tsx` - Main landing page with waitlist form
  - `layout.tsx` - Root layout with providers
  - `api/waitlist/` - API endpoint for waitlist submissions
- `/components` - React components
  - `waitlist.tsx` - Custom waitlist form (alternative to Clerk's component)
  - `clerk-waitlist.tsx` - Clerk's waitlist component wrapper
- `/lib` - Utility functions and shared code
- `middleware.ts` - Clerk authentication middleware

### Key Integration Points

1. **Clerk Integration**
   - Middleware protects routes automatically
   - Waitlist component handles email collection
   - Environment variables: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`

2. **PostHog Analytics**
   - Provider wrapped in `app/providers.tsx`
   - Events tracked: `waitlist_form_submitted`, `waitlist_signup_success`, `waitlist_signup_error`
   - Environment variable: `NEXT_PUBLIC_POSTHOG_KEY`

3. **Styling Approach**
   - Tailwind CSS with dark mode support
   - Custom styling for Clerk components via `appearance` prop
   - Responsive design with mobile-first approach

### Important Context

The application serves as the entry point for Wisdomous's AI-powered product management platform. The platform addresses enterprise software project failures by using AI agents to simulate stakeholder perspectives and validate requirements before code generation begins. This prevents the common issue of building the wrong thing faster with AI coding tools.