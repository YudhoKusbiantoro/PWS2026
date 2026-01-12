// routes/api.js
const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');
const { authApiKey } = require('../middleware/authApiKey');

router.use(authApiKey);

router.get('/alat', apiController.getAllAlat);
router.get('/bahan', apiController.getAllBahan);

module.exports = router;