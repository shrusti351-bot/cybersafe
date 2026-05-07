const Report = require('../models/Report');
const ScamExample = require('../models/ScamExample');

async function stats(req, res) {
  const totalReports = await Report.countDocuments();

  let trending = await Report.aggregate([
    { $group: { _id: '$fraudType', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);

  // Fallback for fresh deployments where reports are not filed yet.
  // This keeps the fraud trend chart populated using approved scam examples.
  if (!trending.length) {
    trending = await ScamExample.aggregate([
      { $match: { status: 'approved' } },
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
  }

  const pendingScamSuggestions = await ScamExample.countDocuments({ status: 'pending' });

  res.json({
    stats: {
      totalReports,
      trendingFraudTypes: trending.map((t) => ({ fraudType: t._id, count: t.count })),
      pendingScamSuggestions
    }
  });
}

module.exports = { stats };

