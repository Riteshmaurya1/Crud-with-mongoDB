const Product = require("../model/productModel");

const createProduct = async (req, res, next) => {
  try {
    const { title, price, description, imageUrl } = req.body;

    if (!title || !price) {
      const error = new Error("Title and price required");
      error.statusCode = 400;
      return next(error);
    }

    const product = await Product.createProduct({
      title,
      price,
      description,
      imageUrl,
      userId: req.user.id,
    });

    res.status(201).json({
      message: "Product created",
      product,
    });
  } catch (err) {
    next(err);
  }
};

const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.findAllProducts();
    res.status(200).json({ products });
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findProductbyID(req.params.id);
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json({ product });
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.updateProduct(req.params.id, req.body);
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json({ message: "Product updated", product });
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.deleteProduct(req.params.id);
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      return next(error);
    }
    res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
