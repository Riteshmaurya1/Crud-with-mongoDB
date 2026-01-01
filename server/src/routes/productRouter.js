const express = require("express");
const productRouter = express.Router();
const isAuth = require("../middleware/authMiddleware");
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controller/productController");

// Public routes
productRouter.get("/products", getAllProducts);
productRouter.get("/products/:id", getProductById);

// isAuthed routes (require auth)
productRouter.post("/products", isAuth, createProduct);
productRouter.put("/products/:id", isAuth, updateProduct);
productRouter.delete("/products/:id", isAuth, deleteProduct);

module.exports = productRouter;
