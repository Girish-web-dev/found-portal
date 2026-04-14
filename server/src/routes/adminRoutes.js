import express from "express";
import {
  deleteAdminItem,
  getAdminOverview,
  verifyItem,
} from "../controllers/adminController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect, adminOnly);

router.get("/overview", getAdminOverview);
router.delete("/items/:id", deleteAdminItem);
router.patch("/items/:id/verify", verifyItem);

export default router;
