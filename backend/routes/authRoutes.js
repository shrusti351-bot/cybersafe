const express = require('express');
const { body } = require('express-validator');
const { validate } = require('../utils/validators');
const { requireAuth } = require('../middleware/authMiddleware');
const { register, login, me, logout } = require('../controllers/authController');

const router = express.Router();

router.post(
  '/register',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters')
  ],
  validate,
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isString().notEmpty().withMessage('Password required')
  ],
  validate,
  login
);

router.get('/me', requireAuth, me);
router.post('/logout', logout);

module.exports = router;

