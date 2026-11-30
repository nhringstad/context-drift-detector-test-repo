# Project instructions

Orders API: a small TypeScript service built on Express.

## Setup

We moved from npm to pnpm in 2025 because of lockfile conflicts, so use pnpm for everything.

Install dependencies with `pnpm install`.

## Testing

Run tests with `npm test`.

We use Jest for unit tests.

Every change needs tests.

## Architecture

See docs/architecture.md for the full architecture.

Route handlers live in `src/routes/`.

## Code style

Never use default exports.

Exception: default exports are allowed in `src/pages/`, because the page loader requires them.

## Prototypes

Rules in `skills/prototype/SKILL.md` take precedence for anything under `prototypes/`.

## Definition of Done

- Tests pass
- Code reviewed
- Changelog updated
