const express = require('express');
const { body } = require('express-validator');
const { validate } = require('../utils/validators');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { listScams, featured, getScam, suggest, approve } = require('../controllers/scamsController');

const router = express.Router();

router.get('/', listScams);
router.get('/featured', featured);
router.get('/:id', getScam);

router.post(
  '/suggest',
  [
    body('title').isString().notEmpty(),
    body('type').isIn(['lottery', 'phishing', 'otp-fraud', 'job-scam', 'romance-scam', 'investment-scam', 'impersonation']),
    body('platform').isIn(['whatsapp', 'email', 'sms', 'phone-call', 'website', 'social-media']),
    body('exampleText').isString().notEmpty(),
    body('redFlags').optional().isArray(),
    body('howToIdentify').optional().isArray(),
    body('whatToDo').optional().isArray(),
    body('language').optional().isIn(['en', 'hi', 'kn'])
  ],
  validate,
  suggest
);

router.put(
  '/:id/approve',
  requireAuth,
  requireAdmin,
  [
    body('status').optional().isIn(['pending', 'approved', 'rejected']),
    body('isFeatured').optional().isBoolean()
  ],
  validate,
  approve
);

module.exports = router;

