const express = require('express');
const { body } = require('express-validator');
const { validate } = require('../utils/validators');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const {
  listModules,
  getModule,
  createModule,
  updateModule,
  deleteModule
} = require('../controllers/modulesController');

const router = express.Router();

router.get('/', listModules);
router.get('/:id', getModule);

const moduleBody = [
  body('title').isString().notEmpty(),
  body('description').isString().notEmpty(),
  body('category')
    .isIn(['phishing', 'password', 'social-engineering', 'browsing', 'upi-fraud', 'identity-theft'])
    .withMessage('Invalid category'),
  body('difficulty').isIn(['beginner', 'intermediate', 'advanced']).withMessage('Invalid difficulty'),
  body('content').optional().isString(),
  body('videoUrl').optional().isString(),
  body('readTime').optional().isInt({ min: 0 }),
  body('tags').optional().isArray(),
  body('language').optional().isIn(['en', 'hi', 'kn'])
];

router.post('/', requireAuth, requireAdmin, moduleBody, validate, createModule);
router.put('/', (req, res) => res.status(405).json({ message: 'Method not allowed' }));
router.put('/:id', requireAuth, requireAdmin, moduleBody.map((v) => v.optional()), validate, updateModule);
router.delete('/:id', requireAuth, requireAdmin, deleteModule);

module.exports = router;

