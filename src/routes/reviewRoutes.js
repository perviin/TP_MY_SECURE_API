import express from "express";
import {
  getReviews,
  getReview,
  createReview,
  updateReview,
  deleteReview,
} from "../controllers/reviewController.js";
import { auth } from "../middlewares/auth.js";
import { requireRole } from "../middlewares/roles.js";

const router = express.Router();

router.get("/", getReviews);
router.get("/:id", getReview);
router.post("/", auth, createReview);
router.put("/:id", auth, updateReview);
router.delete("/:id", auth, requireRole("admin"), deleteReview);

export default router;