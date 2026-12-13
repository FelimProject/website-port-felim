# Portfolio Website - Felim

Personal portfolio website built with **Next.js 16**, **Tailwind CSS v4**, and
**shadcn/ui**, with unit tests for every component.

## Stack

| Package             | Version  |
| ------------------- | -------- |
| next                | 16.5.1   |
| react               | 19.3.1   |
| tailwindcss         | 4.3.5    |
| shadcn/ui           | 4.24.1   |
| motion              | 15.x     |
| vitest              | 5.x      |

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint    # eslint
npm test        # unit tests (vitest)
```

## Project structure

```
src/
├── app/
│   ├── api/contact/route.ts  # POST handler: validates + sends the email
│   ├── globals.css      # Tailwind v4 theme + shadcn design tokens
│   ├── layout.tsx       # Root layout, fonts, metadata
│   └── page.tsx        # Composes all sections
├── components/
│   ├── sections/        # navbar, hero, about, skills, projects, experience, contact, footer
│   └── ui/              # shadcn/ui primitives (button, card, tabs, badge, input, ...)
├── data/portfolio.ts    # All content: profile, skills, projects, experience
├── lib/
│   ├── smtp.ts          # nodemailer transporter + contact email
│   └── utils.ts         # cn() helper
└── **/__tests__/        # Unit tests (Vitest + Testing Library)
```

## Sections

- **Profile** - hero with an animated profile card that floats left and right
- **About Me** - short bio, facts, location
- **Skills** - tabbed progress bars (Frontend / Backend / Tools)
- **Projects** - filterable cards with screenshots
- **Experience** - career timeline
- **Contact** - validated contact form
- **Footer** - social links

## Contact form (SMTP)

The form posts to `POST /api/contact`, which sends the message from the server
over Gmail SMTP. Credentials live in `.env.local` (git-ignored):

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=you@gmail.com
SMTP_PASS=your-app-password   # Google App Password, not your account password
MAIL_TO=you@gmail.com          # optional, defaults to SMTP_USER
```

The email that arrives contains the sender's **name**, **email**, and the
**message** they wrote; the visitor's address is set as `replyTo`, so replying
to the notification goes straight back to them.

To get an App Password: Google Account → Security → 2-Step Verification →
App passwords → generate one for "Mail".

## Adding your images

Drop your files into `public/images/` using the exact file names below, then
delete the placeholder SVGs:

Your own photo goes to `public/profile.png` and is referenced by
`profile.avatar` in `src/data/portfolio.ts`.

To use a different extension, update the paths in
`src/data/portfolio.ts`.

## Editing content

Everything editable lives in `src/data/portfolio.ts`: your name, tagline,
email, social links, skills, projects, and work history. The components read
from that file, so no need to touch JSX.

## Adding more shadcn components

`components.json` is already configured, so you can run:

```bash
npx shadcn@latest add accordion dialog dropdown-menu
```

## Tests

70 unit tests covering every UI primitive and every section:

```bash
npm test              # run once
npm run test:watch    # watch mode
```

Coverage includes rendering, accessibility attributes, tab switching, the
project filter, the mobile menu, and contact form validation.
