import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.get("/", (req, res) => {
  res.send("Backend Working ✅ Use /products to view products");
});


const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 45 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
