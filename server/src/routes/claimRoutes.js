import express from "express";
import {
  createClaim,
  getClaimsForMyItems,
  getMyClaims,
  reviewClaim,
} from "../controllers/claimController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/mine", getMyClaims);
router.get("/requests", getClaimsForMyItems);
router.post("/", createClaim);
router.patch("/:id/review", reviewClaim);

export default router;
