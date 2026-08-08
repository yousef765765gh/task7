# Tours to Tuscany

A marketing site for a bike-rental and guided-tour company based in Lucca, Tuscany. It presents the company's services, tour packages, pricing, popular destinations, and customer testimonials, with a booking form and a login/sign-up flow.

## Technologies used

- [Next.js](https://nextjs.org) (App Router)
- [React](https://react.dev) / TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [lucide-react](https://lucide.dev) and [react-icons](https://react-icons.github.io/react-icons/) for icons

## Folder structure

```
src/
  app/                    # Routes (App Router)
    page.tsx              # Home page
    about/page.tsx        # About page
    layout.tsx            # Root layout (fonts, global styles, footer)
    globals.css
  components/
    ui/                   # Small reusable elements (Button, Heading, FormField, ...)
    layout/               # Header, Footer, nav links, auth modal
    sections/             # Page sections (Hero, AboutSection, PricingSection, ...)
  types/                  # Shared TypeScript interfaces/types
  data/                   # Static content (nav links, services, packages, testimonials, ...)
  lib/                    # Small helper functions (e.g. pagination)
```

Each page (`app/*/page.tsx`) composes section components from `components/sections` and passes them content from `data/`, rather than hardcoding text/images inline.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. The home page is at `/`, the about page at `/about`.

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # run ESLint
```
