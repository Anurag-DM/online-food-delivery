import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', address: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.password) e.password = 'Password is required'
    else if (form.password.length < 6) e.password = 'Min 6 characters'
    if (form.phone && !/^\d{10}$/.test(form.phone)) e.phone = 'Enter valid 10-digit phone'
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      await register(form)
      toast.success('Account created! Please log in. 🎉')
      navigate('/login')
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.email || 'Registration failed'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    setErrors(p => ({ ...p, [e.target.name]: '' }))
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>🍔</div>
          <h1 style={styles.title}>Create Account</h1>
          <p style={styles.subtitle}>Join FoodExpress today</p>
        </div>

        <form onSubmit={handleSubmit}>
          {[
            { label: 'Full Name *', name: 'name', type: 'text', placeholder: 'Rahul Sharma' },
            { label: 'Email Address *', name: 'email', type: 'email', placeholder: 'you@example.com' },
            { label: 'Password *', name: 'password', type: 'password', placeholder: 'Min 6 characters' },
            { label: 'Phone Number', name: 'phone', type: 'tel', placeholder: '9876543210' },
            { label: 'Delivery Address', name: 'address', type: 'text', placeholder: 'Your home address' },
          ].map(field => (
            <div className="form-group" key={field.name}>
              <label className="form-label">{field.label}</label>
              <input
                className="form-input"
                name={field.name} type={field.type}
                placeholder={field.placeholder}
                value={form[field.name]} onChange={handleChange}
              />
              {errors[field.name] && <p className="form-error">{errors[field.name]}</p>}
            </div>
          ))}

          <button
            type="submit"
            className="btn btn-primary btn-full btn-lg"
            disabled={loading}
            style={{ marginTop: 8 }}
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={styles.footer}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#ff6b35', fontWeight: 600 }}>Sign In</Link>
        </p>
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, #fff5f0 0%, #fff 100%)', padding: 20 },
  card: { background: '#fff', borderRadius: 16, padding: '40px 36px', width: '100%', maxWidth: 440, boxShadow: '0 8px 40px rgba(0,0,0,0.1)' },
  header: { textAlign: 'center', marginBottom: 24 },
  logo: { fontSize: '2.5rem', marginBottom: 8 },
  title: { fontSize: '1.6rem', fontWeight: 700, color: '#1a202c', marginBottom: 4 },
  subtitle: { color: '#718096', fontSize: '0.875rem' },
  footer: { textAlign: 'center', marginTop: 20, fontSize: '0.875rem', color: '#718096' },
}
