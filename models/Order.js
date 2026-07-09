const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: [true, "Order item must reference a product"],
    },
    name: {
      type: String,
      required: [true, "Order item name is required"],
    },
    price: {
      type: Number,
      required: [true, "Order item price is required"],
      min: [0, "Price cannot be negative"],
    },
    quantity: {
      type: Number,
      required: [true, "Order item quantity is required"],
      min: [1, "Quantity must be at least 1"],
    },
  },
  { _id: false }
);

const shippingAddressSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: [true, "Shipping full name is required"] },
    address: { type: String, required: [true, "Shipping address is required"] },
    city: { type: String, required: [true, "Shipping city is required"] },
    postalCode: { type: String, required: [true, "Shipping postal code is required"] },
    country: { type: String, required: [true, "Shipping country is required"] },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },
    items: {
      type: [orderItemSchema],
      validate: {
        validator: (val) => Array.isArray(val) && val.length > 0,
        message: "Order must include at least one item",
      },
    },
    totalPrice: {
      type: Number,
      required: [true, "Order total price is required"],
      min: [0, "Total price cannot be negative"],
    },
    status: {
      type: String,
      enum: {
        values: ["pending", "processing", "shipped", "delivered", "cancelled"],
        message: "Status must be one of: pending, processing, shipped, delivered, cancelled",
      },
      default: "pending",
    },
    shippingAddress: {
      type: shippingAddressSchema,
      required: [true, "Shipping address is required"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
