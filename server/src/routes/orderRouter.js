const express = require("express");
const orderRouter = express.Router();
const isAuth = require("../middleware/authMiddleware");
const {
  placeOrder,
  getOrders,
  getOrderById,
} = require("../controller/orderController");

// All order routes need authentication
orderRouter.post("/orders", isAuth, placeOrder); // Place new order
orderRouter.get("/orders", isAuth, getOrders); // Get all user's orders
orderRouter.get("/orders/:orderId", isAuth, getOrderById); // Get single order

module.exports = orderRouter;
