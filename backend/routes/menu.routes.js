const router = require("express").Router();
const ctrl = require("../controllers/menu.controller");

router.get("/", ctrl.getMenu);
router.get("/search", ctrl.searchMenu);
router.post("/", ctrl.createMenuItem);
router.put("/:id", ctrl.updateMenuItem);
router.delete("/:id", ctrl.deleteMenuItem);
router.patch("/:id/availability", ctrl.toggleAvailability);

module.exports = router;
