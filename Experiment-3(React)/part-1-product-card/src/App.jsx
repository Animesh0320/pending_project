import ProductCard from "./components/ProductCard";
import "./App.css";

export default function App() {
  const products = [
    { name: "Wireless Mouse", price: 25.99, inStock: true },
    { name: "Keyboard", price: 45.5, inStock: false },
    { name: "Monitor", price: 199.99, inStock: true },
  ];

  return (
    <div className="container">
      <h1>Products List</h1>

      <div className="product-list">
        {products.map((p) => (
          <ProductCard
            key={p.name}
            name={p.name}
            price={p.price}
            inStock={p.inStock}
          />
        ))}
      </div>
    </div>
  );
}
