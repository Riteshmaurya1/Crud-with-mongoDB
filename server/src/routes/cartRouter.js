const express = require("express");
const cartRouter = express.Router();
const isAuth = require("../middleware/authMiddleware");
const {
  addToCart,
  getCart,
  deleteCartItem,
} = require("../controller/cartController");

// All cart routes need authentication
cartRouter.post("/cart", isAuth, addToCart);
cartRouter.get("/cart", isAuth, getCart);
cartRouter.delete("/cart/:productId", isAuth, deleteCartItem);

module.exports = cartRouter;
