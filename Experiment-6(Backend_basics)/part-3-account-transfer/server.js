import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  res.send("✅ Account Transfer API running. Use /create-users and /transfer.");
});

// Connect to MongoDB Atlas
mongoose.connect("mongodb+srv://user1:password%40123@bankdbcluster.ape0pct.mongodb.net/bankdb?retryWrites=true&w=majority&appName=bankdbcluster")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err));

// User Schema & Model
const userSchema = new mongoose.Schema({
  name: String,
  balance: Number
});

const User = mongoose.model("User", userSchema);

// Create Sample Users
app.post("/create-users", async (req, res) => {
  await User.deleteMany({});

  const users = await User.insertMany([
    { name: "Alice", balance: 1000 },
    { name: "Bob", balance: 500 }
  ]);

  res.status(201).json({
    message: "Users created successfully",
    users
  });
});

// Transfer Money Endpoint
app.post("/transfer", async (req, res) => {
  const { fromUserId, toUserId, amount } = req.body;

  const sender = await User.findById(fromUserId);
  const receiver = await User.findById(toUserId);

  if (!sender || !receiver) {
    return res.status(404).json({ message: "Sender or receiver not found" });
  }

  if (sender.balance < amount) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  sender.balance -= amount;
  receiver.balance += amount;

  await sender.save();
  await receiver.save();

  res.status(200).json({
    message: `Transferred $${amount} from ${sender.name} to ${receiver.name}`,
    senderBalance: sender.balance,
    receiverBalance: receiver.balance
  });
});

// Start Server
app.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
