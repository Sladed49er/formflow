@AGENTS.md

# FormFlow

ACORD Forms & Client Intake Platform for Insurance Agencies. Standalone Next.js application.

## Stack
- Next.js 16 (App Router, TypeScript strict)
- Tailwind CSS v4 + custom shadcn-style components
- Prisma ORM + PostgreSQL (Neon serverless)
- Clerk (auth, multi-tenant orgs)
- pdf-lib (ACORD PDF generation)
- tRPC (internal API) + REST (external API)
- Resend (email notifications)

## Architecture
- Multi-tenant via Clerk organizations
- Public intake forms are unauthenticated (accessed via share token)
- Field definitions are JSON-based for flexibility
- ACORD field mapping is per-template-pair (intake type -> ACORD form type)
- PDF generation uses pdf-lib (server-side)
- API keys are SHA-256 hashed

## Key Patterns
- Organization-scoped data (orgId on every table)
- IntakeTemplate.fields stores JSON array of field definitions
- AcordForm.fieldValues stores filled field values as JSON
- Share tokens are unique 8-char slugs for public form URLs
- Conditional fields use {field, value} condition objects

## Commands
- `npm run dev` -- start dev server
- `npx prisma generate` -- generate Prisma client
- `npx prisma db push` -- push schema to database
- `npx prisma studio` -- open Prisma Studio

## IMPORTANT
- Never reference competitor product names in any code, UI text, comments, or data
- Use generic terms like "existing tools" or "other platforms" instead
