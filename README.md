# NEXUS Phones — Experiment 4

A multi-page React application showcasing the **NEXUS X1 smartphone series**, featuring global state management, reducer-based state updates, and performance optimizations.

## 🚀 Live Demo
**Deployment:** `{uid}-4-{name}.vercel.app`

## 📸 Screenshots
Screenshots available in `/screenshots/` folder.

## 🧪 Experiment 4 Changes

### What's New (Exp 4 additions on top of Exp 3):

#### `useContext`
- `AppContext.jsx` provides global state across the entire app
- Used in: `Navbar`, `CardComponent`, `ThemeToggle`, `Specs`, `Cart`, `Favorites`
- Stores: `theme`, `favorites`, `cart`, `compareList`

#### `useReducer`
- `appReducer.js` handles all state transitions
- **8 actions:**
  - `TOGGLE_THEME` — switch dark/light mode
  - `ADD_FAVORITE` / `REMOVE_FAVORITE` / `CLEAR_FAVORITES`
  - `ADD_COMPARE` / `REMOVE_COMPARE`
  - `ADD_TO_CART` / `REMOVE_FROM_CART` / `UPDATE_QTY`

#### `useMemo`
- `Home.jsx` — filtered + searched phones list, price statistics
- `Cart.jsx` — total price, item count, average price, premium pick
- `Favorites.jsx` — combined price, highest/lowest price stats
- `Specs.jsx` — spec rows computed from selected phone

### New Page (Exp 4)
- **Cart** (`/cart`) — Full cart management with quantity controls, order summary, and price analytics using all three hooks

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   ├── CardComponent.jsx
│   ├── ThemeToggle.jsx        ← NEW (Exp 4)
│   └── FilterBar.jsx          ← NEW (Exp 4)
├── context/
│   └── AppContext.jsx          ← NEW (Exp 4)
├── reducer/
│   └── appReducer.js           ← NEW (Exp 4)
├── data/
│   └── phones.js
├── pages/
│   ├── Home.jsx               ← From Exp 3, enhanced with useMemo
│   ├── Specs.jsx              ← From Exp 3, enhanced with useContext
│   ├── Cart.jsx               ← NEW (Exp 4)
│   └── Favorites.jsx          ← NEW (Exp 4)
├── App.jsx
├── main.jsx
└── index.css
```

## 🛠 Tech Stack
- React 18
- React Router v6
- Vite
- Google Fonts (Bebas Neue, DM Sans, DM Mono)

## 🏃 Running Locally

```bash
npm install
npm run dev
```

## 📦 Build & Deploy (Vercel)

```bash
npm run build
```
Then deploy the `dist/` folder to Vercel.
