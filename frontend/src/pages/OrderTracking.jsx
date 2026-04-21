import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { orderService } from '../services/orderService'

const STEPS = ['PENDING', 'CONFIRMED', 'PREPARING', 'OUT_FOR_DELIVERY', 'DELIVERED']
const STEP_LABELS = {
  PENDING:          { label: 'Order Placed',       icon: '🕐', desc: 'Your order has been received' },
  CONFIRMED:        { label: 'Order Confirmed',    icon: '✅', desc: 'Restaurant confirmed your order' },
  PREPARING:        { label: 'Preparing',          icon: '👨‍🍳', desc: 'Your food is being prepared' },
  OUT_FOR_DELIVERY: { label: 'Out for Delivery',   icon: '🛵', desc: 'Rider is on the way' },
  DELIVERED:        { label: 'Delivered',          icon: '🎉', desc: 'Enjoy your meal!' },
}

export default function OrderTracking() {
  const { orderNumber } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderService.trackOrder(orderNumber)
      .then(res => setOrder(res.data.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [orderNumber])

  if (loading) return <div className="loading-page"><div className="spinner"></div></div>
  if (!order) return (
    <div className="page"><div className="container">
      <div className="empty-state">
        <div style={{ fontSize: '3rem' }}>😕</div>
        <h3>Order not found</h3>
        <Link to="/my-orders" className="btn btn-primary" style={{ marginTop: 16 }}>View My Orders</Link>
      </div>
    </div></div>
  )

  const currentStep = STEPS.indexOf(order.status)
  const isCancelled = order.status === 'CANCELLED'

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 680 }}>
        <div className="page-header">
          <h1 className="page-title">🛵 Track Order</h1>
          <p className="page-subtitle">Order #{order.orderNumber}</p>
        </div>

        {/* Order Summary Card */}
        <div className="card card-body" style={{ marginBottom: 24 }}>
          <div style={styles.orderMeta}>
            <div>
              <p style={styles.metaLabel}>Restaurant</p>
              <p style={styles.metaValue}>{order.restaurantName}</p>
            </div>
            <div>
              <p style={styles.metaLabel}>Grand Total</p>
              <p style={{ ...styles.metaValue, color: '#ff6b35' }}>₹{order.grandTotal?.toFixed(2)}</p>
            </div>
            <div>
              <p style={styles.metaLabel}>Payment</p>
              <p style={styles.metaValue}>{order.paymentMethod?.replace(/_/g, ' ')}</p>
            </div>
          </div>
          <div className="divider" />
          <p style={styles.metaLabel}>Delivery Address</p>
          <p style={styles.metaValue}>{order.deliveryAddress}</p>
          {order.estimatedDeliveryTime && (
            <p style={{ fontSize: '0.8rem', color: '#a0aec0', marginTop: 8 }}>
              Estimated delivery by: {new Date(order.estimatedDeliveryTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
            </p>
          )}
        </div>

        {/* Tracking Steps */}
        {isCancelled ? (
          <div className="card card-body" style={{ textAlign: 'center', padding: 40 }}>
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>❌</div>
            <h3 style={{ color: '#c53030' }}>Order Cancelled</h3>
            <p style={{ color: '#718096', marginTop: 8 }}>This order has been cancelled.</p>
          </div>
        ) : (
          <div className="card card-body" style={{ marginBottom: 24 }}>
            <h3 style={{ fontWeight: 700, marginBottom: 24 }}>Order Status</h3>
            <div style={styles.stepsContainer}>
              {STEPS.map((step, idx) => {
                const done = idx <= currentStep
                const active = idx === currentStep
                const s = STEP_LABELS[step]
                return (
                  <div key={step} style={styles.step}>
                    <div style={styles.stepLeft}>
                      <div style={{
                        ...styles.stepCircle,
                        background: done ? '#ff6b35' : '#e2e8f0',
                        color: done ? '#fff' : '#a0aec0',
                        transform: active ? 'scale(1.15)' : 'scale(1)',
                      }}>
                        {done ? s.icon : idx + 1}
                      </div>
                      {idx < STEPS.length - 1 && (
                        <div style={{ ...styles.stepLine, background: idx < currentStep ? '#ff6b35' : '#e2e8f0' }} />
                      )}
                    </div>
                    <div style={{ ...styles.stepContent, opacity: done ? 1 : 0.45 }}>
                      <p style={{ fontWeight: active ? 700 : 600, color: active ? '#ff6b35' : '#2d3748', fontSize: '0.9rem' }}>
                        {s.label}
                      </p>
                      <p style={{ fontSize: '0.78rem', color: '#718096' }}>{s.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Items */}
        <div className="card card-body">
          <h3 style={{ fontWeight: 700, marginBottom: 16 }}>Items Ordered</h3>
          {order.orderItems?.map(item => (
            <div key={item.id} style={styles.itemRow}>
              <span>{item.itemName} <span style={{ color: '#718096' }}>×{item.quantity}</span></span>
              <span style={{ fontWeight: 600 }}>₹{item.subtotal?.toFixed(2)}</span>
            </div>
          ))}
          <div className="divider" />
          <div style={styles.itemRow}>
            <span style={{ color: '#718096' }}>Delivery Fee</span>
            <span>₹{order.deliveryFee?.toFixed(2)}</span>
          </div>
          <div style={{ ...styles.itemRow, fontWeight: 700, fontSize: '1rem' }}>
            <span>Grand Total</span>
            <span style={{ color: '#ff6b35' }}>₹{order.grandTotal?.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
          <Link to="/my-orders" className="btn btn-outline">← My Orders</Link>
          <Link to="/restaurants" className="btn btn-primary">Order Again</Link>
        </div>
      </div>
    </div>
  )
}

const styles = {
  orderMeta: { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 },
  metaLabel: { fontSize: '0.75rem', color: '#a0aec0', marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.5 },
  metaValue: { fontWeight: 600, fontSize: '0.9rem', color: '#2d3748' },
  stepsContainer: { display: 'flex', flexDirection: 'column', gap: 0 },
  step: { display: 'flex', gap: 16, alignItems: 'flex-start' },
  stepLeft: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
  stepCircle: { width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', fontWeight: 700, transition: 'all 0.3s', flexShrink: 0 },
  stepLine: { width: 2, height: 32, transition: 'background 0.3s' },
  stepContent: { paddingBottom: 20, paddingTop: 8 },
  itemRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '0.875rem', borderBottom: '1px solid #f7fafc' },
}
