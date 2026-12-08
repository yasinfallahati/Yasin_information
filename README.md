# Yasin Fallahati — Portfolio

Personal developer portfolio for **Yasin Fallahati** (یاسین فلاحتی) — AI Engineer, Python Developer, and Automation Builder.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **3D**: Three.js + React Three Fiber
- **Icons**: Lucide React
- **Deployment**: GitHub Pages

## Features

- 🌐 **Three-language support**: Persian (RTL), English, German
- 🎨 **Dark premium developer aesthetic** with cyan/violet accent
- 📱 **Responsive design** — desktop, tablet, mobile
- 🔄 **Language persistence** via localStorage
- ⚡ **Static site generation** for fast loading
- 📊 **GitHub API integration** with client-side fetching
- 🔍 **Project filtering** by category and search
- 🎯 **SEO optimized** — metadata, sitemap, robots.txt, hreflang
- ♿ **Accessible** — keyboard navigation, semantic HTML, ARIA labels

## Architecture

```
src/
├── app/
│   ├── [locale]/           # Locale-based routing (fa/en/de)
│   │   ├── page.tsx        # Homepage
│   │   ├── about/
│   │   ├── projects/
│   │   │   ├── page.tsx    # Projects listing
│   │   │   └── [slug]/     # Project details
│   │   ├── skills/
│   │   ├── journey/
│   │   ├── certificates/
│   │   └── contact/
│   ├── layout.tsx          # Root layout
│   ├── sitemap.ts          # Dynamic sitemap
│   └── robots.ts           # Robots.txt
├── components/
│   ├── layout/             # Navbar, Footer, LanguageSwitcher
│   ├── sections/           # Hero, About, Skills, Projects, etc.
│   ├── projects/           # ProjectCard, ProjectGrid, etc.
│   └── ui/                 # Button, Card, Badge, Container, etc.
├── data/                   # Static data (projects, skills, etc.)
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (i18n, github, utils)
├── locales/                # Translation files (fa/en/de)
└── types/                  # TypeScript type definitions
```

## Installation

```bash
git clone https://github.com/yasinfallahati/Yasin_information.git
cd Yasin_information
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build

```bash
npm run build
```

Output will be in the `out/` directory.

## Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

```
GITHUB_TOKEN=          # Optional: GitHub personal access token for higher rate limits
```

## Adding Projects

Edit `src/data/projects.ts` to add or modify projects:

```typescript
{
  slug: "my-project",
  name: "My Project",
  description: {
    fa: "توضیحات فارسی",
    en: "English description",
    de: "Deutsche Beschreibung",
  },
  category: "ai",           // ai | backend | automation | web | game | tools | telegram | data
  technologies: ["Python", "FastAPI"],
  github: "https://github.com/...",
  demo: "https://...",
  featured: true,
}
```

## Adding Translations

Edit files in `src/locales/`:

- `fa.json` — Persian
- `en.json` — English
- `de.json` — German

## Deployment

### GitHub Pages

The project is configured for static export. Push to GitHub and enable GitHub Pages:

1. Set source to `main` branch and `/ (root)` folder
2. Or use GitHub Actions with:

```yaml
- uses: actions/configure-pages@v5
- uses: actions/upload-pages-artifact@v3
  with:
    path: out
- uses: actions/deploy-pages@v4
```

## Sections

- **Hero** — Name, roles, stats, CTA buttons
- **About** — Core values and philosophy
- **Skills** — Technical skill groups with icons
- **Projects** — Featured projects with filtering
- **GitHub Stats** — Live GitHub statistics
- **Journey** — Learning roadmap with phases
- **Certificates** — Professional certifications
- **Contact** — Email and Telegram contact options

## License

MIT

## Interactive studio design

The homepage is inspired by the character-led introduction, interactive workspace,
and scroll-driven project presentation in ElMehdiBekkous/MyPortfolio. Its source,
personal likeness, videos, and project assets are not copied. The character,
laptop, and desk are original procedural Three.js geometry.

- React Three Fiber renders the developer avatar and selectable workspace.
- Desktop scrolling transitions the introduction and drives a horizontal project gallery.
- Mobile uses a normal vertical layout; all project links stay accessible.
- Workspace buttons provide a keyboard-accessible alternative to picking 3D objects.
- Reduced-motion preferences disable decorative motion and unpin the sections.
- Scenes pause outside the viewport, cap pixel density, and load separately from the page.
- Devices without WebGL receive a static graphic fallback.
- Project images come from live site captures (Nabz Farda, Todo Dashboard), NORA/docs/preview.jpg, and Voice Desk/docs/assets/architecture.jpg.
- The hero uses an original AI-generated realistic fictional character with scroll parallax; the interactive desk remains real-time 3D.

Content remains in `src/data/`; homepage translations and layout are in
`src/components/experience/StudioHome.tsx`, with scene geometry in `StudioScene.tsx`.
Persian RTL, English, German, project detail pages, and contact links are retained.

Verification: `npm run lint`, `npx tsc --noEmit`, and `npm run build`.
