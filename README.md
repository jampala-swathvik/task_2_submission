# Northstar Studio - Nunjucks + Vite Website

## Project Overview

This project is a complete multi-page website built for the internship assignment using **Nunjucks** and **Vite**. It recreates the Task 1 website as a production-ready front-end project with reusable templates, shared assets, and a clean file structure.

The site includes:

- `index.html` - Home page
- `about.html` - About / Services page
- `contact.html` - Contact page

## Tech Stack

- **Templating Engine:** Nunjucks
- **Bundler:** Vite
- **UI Framework:** Bootstrap 5 installed via npm
- **Icons:** Bootstrap Icons installed via npm
- **Styling:** Shared CSS bundled through Vite
- **JavaScript:** Shared JS bundled through Vite

## Project Structure

```text
internship-task-document-vite/
├── index.html
├── about.html
├── contact.html
├── package.json
├── vite.config.js
├── templates/
│   ├── layouts/
│   │   └── base.njk
│   ├── partials/
│   │   ├── footer.njk
│   │   └── navbar.njk
│   └── pages/
│       ├── index.njk
│       ├── about.njk
│       └── contact.njk
├── src/
│   ├── scripts/
│   │   └── main.js
│   └── styles/
│       └── main.css
└── README.md
```

## Setup Instructions

```bash
npm install
npm run dev
```

## Run and Build Commands

```bash
npm run dev
npm run build
npm run preview
```

## How Templating Works

- `templates/layouts/base.njk` is the shared base layout.
- `templates/partials/navbar.njk` and `templates/partials/footer.njk` are reusable includes.
- `templates/pages/index.njk`, `about.njk`, and `contact.njk` each extend the base layout.
- `vite.config.js` renders each HTML entry through Nunjucks during development and production build.

## Deployment

### Netlify

1. Push this project to a separate GitHub repository.
2. Import the repository into Netlify.
3. Set:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy the site.

### Vercel

1. Push this project to a separate GitHub repository.
2. Import the repository into Vercel.
3. Set:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy the site.

## Important Submission Note

For internship evaluation, keep this project in:

- a **separate GitHub repository**
- a **separate live deployment link**

That makes the Task 2 submission clean and easy to review.
