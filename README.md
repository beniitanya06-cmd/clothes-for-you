# Kora & Loom — Contemporary Apparel & Knitwear Storefront

Full-stack project containing the **React + Tailwind CSS** storefront frontend, a **Node.js + Express** backend API, and a zero-build interactive HTML preview (`preview.html`).

## Project Structure

- `src/` — React + Tailwind CSS storefront components, catalog data, and currency/promo helpers
- `backend/` — Express REST API (`/api/products`, `/api/promo/validate`, `/api/checkout`, `/api/newsletter`, `/api/health`)
- `preview.html` — Standalone interactive browser preview (no build step required)
- `DESIGN.md`, `code.html`, `screen.png` — Design system & reference assets

## Running Locally

### Frontend (Vite + React)
```bash
npm install
npm run dev
```

### Backend (Express API)
```bash
cd backend
npm install
npm start
```

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Add Kora & Loom storefront frontend and Express backend"
git branch -M main
git remote add origin https://github.com/beniitanya06-cmd/clothes-for-you.git
git push -u origin main
```
