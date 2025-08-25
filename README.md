# Catalog App

A simple product catalog built with React + Vite + MUI. Search, filter, sort, paginate, and mark items as favourites (persisted in localStorage).

## Tech stack
- React 19, TypeScript
- Vite 7
- MUI (Material UI)
- ESLint
- Vitest (configured)

## Features
- Global white background and clean, responsive UI
- Item cards with uniform size, hover effects, and inline favourite toggle
- Search by name (case-insensitive)
- Filter by category (All + unique categories)
- Sort by field (price/rating) and order (asc/desc)
- Favourites: toggle per item, persisted in localStorage, favourites-only view
- Pagination (8 items/page) and helpful empty/loading states

## Getting started
### 1) Install
```bash
npm install
```

### 2) Run dev server
```bash
npm run dev
```
The app will be available at `http://localhost:5173`.

### 3) Build & preview
```bash
npm run build
npm run preview
```

## Data
- Items are loaded from `public/items.json` (simulated API).
- You can edit this file to change the dataset.



## Project structure (high-level)
- `src/App.tsx`: Loads data, manages search/filter/sort/favourites/page, renders UI
- `src/components/`: UI components (cards, list, controls, pagination)
- `src/hooks/useLocalStorage.ts`: Persists favourites to localStorage
- `public/items.json`: Data source

## Customization
- Card height and columns are easily adjustable in `ItemCard.tsx` and `ItemList.tsx`.
- Styling tweaks live in `src/index.css` and `src/App.css`.

## Accessibility
- Semantic components and labelled controls for better keyboard/screen reader support.