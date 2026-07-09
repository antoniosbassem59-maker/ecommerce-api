const { body, validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

/**
 * Runs after the express-validator rule chains below. If any rule failed,
 * forwards a single formatted 400 AppError instead of letting the request
 * continue to the controller.
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors
      .array()
      .map((e) => e.msg)
      .join(", ");
    return next(new AppError(message, 400));
  }
  next();
};

const orderValidationRules = [
  body("items")
    .isArray({ min: 1 })
    .withMessage("Order must include at least one item"),
  body("items.*.product").notEmpty().withMessage("Each item requires a product id"),
  body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Each item quantity must be a positive integer"),
  body("shippingAddress.fullName").notEmpty().withMessage("Shipping full name is required"),
  body("shippingAddress.address").notEmpty().withMessage("Shipping address is required"),
  body("shippingAddress.city").notEmpty().withMessage("Shipping city is required"),
  body("shippingAddress.postalCode").notEmpty().withMessage("Shipping postal code is required"),
  body("shippingAddress.country").notEmpty().withMessage("Shipping country is required"),
];

const orderStatusValidationRules = [
  body("status")
    .isIn(["pending", "processing", "shipped", "delivered", "cancelled"])
    .withMessage("Status must be one of: pending, processing, shipped, delivered, cancelled"),
];

module.exports = {
  validateRequest,
  orderValidationRules,
  orderStatusValidationRules,
};
