
import express from "express";

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
} from "../controllers/productController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Get All Products (Public)
router.get("/", getProducts);

// Get Single Product (Public)
router.get("/:id", getProductById);

// Add or Update Product Review (Logged-in Users)
router.post("/:id/reviews", protect, addProductReview);

// Create Product (Admin Only)
router.post("/", protect, adminOnly, createProduct);

// Update Product (Admin Only)
router.put("/:id", protect, adminOnly, updateProduct);

// Delete Product (Admin Only)
router.delete("/:id", protect, adminOnly, deleteProduct);

export default router;
