# TaskFlow Lite Project Rules

## Project Scope

- This is a frontend-only React + TypeScript + Vite practice project.
- Use npm for all dependency and script commands.
- Do not add backend services, authentication, databases, payment flows, or deployment configuration unless the user explicitly requests it.
- Keep changes small, reviewable, and aligned with the existing Vite project structure.

## Common Commands

- Install dependencies: `npm install`
- Start local development: `npm run dev`
- Build for production: `npm run build`
- Run lint checks: `npm run lint`
- Preview the built app: `npm run preview`

## Development Rules

- Prefer existing React, TypeScript, Vite, and ESLint patterns already present in the project.
- Keep source code in `src/` and static public assets in `public/`.
- Do not introduce new production dependencies without a concrete need and user approval.
- Do not mix package managers; this project uses `package-lock.json` and npm.
- Avoid broad refactors, framework swaps, or unrelated formatting changes.

## Validation

- After code changes, run the smallest relevant check.
- For initialization, dependency, TypeScript, Vite, or build-related changes, run `npm run build`.
- If a check fails, fix only the smallest real issue that caused the failure, then rerun the check.
- Do not claim tests or builds passed unless the command was actually run successfully.

## Safety

- Do not commit secrets, tokens, `.env*` values, certificates, or private keys.
- Do not delete lockfiles, generated configuration, or project documentation unless explicitly requested.
- Avoid destructive Git commands such as `git reset --hard`, `git clean`, force push, rebase, or amend unless the user explicitly asks for them.
