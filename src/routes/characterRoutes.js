import express from "express";
import {
  getCharacters,
  getCharacter,
  createCharacter,
  updateCharacter,
  deleteCharacter,
} from "../controllers/characterController.js";
import { auth } from "../middlewares/auth.js";
import { requireRole } from "../middlewares/roles.js";

const router = express.Router();

router.get("/", getCharacters);
router.get("/:id", getCharacter);
router.post("/", auth, createCharacter);
router.put("/:id", auth, updateCharacter);
router.delete("/:id", auth, requireRole("admin"), deleteCharacter);

export default router;