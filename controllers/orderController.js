const Order = require("../models/Order");
const Product = require("../models/Product");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");

// @desc    Create a new order (checkout)
// @route   POST /api/orders
// @body    { items: [{ product, quantity }], shippingAddress }
//
// NOTE: This project does not persist a separate "Cart" collection.
// The request body itself represents the customer's cart at checkout
// time: an array of { product, quantity } pairs. This endpoint re-checks
// that cart against the live database before creating the order.
exports.createOrder = asyncHandler(async (req, res, next) => {
  const { items, shippingAddress } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    return next(new AppError("Cart is empty. Add items before checking out.", 400));
  }

  const orderItems = [];
  let totalPrice = 0;
  const productsToUpdate = [];

  for (const cartItem of items) {
    const product = await Product.findById(cartItem.product);

    if (!product) {
      return next(new AppError(`Product not found with id of ${cartItem.product}`, 404));
    }

    if (product.stock < cartItem.quantity) {
      return next(
        new AppError(
          `Insufficient stock for "${product.name}". Available: ${product.stock}, requested: ${cartItem.quantity}`,
          400
        )
      );
    }

    // Snapshot name/price at the time of purchase so later product edits
    // don't retroactively change historical orders.
    orderItems.push({
      product: product._id,
      name: product.name,
      price: product.price,
      quantity: cartItem.quantity,
    });

    totalPrice += product.price * cartItem.quantity;

    product.stock -= cartItem.quantity;
    productsToUpdate.push(product);
  }

  const orderNumber = `ORD-${Date.now()}`;

  const order = await Order.create({
    orderNumber,
    items: orderItems,
    totalPrice,
    shippingAddress,
  });

  // Reduce stock only after the order document is successfully created.
  await Promise.all(productsToUpdate.map((product) => product.save()));

  // "Clear the cart": since the cart is the request body itself and isn't
  // persisted server-side, there is nothing further to clear here — the
  // client is responsible for emptying its local/session cart on success.

  sendResponse(res, 201, "Order placed successfully", order);
});

// @desc    Get all orders
// @route   GET /api/orders
exports.getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  sendResponse(res, 200, "Orders fetched successfully", orders);
});

// @desc    Get a single order by id
// @route   GET /api/orders/:id
exports.getOrder = asyncHandler(async (req, res, next) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new AppError(`Order not found with id of ${req.params.id}`, 404));
  }

  sendResponse(res, 200, "Order fetched successfully", order);
});

// @desc    Update order status
// @route   PATCH /api/orders/:id/status
exports.updateOrderStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;
  const validStatuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

  if (!validStatuses.includes(status)) {
    return next(
      new AppError(`Status must be one of: ${validStatuses.join(", ")}`, 400)
    );
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    return next(new AppError(`Order not found with id of ${req.params.id}`, 404));
  }

  sendResponse(res, 200, "Order status updated successfully", order);
});
