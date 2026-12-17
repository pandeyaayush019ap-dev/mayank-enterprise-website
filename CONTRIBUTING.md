# Contributing & Repository Standards

## Branch & Commit Conventions
- Create feature/fix branches from `main` (for example: `feat/multi-item-rfq`, `fix/mobile-spec-cards`).
- Follow [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat:` new feature or section
  - `fix:` bug or visual defect fix
  - `docs:` README or documentation updates
  - `ci:` GitHub Actions or build pipeline updates
  - `chore:` maintenance and dependency hygiene

## Mandatory Verification Before Pushing
Run all three gates locally before opening a pull request:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Content & Data Integrity Rules
1. Never commit `.env` or `.env.local` files containing API keys or credentials.
2. Never add fabricated product specifications, prices, company history, certifications, or client testimonials—use verified owner data only.
3. Keep all contact numbers, GSTIN, address, and email values centralized in `src/config/site.ts`.
