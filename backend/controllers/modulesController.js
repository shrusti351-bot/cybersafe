const { matchedData } = require('express-validator');
const LearningModule = require('../models/LearningModule');

async function listModules(req, res) {
  const { category, difficulty, lang } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (difficulty) filter.difficulty = difficulty;
  if (lang) filter.language = lang;

  const modules = await LearningModule.find(filter).sort({ createdAt: -1 });
  res.json({ modules });
}

async function getModule(req, res) {
  const mod = await LearningModule.findById(req.params.id);
  if (!mod) return res.status(404).json({ message: 'Module not found' });
  res.json({ module: mod });
}

async function createModule(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const mod = await LearningModule.create({
    ...data,
    language: data.language || 'en'
  });
  res.status(201).json({ module: mod });
}

async function updateModule(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const mod = await LearningModule.findByIdAndUpdate(req.params.id, data, { new: true });
  if (!mod) return res.status(404).json({ message: 'Module not found' });
  res.json({ module: mod });
}

async function deleteModule(req, res) {
  const mod = await LearningModule.findByIdAndDelete(req.params.id);
  if (!mod) return res.status(404).json({ message: 'Module not found' });
  res.json({ ok: true });
}

module.exports = { listModules, getModule, createModule, updateModule, deleteModule };

