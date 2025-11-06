import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  rating: { type: Number, min: 0, max: 10, required: true },
  comment: { type: String },
  author: { type: String },
  game: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true },
});

export default mongoose.model("Review", reviewSchema);