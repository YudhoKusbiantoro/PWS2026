// routes/auth.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/generate-api-key', authController.generateApiKey); // ← tambahkan ini

module.exports = router;