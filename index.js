require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/store")
  .then(() => console.log("✅ Connected to MongoDB (store database)"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const productsRouter = require("./routes/products");
const authRouter = require("./routes/auth");

app.use("/api/products", productsRouter);
app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.json({
    message: "Store API",
    endpoints: {
      products: "/api/products",
      auth: "/api/auth",
    },
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
