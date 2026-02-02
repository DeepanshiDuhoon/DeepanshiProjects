const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// CREATE ORDER (jab user order place kare)
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: "Order failed" });
  }
});

// GET ALL ORDERS
router.get("/", async (req, res) => {
  const orders = await Order.find().populate("items.menuItem");
  res.json(orders);
});

// GET SINGLE ORDER (for bill)
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.menuItem");

    res.json(order);
  } catch (err) {
    res.status(404).json({ message: "Order not found" });
  }
});

router.get("/", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Fetch failed" });
  }
});




module.exports = router;
