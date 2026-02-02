const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  orderNumber: String,
  customerName: String,

  items: [
    {
      name: String,      // Veg Burger
      quantity: Number,  // 2
      price: Number      // 120
    }
  ],

  totalAmount: Number,
  paymentStatus: String,
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
