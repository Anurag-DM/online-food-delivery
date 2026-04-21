import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function MenuItemCard({ item, restaurantId, restaurantName }) {
  const { addItem, items } = useCart()
  const inCart = items.find(i => i.id === item.id)

  const handleAdd = () => {
    addItem(item, restaurantId, restaurantName)
    toast.success(`${item.name} added to cart!`)
  }

  if (!item.available) return null

  return (
    <div style={styles.card}>
      <div style={styles.left}>
        <span className={item.vegetarian ? 'veg-tag' : 'non-veg-tag'}>
          {item.vegetarian ? '🟢 Veg' : '🔴 Non-Veg'}
        </span>
        <h4 style={styles.name}>{item.name}</h4>
        <p style={styles.desc}>{item.description}</p>
        <p style={styles.price}>₹{item.price?.toFixed(2)}</p>
        {item.category && <span className="badge badge-gray" style={{ fontSize: '0.7rem' }}>{item.category}</span>}
      </div>

      <div style={styles.right}>
        {item.imageUrl && (
          <img
            src={item.imageUrl}
            alt={item.name}
            style={styles.img}
            onError={e => { e.target.style.display = 'none' }}
          />
        )}
        <button onClick={handleAdd} className={`btn btn-sm ${inCart ? 'btn-primary' : 'btn-outline'}`} style={styles.addBtn}>
          {inCart ? `+${inCart.quantity} Added` : '+ Add'}
        </button>
      </div>
    </div>
  )
}

const styles = {
  card: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    padding: '16px 0', borderBottom: '1px solid #e2e8f0', gap: 12,
  },
  left: { flex: 1 },
  name: { fontSize: '0.95rem', fontWeight: 600, margin: '4px 0', color: '#2d3748' },
  desc: { fontSize: '0.8rem', color: '#718096', marginBottom: 6, lineHeight: 1.4 },
  price: { fontSize: '0.95rem', fontWeight: 700, color: '#2d3748', marginBottom: 6 },
  right: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, minWidth: 90 },
  img: { width: 80, height: 80, objectFit: 'cover', borderRadius: 8 },
  addBtn: { width: '100%', justifyContent: 'center' },
}
