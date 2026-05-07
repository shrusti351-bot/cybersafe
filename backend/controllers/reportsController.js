const path = require('path');
const { matchedData } = require('express-validator');
const Report = require('../models/Report');
const { generateReportId } = require('../utils/reportId');
const { sendReportConfirmation } = require('../utils/email');

function toPublicReport(report) {
  return {
    reportId: report.reportId,
    status: report.status,
    createdAt: report.createdAt
  };
}

async function createReport(req, res) {
  const data = matchedData(req, { locations: ['body'] });

  const reportId = generateReportId();
  const screenshotUrl = req.file
    ? `/uploads/${path.basename(req.file.path).replace(/\\/g, '/')}`
    : '';

  const report = await Report.create({
    reportId,
    reporterName: data.isAnonymous ? '' : (data.reporterName || ''),
    reporterEmail: data.isAnonymous ? '' : (data.reporterEmail || ''),
    isAnonymous: Boolean(data.isAnonymous),
    fraudType: data.fraudType,
    platform: data.platform,
    description: data.description,
    incidentDate: data.incidentDate ? new Date(data.incidentDate) : undefined,
    amountLost: Number(data.amountLost || 0),
    suspectContact: data.suspectContact || '',
    screenshotUrl
  });

  try {
    await sendReportConfirmation(report.reporterEmail, report.reportId);
  } catch (_) {
    // email is optional; never fail the report creation because of it
  }

  res.status(201).json({ report: { ...toPublicReport(report), screenshotUrl: report.screenshotUrl } });
}

async function listReports(req, res) {
  const { status } = req.query;
  const filter = {};
  if (status) filter.status = status;

  const reports = await Report.find(filter).sort({ createdAt: -1 }).limit(500);
  res.json({ reports });
}

async function getReportByReportId(req, res) {
  const report = await Report.findOne({ reportId: req.params.reportId });
  if (!report) return res.status(404).json({ message: 'Report not found' });
  res.json({ report: toPublicReport(report) });
}

async function updateReportStatus(req, res) {
  const data = matchedData(req, { locations: ['body'] });
  const report = await Report.findByIdAndUpdate(
    req.params.id,
    { status: data.status },
    { new: true }
  );
  if (!report) return res.status(404).json({ message: 'Report not found' });
  res.json({ report });
}

module.exports = { createReport, listReports, getReportByReportId, updateReportStatus };

