import mongoose from "mongoose";

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  genre: { type: String, required: true },
  platform: { type: String, required: true },
  releaseDate: { type: Date },
  developer: { type: String },
});

export default mongoose.model("Game", gameSchema);