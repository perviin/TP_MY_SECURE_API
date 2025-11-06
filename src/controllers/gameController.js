import Game from "../models/Game.js";

export const getGames = async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limit = Math.min(100, Number(req.query.limit || 10));
  const offset = (page - 1) * limit;
  const query = req.query.q ? { title: new RegExp(req.query.q, "i") } : {};
  const total = await Game.countDocuments(query);
  const data = await Game.find(query).skip(offset).limit(limit);
  res.json({ page, limit, total, data });
};

export const getGame = async (req, res) => {
  const game = await Game.findById(req.params.id);
  if (!game) return res.status(404).json({ error: "Game not found" });
  res.json(game);
};

export const createGame = async (req, res) => {
  const game = new Game(req.body);
  await game.save();
  res.status(201).json(game);
};

export const updateGame = async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!game) return res.status(404).json({ error: "Game not found" });
  res.json(game);
};

export const deleteGame = async (req, res) => {
  const game = await Game.findByIdAndDelete(req.params.id);
  if (!game) return res.status(404).json({ error: "Game not found" });
  res.status(204).end();
};