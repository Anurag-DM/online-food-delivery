import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { restaurantService } from '../services/restaurantService'
import RestaurantCard from '../components/RestaurantCard'

export default function Home() {
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    restaurantService.getOpen()
      .then(res => setRestaurants(res.data.data || []))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) navigate(`/restaurants?search=${encodeURIComponent(searchQuery)}`)
  }

  const cuisines = ['🍕 Pizza', '🍔 Burgers', '🍛 Biryani', '🥘 South Indian', '🍜 Chinese', '🍱 North Indian']

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div className="container" style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Hungry? We've got you <span style={{ color: '#ff6b35' }}>covered.</span>
          </h1>
          <p style={styles.heroSub}>Order from the best restaurants near you. Fast, fresh, and delivered to your door.</p>

          <form onSubmit={handleSearch} style={styles.searchBar}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              className="form-input"
              style={styles.searchInput}
              type="text"
              placeholder="Search for restaurants or cuisines..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" style={{ borderRadius: '0 8px 8px 0' }}>
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Cuisine Filter */}
      <section className="section" style={{ paddingTop: 32, paddingBottom: 16 }}>
        <div className="container">
          <h2 className="section-title">What are you craving?</h2>
          <div style={styles.cuisineGrid}>
            {cuisines.map(c => (
              <button
                key={c}
                onClick={() => navigate(`/restaurants?search=${encodeURIComponent(c.split(' ')[1])}`)}
                style={styles.cuisineBtn}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurants */}
      <section className="section" style={{ paddingTop: 16 }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>
              🔥 Open Restaurants
            </h2>
            <Link to="/restaurants" className="btn btn-outline btn-sm">View All</Link>
          </div>

          {loading ? (
            <div className="loading-page"><div className="spinner"></div></div>
          ) : restaurants.length === 0 ? (
            <div className="empty-state">
              <div style={{ fontSize: '3rem' }}>🍽️</div>
              <h3>No restaurants available right now</h3>
              <p>Please check back later</p>
            </div>
          ) : (
            <div className="grid-cards">
              {restaurants.slice(0, 6).map(r => (
                <RestaurantCard key={r.id} restaurant={r} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section style={styles.howSection}>
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center' }}>How It Works</h2>
          <div style={styles.stepsGrid}>
            {[
              { icon: '🏪', title: 'Choose Restaurant', desc: 'Browse from top-rated local restaurants' },
              { icon: '🛒', title: 'Select Items', desc: 'Add your favourite dishes to the cart' },
              { icon: '💳', title: 'Place Order', desc: 'Checkout securely in seconds' },
              { icon: '🛵', title: 'Fast Delivery', desc: 'Track your order in real-time' },
            ].map((step, i) => (
              <div key={i} style={styles.step}>
                <div style={styles.stepIcon}>{step.icon}</div>
                <h4 style={styles.stepTitle}>{step.title}</h4>
                <p style={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #1a202c 0%, #2d3748 100%)',
    padding: '80px 0', color: 'white',
  },
  heroContent: { textAlign: 'center', maxWidth: 700, margin: '0 auto' },
  heroTitle: { fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 800, marginBottom: 16, lineHeight: 1.2 },
  heroSub: { fontSize: '1rem', color: '#a0aec0', marginBottom: 36 },
  searchBar: { display: 'flex', alignItems: 'stretch', maxWidth: 560, margin: '0 auto', borderRadius: 8, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' },
  searchIcon: { background: 'white', padding: '0 12px', display: 'flex', alignItems: 'center', borderRadius: '8px 0 0 8px' },
  searchInput: { flex: 1, border: 'none', borderRadius: 0, padding: '12px 14px' },
  cuisineGrid: { display: 'flex', flexWrap: 'wrap', gap: 12 },
  cuisineBtn: {
    padding: '10px 20px', border: '2px solid #e2e8f0', borderRadius: 24,
    background: 'white', fontFamily: 'Poppins, sans-serif', fontWeight: 600,
    fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.2s',
    color: '#2d3748',
  },
  howSection: { background: '#fff', padding: '60px 0' },
  stepsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, marginTop: 8 },
  step: { textAlign: 'center', padding: '24px 16px' },
  stepIcon: { fontSize: '2.5rem', marginBottom: 12 },
  stepTitle: { fontWeight: 700, marginBottom: 8, color: '#2d3748' },
  stepDesc: { fontSize: '0.85rem', color: '#718096' },
}
