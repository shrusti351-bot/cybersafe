const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { matchedData } = require('express-validator');
const User = require('../models/User');

function setAuthCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie('token', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

function signToken(user) {
  return jwt.sign(
    { sub: user._id.toString(), role: user.role, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

async function register(req, res) {
  const data = matchedData(req);
  const email = data.email.toLowerCase().trim();
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ message: 'Email already registered' });

  const passwordHash = await bcrypt.hash(data.password, 12);
  const user = await User.create({ email, passwordHash, role: 'user' });
  const token = signToken(user);
  setAuthCookie(res, token);

  res.status(201).json({
    user: { id: user._id, email: user.email, role: user.role, language: user.language },
    token
  });
}

async function login(req, res) {
  const data = matchedData(req);
  const email = data.email.toLowerCase().trim();

  const user = await User.findOne({ email }).select('+passwordHash email role language');
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(data.password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = signToken(user);
  setAuthCookie(res, token);

  res.json({
    user: { id: user._id, email: user.email, role: user.role, language: user.language },
    token
  });
}

async function me(req, res) {
  res.json({
    user: { id: req.user._id, email: req.user.email, role: req.user.role, language: req.user.language }
  });
}

async function logout(req, res) {
  res.clearCookie('token');
  res.json({ ok: true });
}

module.exports = { register, login, me, logout };

