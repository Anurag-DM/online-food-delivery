import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  const {
    id,
    name,
    description,
    cuisineType,
    imageUrl,
    rating,
    deliveryTimeMinutes,
    deliveryFee,
    minimumOrderAmount,
    open,
  } = restaurant;

  return (
    <Link to={`/restaurants/${id}`} style={{ textDecoration: "none" }}>
      <div className="card" style={styles.card}>
        {/* Image */}
        <div style={styles.imgWrap}>
          <img
            src={
              imageUrl ||
              "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop"
            }
            alt={name}
            style={styles.img}
            onError={(e) => {
              const fallbacks = {
                Biryani:
                  "https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg",
                Pizza:
                  "https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg",
                Burger:
                  "https://www.themealdb.com/images/media/meals/urzj1d1587670726.jpg",
                "South Indian":
                  "https://www.themealdb.com/images/media/meals/xusqvw1511638311.jpg",
              };
              const match = Object.keys(fallbacks).find((k) =>
                cuisineType?.includes(k),
              );
              e.target.src = match ? fallbacks[match] : fallbacks["Pizza"];
            }}
          />
          <span
            className={`badge ${open ? "badge-success" : "badge-danger"}`}
            style={styles.statusBadge}
          >
            {open ? "● Open" : "● Closed"}
          </span>
        </div>

        {/* Content */}
        <div className="card-body">
          <h3 style={styles.name}>{name}</h3>
          <p style={styles.cuisine}>{cuisineType}</p>
          <p style={styles.desc}>
            {description?.slice(0, 70)}
            {description?.length > 70 ? "…" : ""}
          </p>

          <div style={styles.meta}>
            <span style={styles.rating}>⭐ {rating?.toFixed(1) || "4.0"}</span>
            <span style={styles.dot}>•</span>
            <span style={styles.info}>🕐 {deliveryTimeMinutes} min</span>
            <span style={styles.dot}>•</span>
            <span style={styles.info}>🛵 ₹{deliveryFee}</span>
          </div>

          <p style={styles.minOrder}>Min. order: ₹{minimumOrderAmount}</p>
        </div>
      </div>
    </Link>
  );
}

const styles = {
  card: { cursor: "pointer", height: "100%" },
  imgWrap: { position: "relative", height: 180, overflow: "hidden" },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.3s",
  },
  statusBadge: { position: "absolute", top: 10, right: 10 },
  name: {
    fontSize: "1rem",
    fontWeight: 700,
    marginBottom: 2,
    color: "#2d3748",
  },
  cuisine: {
    fontSize: "0.78rem",
    color: "#ff6b35",
    fontWeight: 600,
    marginBottom: 6,
  },
  desc: { fontSize: "0.8rem", color: "#718096", marginBottom: 12 },
  meta: { display: "flex", alignItems: "center", gap: 6, marginBottom: 8 },
  rating: { fontSize: "0.82rem", fontWeight: 600 },
  info: { fontSize: "0.82rem", color: "#4a5568" },
  dot: { color: "#cbd5e0", fontSize: "0.7rem" },
  minOrder: { fontSize: "0.75rem", color: "#a0aec0" },
};
