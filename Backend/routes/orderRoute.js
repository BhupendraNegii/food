import express from "express";
import {
  placeOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/orderController.js";

const orderRouter = express.Router();

// ✅ For users
orderRouter.post("/place", placeOrder);
orderRouter.get("/user/:userId", getUserOrders);

// ✅ For admin
orderRouter.get("/all", getAllOrders);
orderRouter.post("/update", updateOrderStatus);

export default orderRouter;
