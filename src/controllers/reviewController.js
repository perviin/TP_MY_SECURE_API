import Review from "../models/Review.js";

export const getReviews = async (req, res) => {
  const reviews = await Review.find().populate("game");
  res.json(reviews);
};

export const getReview = async (req, res) => {
  const review = await Review.findById(req.params.id).populate("game");
  if (!review) return res.status(404).json({ error: "Review not found" });
  res.json(review);
};

export const createReview = async (req, res) => {
  const review = new Review(req.body);
  await review.save();
  res.status(201).json(review);
};

export const updateReview = async (req, res) => {
  const review = await Review.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!review) return res.status(404).json({ error: "Review not found" });
  res.json(review);
};

export const deleteReview = async (req, res) => {
  const review = await Review.findByIdAndDelete(req.params.id);
  if (!review) return res.status(404).json({ error: "Review not found" });
  res.status(204).end();
};