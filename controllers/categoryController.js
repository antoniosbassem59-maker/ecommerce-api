const Category = require("../models/Category");
const AppError = require("../utils/AppError");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");

// @desc    Get all categories
// @route   GET /api/categories
exports.getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ createdAt: -1 });
  sendResponse(res, 200, "Categories fetched successfully", categories);
});

// @desc    Get single category by id
// @route   GET /api/categories/:id
exports.getCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findById(req.params.id);

  if (!category) {
    return next(new AppError(`Category not found with id of ${req.params.id}`, 404));
  }

  sendResponse(res, 200, "Category fetched successfully", category);
});

// @desc    Create a new category
// @route   POST /api/categories
exports.createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(req.body);
  sendResponse(res, 201, "Category created successfully", category);
});

// @desc    Update a category
// @route   PUT /api/categories/:id
exports.updateCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!category) {
    return next(new AppError(`Category not found with id of ${req.params.id}`, 404));
  }

  sendResponse(res, 200, "Category updated successfully", category);
});

// @desc    Delete a category
// @route   DELETE /api/categories/:id
exports.deleteCategory = asyncHandler(async (req, res, next) => {
  const category = await Category.findByIdAndDelete(req.params.id);

  if (!category) {
    return next(new AppError(`Category not found with id of ${req.params.id}`, 404));
  }

  sendResponse(res, 200, "Category deleted successfully", category);
});
