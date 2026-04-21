import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import Home            from './pages/Home'
import Login           from './pages/Login'
import Register        from './pages/Register'
import RestaurantList  from './pages/RestaurantList'
import RestaurantMenu  from './pages/RestaurantMenu'
import Cart            from './pages/Cart'
import OrderHistory    from './pages/OrderHistory'
import OrderTracking   from './pages/OrderTracking'
import AdminDashboard  from './pages/AdminDashboard'

function NotFound() {
  return (
    <div className="page">
      <div className="container" style={{ textAlign: 'center', paddingTop: 60 }}>
        <div style={{ fontSize: '5rem' }}>🍽️</div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, color: '#2d3748', margin: '16px 0' }}>404</h1>
        <p style={{ color: '#718096', marginBottom: 24 }}>Oops! Looks like this page doesn't exist.</p>
        <a href="/" className="btn btn-primary btn-lg">Back to Home</a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              {/* Public Routes */}
              <Route path="/"                      element={<Home />} />
              <Route path="/login"                 element={<Login />} />
              <Route path="/register"              element={<Register />} />
              <Route path="/restaurants"           element={<RestaurantList />} />
              <Route path="/restaurants/:id"       element={<RestaurantMenu />} />
              <Route path="/track/:orderNumber"    element={<OrderTracking />} />

              {/* Protected Routes */}
              <Route path="/cart"       element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/my-orders"  element={<ProtectedRoute><OrderHistory /></ProtectedRoute>} />
              <Route path="/orders/:id" element={<ProtectedRoute><OrderTracking /></ProtectedRoute>} />

              {/* Admin Only */}
              <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </AuthProvider>
  )
}
