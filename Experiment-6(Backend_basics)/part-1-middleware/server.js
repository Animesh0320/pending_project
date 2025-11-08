import express from "express";

const app = express();
app.use(express.json());

// Root route (Fixes "Cannot GET /")
app.get("/", (req, res) => {
  res.send("Middleware API is running. Use /public or /protected.");
});

// Logging Middleware (applied globally)
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Bearer Token Check Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authorization header missing or incorrect"
    });
  }

  const token = authHeader.split(" ")[1];

  if (token !== "mysecrettoken") {
    return res.status(401).json({
      message: "Invalid token"
    });
  }

  next();
}

// Public Route
app.get("/public", (req, res) => {
  res.status(200).send("This is a public route. No authentication required.");
});

// Protected Route
app.get("/protected", authenticateToken, (req, res) => {
  res.status(200).send("You have accessed a protected route with a valid Bearer token!");
});

// Start Server
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
