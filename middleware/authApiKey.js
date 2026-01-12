// middleware/authApiKey.js
const { User } = require('../models');

// Hanya untuk endpoint /api/*
const authApiKey = async (req, res, next) => {
    const apiKey = req.headers['x-api-key'];
    if (!apiKey) {
        return res.status(401).json({ error: 'API Key required (x-api-key header)' });
    }

    const user = await User.findOne({ where: { api_key: apiKey } });
    if (!user) {
        return res.status(401).json({ error: 'Invalid API Key' });
    }

    req.user = user;
    next();
};

// Tidak dipakai — karena admin tidak perlu API Key
const isAdmin = (req, res, next) => {
    // Jika ingin pakai, implementasi session
    next();
};

module.exports = { authApiKey, isAdmin };