const { customAlphabet } = require('nanoid');

const nanoid = customAlphabet('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 10);

function generateReportId() {
  return `CSH-${nanoid()}`;
}

module.exports = { generateReportId };

