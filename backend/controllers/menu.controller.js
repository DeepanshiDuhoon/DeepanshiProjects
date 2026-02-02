const MenuItem = require("../models/MenuItem");

// GET MENU (filter + pagination)
exports.getMenu = async (req, res, next) => {
  try {
    const { category, isAvailable, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (isAvailable !== undefined) filter.isAvailable = isAvailable;

    const items = await MenuItem.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(items);
  } catch (err) {
    next(err);
  }
};

// SEARCH MENU (debounce ready)
exports.searchMenu = async (req, res, next) => {
  try {
    const q = req.query.q || "";

    if (!q) return res.json([]);

    const items = await MenuItem.find({
      $text: { $search: q },
    });

    res.json(items);
  } catch (err) {
    next(err);
  }
};

// CREATE MENU
exports.createMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

// UPDATE MENU
exports.updateMenuItem = async (req, res, next) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!item) return res.status(404).json({ message: "Item not found" });

    res.json(item);
  } catch (err) {
    next(err);
  }
};

// DELETE MENU
exports.deleteMenuItem = async (req, res, next) => {
  try {
    await MenuItem.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    next(err);
  }
};

// TOGGLE AVAILABILITY (Optimistic UI support)
exports.toggleAvailability = async (req, res, next) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.isAvailable = !item.isAvailable;
    await item.save();

    res.json(item);
  } catch (err) {
    next(err);
  }
};
