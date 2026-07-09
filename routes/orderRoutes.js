const express = require("express");
const {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
} = require("../controllers/orderController");
const {
  validateRequest,
  orderValidationRules,
  orderStatusValidationRules,
} = require("../middleware/validators");

const router = express.Router();

router.route("/").get(getOrders).post(orderValidationRules, validateRequest, createOrder);

router.route("/:id").get(getOrder);

router
  .route("/:id/status")
  .patch(orderStatusValidationRules, validateRequest, updateOrderStatus);

module.exports = router;
