import express from "express";
import {
  getGames,
  getGame,
  createGame,
  updateGame,
  deleteGame,
} from "../controllers/gameController.js";
import { auth } from "../middlewares/auth.js";
import { requireRole } from "../middlewares/roles.js";

const router = express.Router();

router.get("/", getGames);
router.get("/:id", getGame);
router.post("/", auth, createGame);
router.put("/:id", auth, updateGame);
router.delete("/:id", auth, requireRole("admin"), deleteGame);

export default router;