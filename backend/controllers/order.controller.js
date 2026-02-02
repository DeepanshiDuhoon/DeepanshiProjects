const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");

/**
 * CREATE ORDER
 * POST /api/orders
 */
exports.createOrder = async (req, res) => {
  try {
    const { items, customerName, tableNumber } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    let totalAmount = 0;
    const finalItems = [];

    // 🔁 Calculate price from DB (secure)
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItem);

      if (!menuItem) {
        return res.status(404).json({ message: "Menu item not found" });
      }

      const itemTotal = menuItem.price * item.quantity;
      totalAmount += itemTotal;

      finalItems.push({
        menuItem: menuItem._id,
        quantity: item.quantity,
        price: menuItem.price,
      });
    }

    // 🔥 Create Order
    const order = await Order.create({
      orderNumber: "ORD-" + Date.now(),
      items: finalItems,
      totalAmount,
      customerName: customerName || "Walk-in Customer",
      tableNumber: tableNumber || 1,
      paymentStatus: "PAID",
    });

    // ✅ EXACT RESPONSE FRONTEND NEEDS
    res.status(201).json({
      _id: order._id,
      orderNumber: order.orderNumber,
      items: order.items,
      totalAmount: order.totalAmount,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET SINGLE ORDER (BILL)
 * GET /api/orders/:id
 */
exports.getSingleOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("items.menuItem");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
