require("dotenv").config();
const mongoose = require("mongoose");
const MenuItem = require("./models/MenuItem");
const Order = require("./models/Order");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
};

const seedData = async () => {
  try {
    await connectDB();

    // ❌ Purana data delete
    await MenuItem.deleteMany();
    await Order.deleteMany();

    // ✅ MENU ITEMS (VALID CATEGORIES ONLY)
    const menuItems = await MenuItem.insertMany([
      // Appetizer
      { name: "Veg Burger", category: "Appetizer", price: 120 },
      { name: "French Fries", category: "Appetizer", price: 100 },
      { name: "Paneer Tikka", category: "Appetizer", price: 220 },
      { name: "Spring Roll", category: "Appetizer", price: 150 },

      // Main Course
      { name: "Veg Biryani", category: "Main Course", price: 210 },
      { name: "Chicken Biryani", category: "Main Course", price: 260 },
      { name: "Butter Chicken", category: "Main Course", price: 320 },
      { name: "Paneer Butter Masala", category: "Main Course", price: 290 },
      { name: "Dal Makhani", category: "Main Course", price: 240 },
      { name: "Tandoori Roti", category: "Main Course", price: 25 },

      // Dessert
      { name: "Gulab Jamun", category: "Dessert", price: 90 },
      { name: "Chocolate Brownie", category: "Dessert", price: 150 },
      { name: "Ice Cream Vanilla", category: "Dessert", price: 80 },

      // Beverage
      { name: "Cold Coffee", category: "Beverage", price: 120 },
      { name: "Masala Chai", category: "Beverage", price: 40 },
      { name: "Green Tea", category: "Beverage", price: 50 },
      { name: "Lemon Soda", category: "Beverage", price: 70 },
      { name: "Coke", category: "Beverage", price: 60 }
    ]);

    // ✅ ORDERS
    await Order.insertMany([
      {
        orderNumber: "ORD-101",
        items: [
          { menuItem: menuItems[0]._id, quantity: 2, price: 120 }
        ],
        totalAmount: 240,
        status: "Pending",
        customerName: "Rahul",
        tableNumber: 2,
      },
      {
        orderNumber: "ORD-102",
        items: [
          { menuItem: menuItems[4]._id, quantity: 1, price: 210 }
        ],
        totalAmount: 210,
        status: "Preparing",
        customerName: "Neha",
        tableNumber: 4,
      }
    ]);

    console.log("✅ Seed data inserted successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Seed Error:", error.message);
    process.exit(1);
  }
};

seedData();
