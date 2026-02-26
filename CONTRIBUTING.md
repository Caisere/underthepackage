# Contributing to UnderThePackage

Thanks for your interest in contributing! UnderThePackage is built by and for curious developers, and we'd love your help making it better.

## Table of Contents

- [Ways to Contribute](#ways-to-contribute)
- [Getting Started](#getting-started)
- [Adding a New Package Deep Dive](#adding-a-new-package-deep-dive)
- [Project Conventions](#project-conventions)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Reporting Issues](#reporting-issues)

---

## Ways to Contribute

- **Write a new package deep dive** — pick an uncovered package and explain how it works.
- **Improve existing content** — fix typos, improve analogies, clarify explanations.
- **UI/UX improvements** — enhance the design, accessibility, or responsiveness.
- **Bug fixes** — squash bugs in the codebase.
- **Suggest a package** — open an issue to request a new package deep dive.

## Getting Started

### 1. Fork and clone

```bash
git clone https://github.com/<your-username>/underthepackage.git
cd underthepackage
```

### 2. Install dependencies

```bash
bun install
```

### 3. Set up environment variables

```bash
cp .env.example .env
```

Add your [Resend](https://resend.com/) API key (only needed if working on the email API route):

```
RESEND_API_KEY=your_resend_api_key_here
```

### 4. Start the dev server

```bash
bun dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

### 5. Create a branch

```bash
git checkout -b feat/your-feature-name
```

Use a descriptive branch name. Prefix with `feat/`, `fix/`, `docs/`, or `refactor/` as appropriate.

---

## Adding a New Package Deep Dive

This is the most impactful way to contribute. Here's the step-by-step process:

### Step 1 — Create the page route

Create a new folder under `app/(packages)/` with the package name:

```
app/(packages)/<package-name>/page.tsx
```

The `(packages)` route group already provides the sidebar layout — your page will automatically use it.

### Step 2 — Create the components

Create a dedicated folder under `components/` for your package:

```
components/<package-name>/
├── <package>-hero.tsx            # Title, badge, subtitle
├── <package>-problem-solution.tsx # Why the package exists
├── how-<package>-works.tsx       # Core explanation with analogies
├── <package>-footer.tsx          # Wrap-up, next steps
└── ...                           # Any additional sections
```

Look at `components/bcrypt/` as a reference for structure and tone.

### Step 3 — Register the package

Update `lib/constant.ts` in **two places**:

1. **`packagesCovered`** array — add an entry for the homepage card:

```typescript
{
  name: "your-package",
  technology: "category",       // e.g. "security", "http", "config"
  description: "One-line description",
  available: true,
  route: "/your-package"
}
```

2. **`PACKAGES`** array — add an entry for the packages listing page:

```typescript
{
  name: "your-package",
  category: "category",
  description: "One-line description",
  difficulty: "beginner",       // or "intermediate"
  ready: true,
  route: "/your-package"
}
```

### Step 4 — Add metadata

In your `page.tsx`, export metadata for SEO:

```typescript
export const metadata: Metadata = {
  title: "UnderThePackage || YourPackage",
  description: "A brief description of this deep dive.",
};
```

### Content Guidelines

When writing a deep dive, follow the project's philosophy:

- **Start with the "why"** — what problem does this package solve?
- **Use real-life analogies** before introducing code.
- **Walk through the code** step by step with annotations.
- **Be honest about complexity** — don't oversimplify, explain properly.
- **Use plain language** — avoid unnecessary jargon.

---

## Project Conventions

### File & folder naming

- Use **kebab-case** for file names: `bcrypt-hero.tsx`, `how-it-work.tsx`
- Group components by feature/page in `components/`
- Keep shared/reusable UI in `components/ui/` (managed by shadcn)
- Keep shared layout components in `components/layouts/`

### TypeScript

- Define shared types in `app/types.ts`
- Use explicit types for component props — avoid `any`
- Use `React.ReactNode` for `children` props

### Styling

- Use **Tailwind CSS** classes for all styling
- Use the `cn()` utility from `lib/utils.ts` for conditional classes
- Follow the existing theme tokens defined in `globals.css`
- Use `font-syne` class for heading/display text
- Ensure all components work in both **light and dark** modes

### Components

- Use **named exports** for components: `export function MyComponent() {}`
- Use **React Server Components** by default (no `"use client"` unless needed)
- Only add `"use client"` when using hooks, event handlers, or browser APIs
- Keep components focused — one responsibility per file

### shadcn/ui

- The project uses shadcn/ui with the **New York** style
- Add new shadcn components via: `bunx shadcn@latest add <component>`
- Do not manually edit files in `components/ui/` unless necessary

---

## Commit Guidelines

Write clear, concise commit messages:

```
feat: add dotenv deep dive page
fix: correct dark mode styling on packages page
docs: update README with new package list
refactor: extract shared badge component
```

**Prefixes:**

- `feat:` — new feature or content
- `fix:` — bug fix
- `docs:` — documentation only
- `refactor:` — code restructuring with no behavior change
- `style:` — formatting, whitespace (no code change)
- `chore:` — tooling, config, dependencies

---

## Pull Request Process

1. **Ensure your code builds** — run `bun run build` with no errors.
2. **Run the linter** — run `bun run lint` and fix any issues.
3. **Test visually** — check both light and dark modes, and test on mobile viewports.
4. **Write a clear PR description** — explain what you changed and why.
5. **Keep PRs focused** — one feature or fix per PR.
6. **Link related issues** — if your PR addresses an issue, reference it (e.g. `Closes #12`).

### PR title format

Use the same prefix convention as commits:

```
feat: add jsonwebtoken deep dive
fix: sidebar not closing on mobile
```

---

## Reporting Issues

Found a bug or have a suggestion? [Open an issue](https://github.com/Caisere/underthepackage/issues/new) with:

- A clear, descriptive title
- Steps to reproduce (for bugs)
- Expected vs actual behavior
- Screenshots if applicable
- Browser/device info if relevant

---

## Questions?

If you're unsure about anything, open an issue or start a discussion — we're happy to help you get started.

Thanks for helping make npm packages less mysterious!
