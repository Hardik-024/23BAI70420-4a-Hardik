export const initialState = {
  theme: 'dark',                // Action: TOGGLE_THEME
  favorites: [],                // Action: ADD_FAVORITE, REMOVE_FAVORITE, CLEAR_FAVORITES
  compareList: [],              // Action: ADD_COMPARE, REMOVE_COMPARE
  cart: [],                     // Action: ADD_TO_CART, REMOVE_FROM_CART, UPDATE_QTY
}

export function appReducer(state, action) {
  switch (action.type) {

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }

    case 'ADD_FAVORITE':
      if (state.favorites.find(f => f.id === action.payload.id)) return state
      return { ...state, favorites: [...state.favorites, action.payload] }

    case 'REMOVE_FAVORITE':
      return { ...state, favorites: state.favorites.filter(f => f.id !== action.payload) }

    case 'CLEAR_FAVORITES':
      return { ...state, favorites: [] }

    case 'ADD_COMPARE':
      if (state.compareList.find(c => c.id === action.payload.id)) return state
      if (state.compareList.length >= 2) return { ...state, compareList: [state.compareList[1], action.payload] }
      return { ...state, compareList: [...state.compareList, action.payload] }

    case 'REMOVE_COMPARE':
      return { ...state, compareList: state.compareList.filter(c => c.id !== action.payload) }

    case 'ADD_TO_CART': {
      const existing = state.cart.find(c => c.id === action.payload.id)
      if (existing) {
        return { ...state, cart: state.cart.map(c => c.id === action.payload.id ? { ...c, qty: c.qty + 1 } : c) }
      }
      return { ...state, cart: [...state.cart, { ...action.payload, qty: 1 }] }
    }

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(c => c.id !== action.payload) }

    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart.map(c => c.id === action.payload.id ? { ...c, qty: Math.max(1, action.payload.qty) } : c)
      }

    default:
      return state
  }
}
