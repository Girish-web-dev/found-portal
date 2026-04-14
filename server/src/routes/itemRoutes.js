import express from "express";
import {
  createFoundItem,
  createLostItem,
  deleteItem,
  getItemById,
  getItems,
  getMyItems,
  updateItemStatus,
} from "../controllers/itemController.js";
import { optionalAuth, protect } from "../middleware/authMiddleware.js";
import upload from "../utils/upload.js";

const router = express.Router();

router.get("/", getItems);
router.get("/mine", protect, getMyItems);
router.get("/:id", optionalAuth, getItemById);
router.post("/lost", protect, upload.single("image"), createLostItem);
router.post("/found", protect, upload.single("image"), createFoundItem);
router.patch("/:id/status", protect, updateItemStatus);
router.delete("/:id", protect, deleteItem);

export default router;
