const Alert = require('../models/Alert');

async function listAlerts(req, res) {
  const { lang } = req.query;
  const filter = { isActive: true };
  if (lang) filter.language = lang;

  const alerts = await Alert.find(filter).sort({ createdAt: -1 }).limit(20);
  res.json({ alerts });
}

module.exports = { listAlerts };

