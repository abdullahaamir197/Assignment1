const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

async function register(req, res) {
  const { email, password, businessName } = req.body;
  if (!email || !password || !businessName) {
    return res.status(400).json({ message: 'email, password and businessName are required' });
  }
  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already in use' });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash, businessName });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, email: user.email, businessName: user.businessName } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'email and password required' });
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, email: user.email, businessName: user.businessName } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function me(req, res) {
  // req.user is set by auth middleware
  res.json({ user: req.user });
}

module.exports = { register, login, me };
