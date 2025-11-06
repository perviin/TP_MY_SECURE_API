import Character from "../models/Character.js";

export const getCharacters = async (req, res) => {
  const characters = await Character.find().populate("game");
  res.json(characters);
};

export const getCharacter = async (req, res) => {
  const character = await Character.findById(req.params.id).populate("game");
  if (!character) return res.status(404).json({ error: "Character not found" });
  res.json(character);
};

export const createCharacter = async (req, res) => {
  const character = new Character(req.body);
  await character.save();
  res.status(201).json(character);
};

export const updateCharacter = async (req, res) => {
  const character = await Character.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  if (!character) return res.status(404).json({ error: "Character not found" });
  res.json(character);
};

export const deleteCharacter = async (req, res) => {
  const character = await Character.findByIdAndDelete(req.params.id);
  if (!character) return res.status(404).json({ error: "Character not found" });
  res.status(204).end();
};