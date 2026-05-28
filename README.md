# Portfolio — Om Jadhav

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-12-0055FF?logo=framer)](https://motion.dev)
[![Zustand](https://img.shields.io/badge/Zustand-5-443E38)](https://zustand-demo.pmnd.rs)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

Personal portfolio website built with React 19 and Vite 8. Features a clean, responsive design with light/dark theme support, scroll-triggered animations, and lazy-loaded sections.

## Features

- Light/dark theme toggle (persisted to `localStorage`)
- Lazy-loaded sections for fast initial load
- Scroll-triggered entrance animations via Motion
- Fully responsive layout
- Contact buttons (GitHub, LinkedIn, Email, Phone)
- Dynamic favicon switching based on theme

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19 |
| **Build Tool** | Vite 8 |
| **Styling** | Tailwind CSS v4 |
| **Animation** | Motion 12 |
| **State** | Zustand 5 |
| **Icons** | HugeIcons, Developer Icons |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Lint all files with ESLint |

## Project Structure

```
src/
├── main.jsx          # React entry point
├── App.jsx           # Root layout with all sections
├── index.css         # Tailwind imports + theme variables
├── animations/       # Shared motion variants
├── assets/           # Static images
├── components/       # Reusable UI components
├── data/             # Experience & tech content
├── sections/         # Page sections (Hero, About, Experience, Tech)
└── store/            # Zustand theme store
```

## Deployment

This is a fully static SPA — no environment variables or backend required. Build with `npm run build` and deploy the `dist/` directory to any static hosting provider (Netlify, Vercel, GitHub Pages, etc.).

## License

[MIT](LICENSE)
