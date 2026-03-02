# UnderThePackage

> You've typed `npm install` a hundred times. It's time to understand what happens next.

**UnderThePackage** is an open-source educational platform that explains how popular npm packages work under the hood — using plain language, real-life analogies, and annotated code walkthroughs.

Live at **[underthepackage.vercel.app](https://underthepackage.vercel.app)**

---

## Why This Exists

Most developers use packages like `bcrypt`, `axios`, and `jsonwebtoken` every day without understanding how they actually work. When something breaks — or someone asks you to explain it — you realize you only ever knew the surface.

UnderThePackage bridges that gap by offering deep dives that are:

- **Jargon-free** — if a term doesn't help you understand, we don't use it.
- **Analogy-first** — every concept is connected to something familiar before code appears.
- **Honestly complex** — we don't dumb things down, we explain them properly.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React Server Components)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) (New York style)
- **Fonts:** JetBrains Mono (body) + Syne (headings)
- **Transitions:** [next-view-transitions](https://github.com/shuding/next-view-transitions)
- **Theming:** [next-themes](https://github.com/pacocoursey/next-themes) (light/dark/system)
- **Forms:** React Hook Form + Zod validation
- **Email:** [Resend](https://resend.com/) (for package request notifications)
- **Toast notifications:** [Sonner](https://sonner.emilkowal.dev/)
- **Package manager:** [Bun](https://bun.sh/)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+ or [Bun](https://bun.sh/) v1+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Caisere/underthepackage.git
cd underthepackage

# Install dependencies
bun install

# Create your environment file
cp .env.example .env
```

Add the required environment variable to `.env`:

```
RESEND_API_KEY=your_resend_api_key_here
```

### Running Locally

```bash
# Start the development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Commands

```bash
bun run build    # Production build
bun run start    # Start production server
bun run lint     # Run ESLint
```

## Project Structure

```
underthepackage/
├── app/
│   ├── (main)/              # Main site layout (navbar + footer)
│   │   ├── page.tsx         # Homepage
│   │   ├── about/           # About page
│   │   └── packages/        # Package listing page
│   ├── (packages)/          # Package deep-dive layout (sidebar)
│   │   ├── layout.tsx       # Sidebar layout for deep dives
│   │   └── bcrypt/          # Bcrypt deep dive
│   ├── api/
│   │   └── emails/          # POST endpoint for package request emails
│   ├── layout.tsx           # Root layout (fonts, theme, toaster)
│   ├── globals.css          # Global styles & Tailwind theme tokens
│   └── types.ts             # Shared TypeScript types
├── components/
│   ├── about/               # About page components
│   ├── bcrypt/              # Bcrypt deep-dive components
│   ├── homepage/            # Homepage components
│   ├── layouts/             # Shared layout components (navbar, footer, sidebar)
│   ├── packages/            # Package listing components
│   └── ui/                  # shadcn/ui primitives
├── hooks/                   # Custom React hooks
├── lib/
│   ├── constant.ts          # Package data, categories, static content
│   └── utils.ts             # Utility functions (cn helper)
└── public/                  # Static assets (SVGs, logos)
```

### Route Groups

The app uses Next.js [route groups](https://nextjs.org/docs/app/building-your-application/routing/route-groups) for layout separation:

- **`(main)`** — Public-facing pages with a top navbar and footer.
- **`(packages)`** — Package deep-dive pages with a collapsible sidebar navigation.

## Available Packages

| Package | Status |
|---------|--------|
| bcrypt | ✅ Available |
| dotenv | 🔜 Coming soon |
| axios | 🔜 Coming soon |
| cors | 🔜 Coming soon |
| jsonwebtoken | 🔜 Coming soon |
| mongoose | 🔜 Coming soon |
| helmet | 🔜 Coming soon |
| multer | 🔜 Coming soon |
| express-validator | 🔜 Coming soon |
| node-fetch | 🔜 Coming soon |
| passport | 🔜 Coming soon |
| winston | 🔜 Coming soon |

## Contributing

We welcome contributions! Whether it's writing a new package deep dive, fixing a bug, or improving the UI — check out [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on how to get involved.

## License

This project is open source. See the repository for license details.

---

Built for curious developers. **[underthepackage](https://underthepackage.vercel.app)**
