import { useState, useEffect } from 'react'
import { orderService } from '../services/orderService'
import { restaurantService } from '../services/restaurantService'
import toast from 'react-hot-toast'

const STATUS_OPTIONS = ['PENDING','CONFIRMED','PREPARING','OUT_FOR_DELIVERY','DELIVERED','CANCELLED']

export default function AdminDashboard() {
  const [orders, setOrders]         = useState([])
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading]       = useState(true)
  const [activeTab, setActiveTab]   = useState('orders')
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    Promise.all([
      orderService.getAllOrders(),
      restaurantService.getAll(),
    ]).then(([oRes, rRes]) => {
      setOrders(oRes.data.data || [])
      setRestaurants(rRes.data.data || [])
    }).catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId)
    try {
      const res = await orderService.updateStatus(orderId, newStatus)
      setOrders(prev => prev.map(o => o.id === orderId ? res.data.data : o))
      toast.success(`Order #${orderId} → ${newStatus}`)
    } catch {
      toast.error('Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'PENDING').length,
    delivered: orders.filter(o => o.status === 'DELIVERED').length,
    revenue: orders.filter(o => o.status === 'DELIVERED').reduce((s, o) => s + (o.grandTotal || 0), 0),
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">⚙️ Admin Dashboard</h1>
          <p className="page-subtitle">Manage orders, restaurants, and menu items</p>
        </div>

        {/* Stats */}
        <div style={styles.statsGrid}>
          {[
            { label: 'Total Orders',   value: stats.total,   icon: '📦', color: '#4299e1' },
            { label: 'Pending',        value: stats.pending, icon: '🕐', color: '#ed8936' },
            { label: 'Delivered',      value: stats.delivered, icon: '✅', color: '#48bb78' },
            { label: 'Revenue',        value: `₹${stats.revenue.toFixed(0)}`, icon: '💰', color: '#9f7aea' },
          ].map(s => (
            <div key={s.label} className="card card-body" style={styles.statCard}>
              <div style={{ fontSize: '2rem' }}>{s.icon}</div>
              <p style={{ ...styles.statValue, color: s.color }}>{s.value}</p>
              <p style={styles.statLabel}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          {['orders', 'restaurants'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}>
              {tab === 'orders' ? '📦 Orders' : '🏪 Restaurants'}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-page"><div className="spinner"></div></div>
        ) : activeTab === 'orders' ? (
          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  {['Order #','Customer','Restaurant','Items','Total','Status','Action'].map(h => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id} style={styles.tr}>
                    <td style={styles.td}><span style={styles.orderNum}>{order.orderNumber}</span></td>
                    <td style={styles.td}>{order.customerName}</td>
                    <td style={styles.td}>{order.restaurantName}</td>
                    <td style={styles.td}>{order.orderItems?.length} item{order.orderItems?.length !== 1 ? 's' : ''}</td>
                    <td style={styles.td}>₹{order.grandTotal?.toFixed(2)}</td>
                    <td style={styles.td}>
                      <span style={styles.statusPill} className={`badge badge-${
                        order.status === 'DELIVERED' ? 'success' :
                        order.status === 'CANCELLED' ? 'danger' :
                        order.status === 'PENDING'   ? 'warning' : 'primary'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td style={styles.td}>
                      <select
                        value={order.status}
                        onChange={e => handleStatusChange(order.id, e.target.value)}
                        disabled={updatingId === order.id}
                        style={styles.select}
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="card" style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  {['ID','Name','Cuisine','Address','Rating','Delivery Fee','Status'].map(h => (
                    <th key={h} style={styles.th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {restaurants.map(r => (
                  <tr key={r.id} style={styles.tr}>
                    <td style={styles.td}>{r.id}</td>
                    <td style={styles.td}><strong>{r.name}</strong></td>
                    <td style={styles.td}>{r.cuisineType}</td>
                    <td style={styles.td}>{r.address}</td>
                    <td style={styles.td}>⭐ {r.rating}</td>
                    <td style={styles.td}>₹{r.deliveryFee}</td>
                    <td style={styles.td}>
                      <span className={`badge ${r.isOpen ? 'badge-success' : 'badge-danger'}`}>
                        {r.isOpen ? 'Open' : 'Closed'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 16, marginBottom: 28 },
  statCard: { textAlign: 'center' },
  statValue: { fontSize: '1.6rem', fontWeight: 800, marginTop: 4 },
  statLabel: { fontSize: '0.78rem', color: '#718096', marginTop: 2 },
  tabs: { display: 'flex', gap: 8, marginBottom: 20 },
  tab: { padding: '10px 20px', border: '2px solid #e2e8f0', borderRadius: 8, background: '#fff', cursor: 'pointer', fontFamily: 'Poppins', fontWeight: 600, fontSize: '0.88rem', color: '#4a5568' },
  tabActive: { borderColor: '#ff6b35', background: '#ff6b35', color: '#fff' },
  table: { width: '100%', borderCollapse: 'collapse' },
  thead: { background: '#f7fafc' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', fontWeight: 700, color: '#718096', textTransform: 'uppercase', letterSpacing: 0.5 },
  tr: { borderBottom: '1px solid #e2e8f0', transition: 'background 0.15s' },
  td: { padding: '12px 16px', fontSize: '0.85rem', color: '#2d3748' },
  orderNum: { fontFamily: 'monospace', fontWeight: 700, fontSize: '0.8rem' },
  statusPill: { fontSize: '0.72rem' },
  select: { padding: '5px 8px', border: '1px solid #e2e8f0', borderRadius: 6, fontFamily: 'Poppins', fontSize: '0.78rem', cursor: 'pointer', background: '#fff' },
}
