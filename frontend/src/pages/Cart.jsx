import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { orderService } from '../services/orderService'
import toast from 'react-hot-toast'

const PAYMENT_METHODS = [
  { value: 'CASH_ON_DELIVERY', label: '💵 Cash on Delivery' },
  { value: 'UPI', label: '📱 UPI' },
  { value: 'CREDIT_CARD', label: '💳 Credit Card' },
  { value: 'DEBIT_CARD', label: '💳 Debit Card' },
]

export default function Cart() {
  const { items, restaurantId, restaurantName, removeItem, updateQty, clearCart, totalAmount, totalItems } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || '')
  const [specialInstructions, setSpecialInstructions] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('CASH_ON_DELIVERY')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const DELIVERY_FEE = 30
  const grandTotal = totalAmount + DELIVERY_FEE

  if (totalItems === 0) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state" style={{ paddingTop: 80 }}>
            <div style={{ fontSize: '4rem', marginBottom: 16 }}>🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add items from a restaurant to get started</p>
            <Link to="/restaurants" className="btn btn-primary" style={{ marginTop: 20 }}>
              Browse Restaurants
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const validate = () => {
    const e = {}
    if (!deliveryAddress.trim()) e.deliveryAddress = 'Delivery address is required'
    return e
  }

  const handlePlaceOrder = async () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    setLoading(true)
    try {
      const orderData = {
        restaurantId: parseInt(restaurantId),
        items: items.map(i => ({ menuItemId: i.id, quantity: i.quantity })),
        deliveryAddress,
        specialInstructions,
        paymentMethod,
      }
      const res = await orderService.placeOrder(orderData)
      clearCart()
      toast.success('Order placed successfully! 🎉')
      navigate(`/track/${res.data.data.orderNumber}`)
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to place order. Please try again.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">🛒 Your Cart</h1>
          <p className="page-subtitle">Ordering from <strong>{restaurantName}</strong></p>
        </div>

        <div style={styles.layout}>
          {/* Cart Items */}
          <div style={styles.left}>
            <div className="card card-body" style={{ marginBottom: 20 }}>
              <h3 style={styles.sectionTitle}>Order Items</h3>
              {items.map(item => (
                <div key={item.id} style={styles.cartItem}>
                  <div style={styles.itemInfo}>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemPrice}>₹{item.price?.toFixed(2)}</p>
                  </div>
                  <div style={styles.qtyControls}>
                    <button onClick={() => updateQty(item.id, item.quantity - 1)} style={styles.qtyBtn}>−</button>
                    <span style={styles.qtyNum}>{item.quantity}</span>
                    <button onClick={() => updateQty(item.id, item.quantity + 1)} style={styles.qtyBtn}>+</button>
                  </div>
                  <div style={styles.itemSubtotal}>
                    <p style={styles.subtotalAmt}>₹{(item.price * item.quantity).toFixed(2)}</p>
                    <button onClick={() => removeItem(item.id)} style={styles.removeBtn}>🗑</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Details */}
            <div className="card card-body">
              <h3 style={styles.sectionTitle}>Delivery Details</h3>
              <div className="form-group">
                <label className="form-label">Delivery Address *</label>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Enter your full delivery address..."
                  value={deliveryAddress}
                  onChange={e => { setDeliveryAddress(e.target.value); setErrors(p => ({ ...p, deliveryAddress: '' })) }}
                />
                {errors.deliveryAddress && <p className="form-error">{errors.deliveryAddress}</p>}
              </div>
              <div className="form-group">
                <label className="form-label">Special Instructions (Optional)</label>
                <textarea
                  className="form-input"
                  rows={2}
                  placeholder="E.g. No spicy, extra sauce..."
                  value={specialInstructions}
                  onChange={e => setSpecialInstructions(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <div style={styles.paymentGrid}>
                  {PAYMENT_METHODS.map(pm => (
                    <button
                      key={pm.value}
                      onClick={() => setPaymentMethod(pm.value)}
                      style={{
                        ...styles.paymentBtn,
                        ...(paymentMethod === pm.value ? styles.paymentBtnActive : {})
                      }}
                    >
                      {pm.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div style={styles.right}>
            <div className="card card-body" style={{ position: 'sticky', top: 80 }}>
              <h3 style={styles.sectionTitle}>Order Summary</h3>
              {items.map(item => (
                <div key={item.id} style={styles.summaryRow}>
                  <span style={styles.summaryItem}>{item.name} ×{item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="divider" />
              <div style={styles.summaryRow}>
                <span>Subtotal</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Delivery Fee</span>
                <span>₹{DELIVERY_FEE.toFixed(2)}</span>
              </div>
              <div className="divider" />
              <div style={{ ...styles.summaryRow, fontWeight: 700, fontSize: '1.05rem' }}>
                <span>Grand Total</span>
                <span style={{ color: '#ff6b35' }}>₹{grandTotal.toFixed(2)}</span>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="btn btn-primary btn-full btn-lg"
                style={{ marginTop: 20 }}
                disabled={loading}
              >
                {loading ? 'Placing Order...' : `Place Order • ₹${grandTotal.toFixed(2)}`}
              </button>
              <button
                onClick={clearCart}
                className="btn btn-full"
                style={{ marginTop: 8, background: '#fff5f5', color: '#c53030', border: '1px solid #fed7d7' }}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  layout: { display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' },
  left: { flex: 1, minWidth: 300 },
  right: { width: 300, flexShrink: 0 },
  sectionTitle: { fontWeight: 700, marginBottom: 16, fontSize: '1rem', color: '#2d3748' },
  cartItem: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e2e8f0', gap: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontWeight: 600, fontSize: '0.9rem', marginBottom: 2 },
  itemPrice: { fontSize: '0.8rem', color: '#718096' },
  qtyControls: { display: 'flex', alignItems: 'center', gap: 8 },
  qtyBtn: { width: 28, height: 28, borderRadius: '50%', border: '1.5px solid #ff6b35', background: '#fff', color: '#ff6b35', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  qtyNum: { fontWeight: 700, minWidth: 20, textAlign: 'center' },
  itemSubtotal: { textAlign: 'right' },
  subtotalAmt: { fontWeight: 700, fontSize: '0.9rem' },
  removeBtn: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', marginTop: 2 },
  summaryRow: { display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.875rem' },
  summaryItem: { color: '#4a5568', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  paymentGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 },
  paymentBtn: { padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: 8, background: '#fff', fontFamily: 'Poppins', fontSize: '0.78rem', cursor: 'pointer', color: '#4a5568', transition: 'all 0.2s' },
  paymentBtnActive: { borderColor: '#ff6b35', background: '#fff8f5', color: '#ff6b35', fontWeight: 600 },
}
