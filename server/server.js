require("dotenv").config({ quiet: true });
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// Import connections and middleware
const connectDB = require("./src/config/db");
const globalErrorHandler = require("./src/middleware/globalErrorHandler");

// Import routes
const authRouter = require("./src/routes/authRouter");
const productRouter = require("./src/routes/productRouter");
const cartRouter = require("./src/routes/cartRouter");
const orderRouter = require("./src/routes/orderRouter");

// Initialize app
const app = express();
const PORT = process.env.PORT || 5000;

// ===== MIDDLEWARES =====
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// ===== DATABASE CONNECTION =====
connectDB();

// ===== HEALTH CHECK ROUTE =====
app.get("/", (req, res) => {
  res.json({ message: "🚀 Server is running with MongoDB" });
});

// ===== API ROUTES =====
app.use("/api/v1", authRouter);
app.use("/api/v1", productRouter);
app.use("/api/v1", cartRouter);
app.use("/api/v1", orderRouter);

// ===== GLOBAL ERROR HANDLER  =====
app.use(globalErrorHandler);

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`🌎 Server running on ${PORT}`);
});
