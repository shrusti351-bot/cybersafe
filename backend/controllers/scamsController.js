const { matchedData } = require('express-validator');
const ScamExample = require('../models/ScamExample');

async function listScams(req, res) {
  const { type, platform, lang, status } = req.query;
  const filter = {};
  if (type) filter.type = type;
  if (platform) filter.platform = platform;
  if (lang) filter.language = lang;
  if (status) filter.status = status;
  else filter.status = 'approved';

  const scams = await ScamExample.find(filter).sort({ createdAt: -1 });
  res.json({ scams });
}

async function featured(req, res) {
  const { lang } = req.query;
  const filter = { isFeatured: true, status: 'approved' };
  if (lang) filter.language = lang;
  const scam = await ScamExample.findOne(filter).sort({ createdAt: -1 });
  res.json({ scam });
}

async function getScam(req, res) {
  const scam = await ScamExample.findById(req.params.id);
  if (!scam) return res.status(404).json({ message: 'Scam not found' });
  if (scam.status !== 'approved') return res.status(404).json({ message: 'Scam not found' });
  res.json({ scam });
}

async function suggest(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const scam = await ScamExample.create({
    ...data,
    status: 'pending',
    isFeatured: false,
    language: data.language || 'en'
  });
  res.status(201).json({ scam });
}

async function approve(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const scam = await ScamExample.findById(req.params.id);
  if (!scam) return res.status(404).json({ message: 'Scam not found' });

  scam.status = data.status || 'approved';
  scam.approvedBy = req.user._id;
  if (typeof data.isFeatured === 'boolean') scam.isFeatured = data.isFeatured;
  await scam.save();

  res.json({ scam });
}

module.exports = { listScams, featured, getScam, suggest, approve };

