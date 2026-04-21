import { useState, useEffect } from 'react'
import { orderService } from '../services/orderService'
import OrderCard from '../components/OrderCard'

export default function OrderHistory() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    orderService.getMyOrders()
      .then(res => setOrders(res.data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 760 }}>
        <div className="page-header">
          <h1 className="page-title">📦 My Orders</h1>
          <p className="page-subtitle">Your complete order history</p>
        </div>

        {loading ? (
          <div className="loading-page"><div className="spinner"></div></div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3.5rem' }}>📭</div>
            <h3>No orders yet</h3>
            <p>Your order history will appear here once you place an order</p>
            <a href="/restaurants" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>
              Order Now
            </a>
          </div>
        ) : (
          orders.map(order => <OrderCard key={order.id} order={order} />)
        )}
      </div>
    </div>
  )
}
