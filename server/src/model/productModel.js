const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    imageUrl: { type: String },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

// Static method: create product
productSchema.statics.createProduct = async function (productData) {
  return await this.create(productData);
};

// Static method: find all
productSchema.statics.findAllProducts = async function () {
  return await this.find();
};

// Static method: find by ID
productSchema.statics.findProductbyID = async function (id) {
  return await this.findById(id);
};

// Static method: update product
productSchema.statics.updateProduct = async function (id, updateData) {
  return await this.findByIdAndUpdate(id, updateData, { new: true });
};

// Static method: delete product
productSchema.statics.deleteProduct = async function (id) {
  return await this.findByIdAndDelete(id);
};

const Product = mongoose.model("Product", productSchema);
module.exports = Product;
