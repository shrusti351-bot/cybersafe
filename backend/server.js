require('dotenv').config();

const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');

const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const moduleRoutes = require('./routes/moduleRoutes');
const scamRoutes = require('./routes/scamRoutes');
const reportRoutes = require('./routes/reportRoutes');
const tipRoutes = require('./routes/tipRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const alertsRoutes = require('./routes/alertsRoutes');

const app = express();

app.use(helmet());
app.use(morgan('dev'));

const corsOrigin = process.env.FRONTEND_ORIGIN || 'http://localhost:5500';
app.use(
  cors({
    origin: corsOrigin,
    credentials: true
  })
);

app.use(express.json({ limit: process.env.JSON_LIMIT || '1mb' }));
app.use(express.urlencoded({ extended: true, limit: process.env.JSON_LIMIT || '1mb' }));
app.use(cookieParser());

app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: Number(process.env.RATE_LIMIT_MAX) || 200,
    standardHeaders: true,
    legacyHeaders: false
  })
);

// static for uploaded screenshots
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/modules', moduleRoutes);
app.use('/api/scams', scamRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/tips', tipRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/alerts', alertsRoutes);

app.use(errorHandler);

const PORT = Number(process.env.PORT || 5000);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`[server] listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('[server] failed to start:', err?.message || err);
    process.exit(1);
  });

module.exports = app;

