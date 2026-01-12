// controllers/authController.js
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const { User } = require('../models');

exports.register = async (req, res) => {
  try {
    const { username, password, role = 'user' } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    if (!['admin', 'user'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username, password: hashedPassword, role });

    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Username already exists' });
    }
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Login biasa → TIDAK kirim API Key
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    const user = await User.findOne({ where: { username } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Hanya kirim role → TIDAK kirim API Key
    res.json({
      message: 'Login success',
      role: user.role
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Endpoint baru: generate API Key (user harus login dulu via UI)
// controllers/authController.js
exports.generateApiKey = async (req, res) => {
  try {
    const { username } = req.body; // ❗ Ambil username dari body

    if (!username) {
      return res.status(400).json({ error: 'Username diperlukan' });
    }

    // Generate API Key
    const randomPart = crypto.randomBytes(16).toString('hex');
    const apiKey = `sk-or-v1-${randomPart}`;

    // Cari user berdasarkan username
    const user = await User.findOne({ where: { username } });

    if (!user) {
      return res.status(404).json({ error: 'User tidak ditemukan' });
    }

    // Update API Key user
    await user.update({ api_key: apiKey });

    res.json({ api_key: apiKey });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal generate API Key' });
  }
};