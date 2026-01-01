const User = require("../model/userModel");
const Product = require("../model/productModel");

// Add to cart
const addToCart = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    const user = await User.findUserbyID(userId);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    const product = await Product.findProductbyID(productId);
    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      return next(error);
    }

    // check if product already in cart
    const existingItem = user.cart.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      user.cart.push({ productId, quantity: quantity || 1 });
    }

    await user.save();

    res.status(200).json({
      message: "Added to cart",
      cart: user.cart,
    });
  } catch (err) {
    next(err);
  }
};

// Get cart items
const getCart = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Use findById directly instead of custom static method
    const user = await User.findById(userId).populate("cart.productId");

    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    res.status(200).json({
      cart: user.cart,
    });
  } catch (err) {
    next(err);
  }
};

// Delete from cart (THE KEY FUNCTION)
const deleteCartItem = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { productId } = req.params;

    const user = await User.findUserbyID(userId);
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    // HINT: Create new array WITHOUT the deleted product
    const newCart = user.cart.filter(
      (item) => item.productId.toString() !== productId
    );

    user.cart = newCart;
    await user.save();

    res.status(200).json({
      message: "Item removed from cart",
      cart: user.cart,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  addToCart,
  getCart,
  deleteCartItem,
};
