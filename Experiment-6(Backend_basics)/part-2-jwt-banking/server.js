import express from "express";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

// Root message (Fixes "Cannot GET /")
app.get("/", (req, res) => {
  res.send("JWT Banking API is running. Use /login to begin.");
});

// Hardcoded credentials
const USER = { username: "user1", password: "password123" };

// Secret key for signing JWT
const SECRET_KEY = "myjwtsecretkey";

// Initial balance
let balance = 1000;

// Middleware: verify JWT token
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    jwt.verify(token, SECRET_KEY);
    next();
  } catch {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

// Login to get token
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
    return res.status(200).json({ token });
  }

  res.status(401).json({ message: "Invalid credentials" });
});

// Get balance (Requires token)
app.get("/balance", verifyToken, (req, res) => {
  res.status(200).json({ balance });
});

// Deposit money (Requires token)
app.post("/deposit", verifyToken, (req, res) => {
  const amount = req.body.amount;
  balance += amount;
  res.status(200).json({
    message: `Deposited $${amount}`,
    newBalance: balance
  });
});

// Withdraw money (Requires token + balance check)
app.post("/withdraw", verifyToken, (req, res) => {
  const amount = req.body.amount;

  if (amount > balance) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  balance -= amount;
  res.status(200).json({
    message: `Withdrew $${amount}`,
    newBalance: balance
  });
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
