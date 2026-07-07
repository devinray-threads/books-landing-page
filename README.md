# My Favorite Books

A clean, modern one-page Next.js website showcasing a curated list of favorite books. Built with Tailwind CSS and a dark theme.

## Getting Started

First, install dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the site.

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and Tailwind imports
│   ├── layout.tsx       # Root layout with fonts and metadata
│   └── page.tsx         # Main landing page
├── components/
│   ├── Header.tsx       # Site header with title and tagline
│   ├── Hero.tsx         # Welcome hero section
│   ├── BookCard.tsx     # Individual book card
│   ├── BookGrid.tsx     # Grid of book cards
│   └── Footer.tsx       # Site footer
└── data/
    └── books.ts         # Static book data
```

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Start development server |
| `npm run build` | Build for production   |
| `npm run start` | Start production server |
| `npm run lint`  | Run ESLint             |
