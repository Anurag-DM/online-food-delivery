import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { restaurantService } from '../services/restaurantService'
import { menuService } from '../services/menuService'
import MenuItemCard from '../components/MenuItemCard'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function RestaurantMenu() {
  const { id } = useParams()
  const { isAuthenticated } = useAuth()
  const { totalItems, totalAmount, restaurantId } = useCart()

  const [restaurant, setRestaurant] = useState(null)
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('ALL')

  useEffect(() => {
    Promise.all([
      restaurantService.getById(id),
      menuService.getByRestaurant(id)
    ]).then(([rRes, mRes]) => {
      setRestaurant(rRes.data.data)
      setMenu(mRes.data.data || [])
    }).catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  const categories = ['ALL', ...new Set(menu.map(i => i.category).filter(Boolean))]
  const filteredMenu = activeCategory === 'ALL' ? menu : menu.filter(i => i.category === activeCategory)

  const cartFromDiffRestaurant = restaurantId && restaurantId !== String(id) && totalItems > 0

  if (loading) return <div className="loading-page"><div className="spinner"></div></div>
  if (!restaurant) return <div className="page"><div className="container"><p>Restaurant not found.</p></div></div>

  return (
    <div className="page">
      <div className="container">
        {/* Restaurant Header */}
        <div style={styles.header}>
          {restaurant.imageUrl && (
            <img
              src={restaurant.imageUrl}
              alt={restaurant.name}
              style={styles.headerImg}
              onError={e => { e.target.style.display = 'none' }}
            />
          )}
          <div style={styles.headerInfo}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
              <h1 style={styles.restName}>{restaurant.name}</h1>
              <span className={`badge ${restaurant.isOpen ? 'badge-success' : 'badge-danger'}`}>
                {restaurant.isOpen ? '● Open' : '● Closed'}
              </span>
            </div>
            <p style={styles.cuisine}>{restaurant.cuisineType}</p>
            <p style={styles.desc}>{restaurant.description}</p>
            <div style={styles.metaRow}>
              <span>⭐ {restaurant.rating?.toFixed(1) || '4.0'}</span>
              <span>🕐 {restaurant.deliveryTimeMinutes} min</span>
              <span>🛵 Delivery ₹{restaurant.deliveryFee}</span>
              <span>📦 Min. ₹{restaurant.minimumOrderAmount}</span>
            </div>
          </div>
        </div>

        {/* Warning if cart has items from another restaurant */}
        {cartFromDiffRestaurant && (
          <div className="alert alert-error" style={{ marginBottom: 20 }}>
            ⚠️ Your cart has items from another restaurant. Adding items here will clear that cart.
          </div>
        )}

        {/* Category Tabs */}
        {categories.length > 1 && (
          <div style={styles.catTabs}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  ...styles.catBtn,
                  ...(activeCategory === cat ? styles.catBtnActive : {})
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div style={styles.layout}>
          {/* Menu */}
          <div style={styles.menuSection}>
            {filteredMenu.length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: '2.5rem' }}>🍽️</div>
                <h3>No items in this category</h3>
              </div>
            ) : (
              filteredMenu.map(item => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  restaurantId={id}
                  restaurantName={restaurant.name}
                />
              ))
            )}
          </div>

          {/* Mini Cart */}
          {isAuthenticated() && totalItems > 0 && String(restaurantId) === String(id) && (
            <div style={styles.cartSidebar}>
              <div className="card card-body">
                <h3 style={styles.cartTitle}>🛒 Your Cart</h3>
                <p style={styles.cartRestaurant}>{restaurant.name}</p>
                <div className="divider" />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#718096' }}>{totalItems} item{totalItems !== 1 ? 's' : ''}</span>
                  <span style={{ fontWeight: 700 }}>₹{totalAmount.toFixed(2)}</span>
                </div>
                <p style={styles.deliveryNote}>+ ₹{restaurant.deliveryFee} delivery fee</p>
                <Link to="/cart" className="btn btn-primary btn-full" style={{ marginTop: 12 }}>
                  View Cart & Checkout
                </Link>
              </div>
            </div>
          )}

          {/* Login prompt */}
          {!isAuthenticated() && (
            <div style={styles.cartSidebar}>
              <div className="card card-body" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: 8 }}>🔐</div>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>Login to order</p>
                <p style={{ fontSize: '0.8rem', color: '#718096', marginBottom: 16 }}>Sign in to add items to cart</p>
                <Link to="/login" className="btn btn-primary btn-full">Login</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  header: { display: 'flex', gap: 24, marginBottom: 28, background: '#fff', padding: 20, borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', flexWrap: 'wrap' },
  headerImg: { width: 160, height: 120, objectFit: 'cover', borderRadius: 10, flexShrink: 0 },
  headerInfo: { flex: 1 },
  restName: { fontSize: '1.4rem', fontWeight: 700, color: '#1a202c' },
  cuisine: { color: '#ff6b35', fontWeight: 600, fontSize: '0.85rem', marginBottom: 6 },
  desc: { color: '#718096', fontSize: '0.85rem', marginBottom: 10 },
  metaRow: { display: 'flex', gap: 20, flexWrap: 'wrap', fontSize: '0.82rem', color: '#4a5568', fontWeight: 500 },
  catTabs: { display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 20 },
  catBtn: { padding: '8px 18px', border: '2px solid #e2e8f0', borderRadius: 24, background: '#fff', cursor: 'pointer', fontFamily: 'Poppins', fontWeight: 500, fontSize: '0.85rem', whiteSpace: 'nowrap', color: '#4a5568' },
  catBtnActive: { borderColor: '#ff6b35', background: '#ff6b35', color: '#fff' },
  layout: { display: 'flex', gap: 24, alignItems: 'flex-start' },
  menuSection: { flex: 1 },
  cartSidebar: { width: 260, position: 'sticky', top: 80, flexShrink: 0 },
  cartTitle: { fontWeight: 700, marginBottom: 4 },
  cartRestaurant: { fontSize: '0.8rem', color: '#718096' },
  deliveryNote: { fontSize: '0.75rem', color: '#a0aec0' },
}
