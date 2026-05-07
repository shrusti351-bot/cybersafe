const Tip = require('../models/Tip');

async function todayTip(req, res) {
  const { lang } = req.query;
  const filter = { isActive: true };
  if (lang) filter.language = lang;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Prefer a tip scheduled for today; else fall back to most recent active
  const scheduled = await Tip.findOne({
    ...filter,
    scheduledDate: { $gte: today, $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000) }
  }).sort({ scheduledDate: -1 });

  if (scheduled) return res.json({ tip: scheduled });

  const fallback = await Tip.findOne(filter).sort({ scheduledDate: -1, createdAt: -1 });
  return res.json({ tip: fallback });
}

module.exports = { todayTip };

