const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    age: { type: Number },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    cart: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        quantity: { type: Number, default: 1 },
      },
    ],
  },
  { timestamps: true }
);

// Static method: create user
userSchema.statics.createUser = async function (userData) {
  return await this.create(userData);
};

// Static method: find by ID
userSchema.statics.findUserbyID = async function (id) {
  return await this.findById(id);
};

const User = mongoose.model("User", userSchema);
module.exports = User;
