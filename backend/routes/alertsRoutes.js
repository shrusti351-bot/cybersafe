const express = require('express');
const { listAlerts } = require('../controllers/alertsController');

const router = express.Router();

router.get('/', listAlerts);

module.exports = router;

