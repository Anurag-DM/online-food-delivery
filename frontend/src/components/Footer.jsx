export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.inner}>
        <div style={styles.brand}>
          <span style={styles.logo}>🍔 FoodExpress</span>
          <p style={styles.tagline}>Delicious food, delivered fast.</p>
        </div>
        <div style={styles.links}>
          <p style={styles.heading}>Quick Links</p>
          <a href="/" style={styles.link}>Home</a>
          <a href="/restaurants" style={styles.link}>Restaurants</a>
          <a href="/my-orders" style={styles.link}>My Orders</a>
        </div>
        <div style={styles.links}>
          <p style={styles.heading}>Contact</p>
          <p style={styles.link}>📧 support@foodexpress.com</p>
          <p style={styles.link}>📞 1800-FOOD-EXP</p>
          <p style={styles.link}>📍 Kolkata, India</p>
        </div>
      </div>
      <div style={styles.bottom}>
        <p>© {new Date().getFullYear()} FoodExpress. Built with ❤️ using Spring Boot + React.</p>
      </div>
    </footer>
  )
}

const styles = {
  footer: { background: '#1a202c', color: '#a0aec0', marginTop: 60 },
  inner: { display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32, padding: '48px 20px 32px' },
  brand: {},
  logo: { fontSize: '1.3rem', fontWeight: 700, color: '#ff6b35' },
  tagline: { marginTop: 8, fontSize: '0.85rem' },
  links: { display: 'flex', flexDirection: 'column', gap: 8 },
  heading: { color: '#fff', fontWeight: 600, marginBottom: 4, fontSize: '0.9rem' },
  link: { fontSize: '0.82rem', color: '#a0aec0', textDecoration: 'none' },
  bottom: { borderTop: '1px solid #2d3748', textAlign: 'center', padding: '16px 20px', fontSize: '0.78rem' },
}
