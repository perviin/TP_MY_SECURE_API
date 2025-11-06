import mongoose from "mongoose";

const characterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String },
  abilities: [String],
  game: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true },
});

export default mongoose.model("Character", characterSchema);