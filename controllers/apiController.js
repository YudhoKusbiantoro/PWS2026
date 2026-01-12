// controllers/apiController.js
const { Alat, Bahan } = require('../models');

exports.getAllAlat = async (req, res) => {
  try {
    const data = await Alat.findAll();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch alat' });
  }
};

exports.getAllBahan = async (req, res) => {
  try {
    const data = await Bahan.findAll();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bahan' });
  }
};