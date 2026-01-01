const User = require("../model/userModel");
const Order = require("../model/orderModel");

// ===== PLACE ORDER =====
// When user clicks "Order" button:
// 1. Get user's cart items
// 2. Create an Order document with those items
// 3. Clear the user's cart
// 4. Return success

const placeOrder = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // 1) Find user
    const user = await User.findById(userId).populate("cart.productId");
    if (!user) {
      const error = new Error("User not found");
      error.statusCode = 404;
      return next(error);
    }

    // 2) Check if cart is empty
    if (!user.cart || user.cart.length === 0) {
      const error = new Error("Cart is empty");
      error.statusCode = 400;
      return next(error);
    }

    // 3) Calculate total price and format items for order
    let totalPrice = 0;
    const orderItems = user.cart.map((item) => {
      const itemTotal = item.productId.price * item.quantity;
      totalPrice += itemTotal;

      return {
        productId: item.productId._id,
        quantity: item.quantity,
        price: item.productId.price,
      };
    });

    // 4) Create order with cart items and userId
    const order = await Order.createOrder({
      userId,
      items: orderItems,
      totalPrice,
    });

    // 5) Clear the cart (IMPORTANT: set to empty array)
    user.cart = [];
    await user.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
      totalPrice,
    });
  } catch (err) {
    next(err);
  }
};

// ===== GET ALL ORDERS OF USER =====
// Retrieve all orders for the logged-in user

const getOrders = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Find all orders where userId matches
    const orders = await Order.findOrdersByUser(userId);

    if (!orders || orders.length === 0) {
      return res.status(200).json({
        message: "No orders found",
        orders: [],
      });
    }

    // Console log for debugging (as per requirement)
    console.log(`Orders for user ${userId}:`, orders);

    res.status(200).json({
      message: "Orders retrieved successfully",
      totalOrders: orders.length,
      orders,
    });
  } catch (err) {
    next(err);
  }
};

// ===== GET SINGLE ORDER =====
// Retrieve a specific order by ID

const getOrderById = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.id;

    const order = await Order.findOrderById(orderId);

    if (!order) {
      const error = new Error("Order not found");
      error.statusCode = 404;
      return next(error);
    }

    // Make sure order belongs to user
    if (order.userId.toString() !== userId) {
      const error = new Error("Not authorized to view this order");
      error.statusCode = 403;
      return next(error);
    }

    res.status(200).json({
      message: "Order retrieved",
      order,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  placeOrder,
  getOrders,
  getOrderById,
};
