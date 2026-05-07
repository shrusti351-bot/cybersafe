const express = require('express');
const path = require('path');
const multer = require('multer');
const { body } = require('express-validator');
const { validate } = require('../utils/validators');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const {
  createReport,
  listReports,
  getReportByReportId,
  updateReportStatus
} = require('../controllers/reportsController');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', 'uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeBase = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname || '').toLowerCase();
    cb(null, `${safeBase}${ext}`);
  }
});

const maxBytes = Number(process.env.UPLOAD_MAX_BYTES || 5 * 1024 * 1024);

const upload = multer({
  storage,
  limits: { fileSize: maxBytes },
  fileFilter: (req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.mimetype);
    if (!ok) return cb(new Error('Only image uploads are allowed'));
    cb(null, true);
  }
});

router.post(
  '/',
  upload.single('screenshot'),
  [
    body('isAnonymous').optional().isBoolean(),
    body('reporterName').optional().isString(),
    body('reporterEmail').optional().isEmail().withMessage('Invalid email'),
    body('fraudType').isString().notEmpty(),
    body('platform').isString().notEmpty(),
    body('description').isString().isLength({ min: 10 }).withMessage('Description too short'),
    body('incidentDate').optional().isISO8601(),
    body('amountLost').optional().isFloat({ min: 0 }),
    body('suspectContact').optional().isString()
  ],
  validate,
  createReport
);

router.get('/', requireAuth, requireAdmin, listReports);
router.get('/:reportId', getReportByReportId);

router.put(
  '/:id/status',
  requireAuth,
  requireAdmin,
  [body('status').isIn(['new', 'under-review', 'resolved'])],
  validate,
  updateReportStatus
);

module.exports = router;

