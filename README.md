# Paradise Nursery

A responsive houseplant shopping application built with React, Vite, Redux Toolkit and React Router.

## Features

- Landing page introducing Paradise Nursery
- Product catalogue with 18 houseplants in 3 categories
- Add-to-cart functionality with disabled state after adding
- Redux Toolkit cart state management
- Increase, decrease and remove cart items
- Dynamic cart item count and order total
- Cart persistence using localStorage
- Responsive layout for desktop and mobile
- GitHub Pages deployment using GitHub Actions

## Tech stack

- React
- Vite
- Redux Toolkit
- React Redux
- React Router
- CSS

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Create a production build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named `paradise-nursery`.
2. Push this project to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions** as the source.
5. Push a commit to `main` (or manually run the Deploy workflow under Actions).
6. Wait for the workflow to complete. Your site URL will be shown in the deployment job.

This project uses `HashRouter` and a relative Vite base path so it can be hosted from a GitHub Pages project repository.

## Project structure

```text
src/
├── components/
│   └── Navbar.jsx
├── data/
│   └── plants.js
├── pages/
│   ├── AboutUs.jsx
│   ├── ProductList.jsx
│   └── CartItem.jsx
├── redux/
│   ├── CartSlice.jsx
│   └── store.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Notes

- Product photos are loaded from Unsplash URLs and require an internet connection.
- Prices are sample prices in Malaysian Ringgit (RM).
- Checkout is a demonstration and displays a "Coming soon" message.
