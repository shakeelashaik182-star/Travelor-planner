import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();

app.use(cors());
app.use(express.json());

/* ✅ CONNECT MONGODB */
mongoose.connect("mongodb://127.0.0.1:27017/travel")
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log(err));

/* ✅ MODELS */
const User = mongoose.model("User", {
  username: String,
  email: String,
  password: String
});

const Plan = mongoose.model("Plan", {
  userId: String,
  destination: String,
  startDate: String,
  endDate: String,
  budget: String
});

/* ✅ REGISTER */
app.post("/api/register", async (req, res) => {
  await User.create(req.body);
  res.json({ message: "Registered" });
});

/* ✅ LOGIN */
app.post("/api/login", async (req, res) => {
  const user = await User.findOne(req.body);

  if (!user) return res.status(400).json({ message: "Invalid login" });

  res.json({
    message: "Login success",
    userId: user._id,
    username: user.username
  });
});

/* ✅ ADD PLAN */
app.post("/api/addPlan", async (req, res) => {
  console.log("Incoming plan:", req.body);

  await Plan.create(req.body);

  console.log("Saved to MongoDB");

  res.json({ message: "Plan added" });
});

/* ✅ GET PLANS */
app.get("/api/plans/:userId", async (req, res) => {
  const data = await Plan.find({ userId: req.params.userId });
  res.json(data);
});

/* ✅ DELETE */
app.delete("/api/delete/:id", async (req, res) => {
  await Plan.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

/* ✅ SERVER */
app.listen(5000, () => {
  console.log("🚀 Server running at http://127.0.0.1:5000");
});