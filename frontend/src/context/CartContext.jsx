import { createContext, useContext, useReducer, useEffect } from 'react'

const CartContext = createContext(null)

const initialState = {
  items: JSON.parse(localStorage.getItem('cart') || '[]'),
  restaurantId: localStorage.getItem('cartRestaurantId') || null,
  restaurantName: localStorage.getItem('cartRestaurantName') || '',
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, restaurantId, restaurantName } = action.payload
      // If cart has items from a different restaurant, clear it first
      if (state.restaurantId && state.restaurantId !== String(restaurantId)) {
        return {
          items: [{ ...item, quantity: 1 }],
          restaurantId: String(restaurantId),
          restaurantName,
        }
      }
      const existing = state.items.find(i => i.id === item.id)
      const items = existing
        ? state.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...state.items, { ...item, quantity: 1 }]
      return { ...state, items, restaurantId: String(restaurantId), restaurantName }
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) }
    case 'UPDATE_QTY': {
      const { id, qty } = action.payload
      if (qty <= 0) return { ...state, items: state.items.filter(i => i.id !== id) }
      return { ...state, items: state.items.map(i => i.id === id ? { ...i, quantity: qty } : i) }
    }
    case 'CLEAR':
      return { items: [], restaurantId: null, restaurantName: '' }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(state.items))
    if (state.restaurantId) localStorage.setItem('cartRestaurantId', state.restaurantId)
    else localStorage.removeItem('cartRestaurantId')
    if (state.restaurantName) localStorage.setItem('cartRestaurantName', state.restaurantName)
    else localStorage.removeItem('cartRestaurantName')
  }, [state])

  const addItem      = (item, restaurantId, restaurantName) =>
    dispatch({ type: 'ADD_ITEM', payload: { item, restaurantId, restaurantName } })
  const removeItem   = (id) => dispatch({ type: 'REMOVE_ITEM', payload: id })
  const updateQty    = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } })
  const clearCart    = () => dispatch({ type: 'CLEAR' })
  const totalItems   = state.items.reduce((s, i) => s + i.quantity, 0)
  const totalAmount  = state.items.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ ...state, addItem, removeItem, updateQty, clearCart, totalItems, totalAmount }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
