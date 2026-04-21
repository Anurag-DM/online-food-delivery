import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { restaurantService } from '../services/restaurantService'
import RestaurantCard from '../components/RestaurantCard'

export default function RestaurantList() {
  const [restaurants, setRestaurants] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('search') || '')
  const [showOpen, setShowOpen] = useState(false)

  useEffect(() => {
    restaurantService.getAll()
      .then(res => {
        setRestaurants(res.data.data || [])
        setFiltered(res.data.data || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let results = [...restaurants]
    if (showOpen) results = results.filter(r => r.isOpen)
    if (query.trim()) {
      const q = query.toLowerCase()
      results = results.filter(r =>
        r.name.toLowerCase().includes(q) ||
        r.cuisineType?.toLowerCase().includes(q)
      )
    }
    setFiltered(results)
  }, [query, showOpen, restaurants])

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) setSearchParams({ search: query })
    else setSearchParams({})
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">🍽️ All Restaurants</h1>
          <p className="page-subtitle">Find your next favourite meal</p>
        </div>

        {/* Search & Filter Bar */}
        <div style={styles.filterBar}>
          <form onSubmit={handleSearch} style={styles.searchForm}>
            <input
              className="form-input"
              style={{ flex: 1 }}
              placeholder="Search by name or cuisine..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
          <button
            onClick={() => setShowOpen(p => !p)}
            className={`btn ${showOpen ? 'btn-primary' : 'btn-outline'}`}
          >
            {showOpen ? '✅ Open Only' : 'All Restaurants'}
          </button>
        </div>

        <p style={styles.count}>{filtered.length} restaurant{filtered.length !== 1 ? 's' : ''} found</p>

        {loading ? (
          <div className="loading-page"><div className="spinner"></div></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: '3rem' }}>🔍</div>
            <h3>No restaurants found</h3>
            <p>Try a different search or clear the filters</p>
            <button onClick={() => { setQuery(''); setShowOpen(false) }} className="btn btn-primary" style={{ marginTop: 16 }}>
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid-cards">
            {filtered.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  filterBar: { display: 'flex', gap: 12, marginBottom: 12, flexWrap: 'wrap' },
  searchForm: { display: 'flex', gap: 8, flex: 1, minWidth: 240 },
  count: { color: '#718096', fontSize: '0.85rem', marginBottom: 20 },
}
