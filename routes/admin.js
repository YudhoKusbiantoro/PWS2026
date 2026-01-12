// routes/admin.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// User routes
router.get('/users', adminController.getAllUsers);
router.post('/users/:id/reset-api-key', adminController.resetUserApiKey);
router.delete('/users/:id', adminController.deleteUser);

// Alat routes
router.get('/alat', adminController.getAllAlat);
router.post('/alat', adminController.createAlat);
router.put('/alat/:id', adminController.updateAlat);
router.delete('/alat/:id', adminController.deleteAlat);

// Bahan routes
router.get('/bahan', adminController.getAllBahan);
router.post('/bahan', adminController.createBahan);
router.put('/bahan/:id', adminController.updateBahan);
router.delete('/bahan/:id', adminController.deleteBahan);

module.exports = router;