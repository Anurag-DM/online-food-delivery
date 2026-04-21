import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

export default function Navbar() {
  const { user, logout, isAuthenticated, isAdmin } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        {/* Logo */}
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🍔</span>
          <span style={styles.logoText}>FoodExpress</span>
        </Link>

        {/* Desktop Links */}
        <div style={styles.links}>
          <Link to="/" style={{ ...styles.link, ...(isActive('/') ? styles.activeLink : {}) }}>Home</Link>
          <Link to="/restaurants" style={{ ...styles.link, ...(isActive('/restaurants') ? styles.activeLink : {}) }}>Restaurants</Link>
          {isAuthenticated() && (
            <Link to="/my-orders" style={{ ...styles.link, ...(isActive('/my-orders') ? styles.activeLink : {}) }}>My Orders</Link>
          )}
          {isAdmin() && (
            <Link to="/admin" style={{ ...styles.link, color: '#ff6b35', fontWeight: 700 }}>Admin</Link>
          )}
        </div>

        {/* Right Actions */}
        <div style={styles.actions}>
          {isAuthenticated() && (
            <Link to="/cart" style={styles.cartBtn}>
              🛒
              {totalItems > 0 && <span style={styles.cartBadge}>{totalItems}</span>}
            </Link>
          )}
          {isAuthenticated() ? (
            <div style={styles.userMenu}>
              <span style={styles.userName}>👤 {user?.name?.split(' ')[0]}</span>
              <button onClick={handleLogout} className="btn btn-outline btn-sm">Logout</button>
            </div>
          ) : (
            <div style={styles.authBtns}>
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    background: '#fff', borderBottom: '1px solid #e2e8f0',
    position: 'sticky', top: 0, zIndex: 100,
    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
  },
  inner: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 },
  logo: { display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' },
  logoIcon: { fontSize: '1.6rem' },
  logoText: { fontSize: '1.3rem', fontWeight: 700, color: '#ff6b35' },
  links: { display: 'flex', gap: 28, alignItems: 'center' },
  link: { color: '#4a5568', fontWeight: 500, fontSize: '0.9rem', transition: 'color 0.2s' },
  activeLink: { color: '#ff6b35', fontWeight: 600 },
  actions: { display: 'flex', alignItems: 'center', gap: 16 },
  cartBtn: {
    position: 'relative', fontSize: '1.4rem', textDecoration: 'none',
    padding: '4px 8px', borderRadius: 8, transition: 'background 0.2s',
  },
  cartBadge: {
    position: 'absolute', top: -4, right: -4,
    background: '#ff6b35', color: 'white',
    borderRadius: '50%', width: 18, height: 18,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.65rem', fontWeight: 700,
  },
  userMenu: { display: 'flex', alignItems: 'center', gap: 12 },
  userName: { fontSize: '0.85rem', fontWeight: 600, color: '#2d3748' },
  authBtns: { display: 'flex', gap: 10 },
}
