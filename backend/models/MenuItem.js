const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
    },

    category: {
      type: String,
      required: true,
      enum: ["Appetizer", "Main Course", "Dessert", "Beverage"],
    },

    price: {
      type: Number,
      required: true,
    },

    ingredients: [String],

    isAvailable: {
      type: Boolean,
      default: true,
    },
    stock: {
  type: Number,
  default: 50
}
,

    preparationTime: Number,
    imageUrl: String,
  },
  { timestamps: true }
);

menuItemSchema.index({ name: "text", ingredients: "text" });

module.exports = mongoose.model("MenuItem", menuItemSchema);
