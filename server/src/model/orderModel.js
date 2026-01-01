const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, default: 1 },
        price: { type: Number }, // store price at time of order
      },
    ],
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ["pending", "shipped", "delivered"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Static method: create order
orderSchema.statics.createOrder = async function (orderData) {
  return await this.create(orderData);
};

// Static method: find all orders by userId
orderSchema.statics.findOrdersByUser = async function (userId) {
  return await this.find({ userId }).populate("items.productId");
};

// Static method: find single order by ID
orderSchema.statics.findOrderById = async function (id) {
  return await this.findById(id).populate("items.productId");
};

const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
