const express = require('express');
const { todayTip } = require('../controllers/tipsController');

const router = express.Router();

router.get('/today', todayTip);

module.exports = router;

