# 11ty + Tailwind CSS v4 + Liquid Starter

A minimal, modern starter template using [Eleventy v3](https://www.11ty.dev/), [Tailwind CSS v4](https://tailwindcss.com/blog/tailwindcss-v4-alpha), and [Liquid](https://liquidjs.com/) templating.

## Features

- **Eleventy v3**: The latest version of the simplest static site generator.
- **Tailwind CSS v4**: Zero-config, CSS-first utility framework.
- **PostCSS**: Used for processing Tailwind and Autoprefixer.
- **Liquid**: Flexible and fast templating engine.

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm start
```
This will start Eleventy with a hot-reloading server and watch your CSS for changes.

### 3. Build for production
```bash
npm run build
```

## Project Structure

- `src/`: Source files.
- `src/_includes/layouts/`: Layout templates.
- `src/css/style.css`: Main CSS entry point with Tailwind imports.
- `_site/`: Generated static site (excluded from git).
