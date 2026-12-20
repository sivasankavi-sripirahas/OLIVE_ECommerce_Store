
import express from "express";

import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Create Order (Logged-in User)
router.post("/", protect, createOrder);

// Get My Orders (Logged-in User)
router.get("/myorders", protect, getMyOrders);

// Get All Orders (Admin Only)
router.get("/", protect, adminOnly, getAllOrders);

// Update Order Status (Admin Only)
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

export default router;
