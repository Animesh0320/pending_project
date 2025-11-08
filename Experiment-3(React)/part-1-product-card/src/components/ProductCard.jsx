// src/components/ProductCard.jsx

export default function ProductCard({ name, price, inStock }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{name}</h3>
      <p>Price: ${price}</p>
      <p>Status: {inStock ? "In Stock" : "Out of Stock"}</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "20px",
    width: "240px",
    textAlign: "center",
    background: "white",
  },
  title: {
    fontWeight: "bold",
    marginBottom: "10px",
  },
};
