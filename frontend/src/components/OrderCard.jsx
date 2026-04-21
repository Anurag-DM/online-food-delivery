import { Link } from 'react-router-dom'

const STATUS_COLORS = {
  PENDING:          { bg: '#feebc8', color: '#dd6b20' },
  CONFIRMED:        { bg: '#bee3f8', color: '#2b6cb0' },
  PREPARING:        { bg: '#e9d8fd', color: '#6b46c1' },
  OUT_FOR_DELIVERY: { bg: '#c6f6d5', color: '#276749' },
  DELIVERED:        { bg: '#c6f6d5', color: '#276749' },
  CANCELLED:        { bg: '#fed7d7', color: '#c53030' },
}

const STATUS_ICONS = {
  PENDING: '🕐', CONFIRMED: '✅', PREPARING: '👨‍🍳',
  OUT_FOR_DELIVERY: '🛵', DELIVERED: '🎉', CANCELLED: '❌',
}

export default function OrderCard({ order }) {
  const s = STATUS_COLORS[order.status] || STATUS_COLORS.PENDING

  return (
    <div className="card card-body" style={{ marginBottom: 16 }}>
      <div style={styles.header}>
        <div>
          <p style={styles.orderNum}>Order #{order.orderNumber}</p>
          <p style={styles.restaurant}>{order.restaurantName}</p>
        </div>
        <span style={{ ...styles.statusBadge, background: s.bg, color: s.color }}>
          {STATUS_ICONS[order.status]} {order.status.replace(/_/g, ' ')}
        </span>
      </div>

      <div style={styles.items}>
        {order.orderItems?.map(item => (
          <span key={item.id} style={styles.item}>
            {item.itemName} ×{item.quantity}
          </span>
        ))}
      </div>

      <div style={styles.footer}>
        <div>
          <p style={styles.amount}>₹{order.grandTotal?.toFixed(2)}</p>
          <p style={styles.date}>{new Date(order.createdAt).toLocaleString('en-IN')}</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to={`/track/${order.orderNumber}`} className="btn btn-outline btn-sm">Track</Link>
          <Link to={`/orders/${order.id}`} className="btn btn-sm" style={{ background: '#edf2f7', color: '#2d3748' }}>Details</Link>
        </div>
      </div>
    </div>
  )
}

const styles = {
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  orderNum: { fontWeight: 700, fontSize: '0.95rem', color: '#2d3748' },
  restaurant: { fontSize: '0.82rem', color: '#718096', marginTop: 2 },
  statusBadge: { padding: '4px 12px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 600 },
  items: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  item: { background: '#f7fafc', border: '1px solid #e2e8f0', padding: '2px 10px', borderRadius: 20, fontSize: '0.78rem', color: '#4a5568' },
  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: 12 },
  amount: { fontWeight: 700, fontSize: '1rem', color: '#2d3748' },
  date: { fontSize: '0.75rem', color: '#a0aec0', marginTop: 2 },
}
