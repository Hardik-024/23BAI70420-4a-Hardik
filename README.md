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
  - `TOGGLE_THEME`
  - `ADD_FAVORITE`
  - `REMOVE_FAVORITE`
  - `CLEAR_FAVORITES`
  - `ADD_COMPARE`
  - `REMOVE_COMPARE`
  - `ADD_TO_CART`
  - `REMOVE_FROM_CART`
  - `UPDATE_QTY`

#### `useMemo`
- `Home.jsx` — filtered + searched phones list, price statistics
- `Cart.jsx` — total price, item count, average price, premium pick
- `Favorites.jsx` — combined price, highest/lowest price stats
- `Specs.jsx` — spec rows computed from selected phone

### New Page (Exp 4)
- **Cart** (`/cart`) — Full cart management with quantity controls, order summary, and price analytics using all three hooks

## 📁 Folder Structure
