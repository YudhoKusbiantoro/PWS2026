// controllers/adminController.js
const { Alat, Bahan, User } = require('../models');
const crypto = require('crypto');

// === ALAT ===
exports.createAlat = async (req, res) => {
    try {
        const alat = await Alat.create(req.body);
        res.status(201).json(alat);
    } catch (err) {
        res.status(500).json({ error: 'Failed to add alat' });
    }
};

exports.getAllAlat = async (req, res) => {
    try {
        const data = await Alat.findAll();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch alat' });
    }
};

exports.updateAlat = async (req, res) => {
    try {
        const id = req.params.id;
        const { nama, jumlah, tanggal_kalibrasi, masa_kalibrasi, kondisi } = req.body;

        const alat = await Alat.findByPk(id);
        if (!alat) {
            return res.status(404).json({ error: 'Alat tidak ditemukan' });
        }

        await alat.update({
            nama,
            jumlah: parseInt(jumlah),
            tanggal_kalibrasi: tanggal_kalibrasi || null,
            masa_kalibrasi: parseInt(masa_kalibrasi),
            kondisi
        });

        res.json(alat);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Gagal memperbarui alat' });
    }
};

exports.deleteAlat = async (req, res) => {
    try {
        const { id } = req.params;
        await Alat.destroy({ where: { id } });
        res.status(200).json({ message: 'Alat deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete alat' });
    }
};

// === BAHAN ===
exports.createBahan = async (req, res) => {
    try {
        const { nama, volume, expired, kondisi } = req.body;
        const newBahan = await Bahan.create({
            nama,
            volume,
            expired: expired || null,
            kondisi
        });
        res.status(201).json(newBahan);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.getAllBahan = async (req, res) => {
    try {
        const data = await Bahan.findAll();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch bahan' });
    }
};

exports.updateBahan = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, volume, expired, kondisi } = req.body;

        const bahan = await Bahan.findByPk(id);
        if (!bahan) {
            return res.status(404).json({ error: 'Bahan tidak ditemukan' });
        }

        bahan.nama = nama;
        bahan.volume = volume;
        bahan.expired = expired;
        bahan.kondisi = kondisi;

        await bahan.save();
        res.json(bahan);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.deleteBahan = async (req, res) => {
    try {
        const { id } = req.params;
        await Bahan.destroy({ where: { id } });
        res.status(200).json({ message: 'Bahan deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete bahan' });
    }
};

// === USER ===
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'username', 'role', 'created_at']
        });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch users' });
    }
};
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await User.destroy({ where: { id } });
        res.status(200).json({ message: 'User deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete user' });
    }
};

exports.resetUserApiKey = async (req, res) => {
    try {
        const { userId } = req.params;
        const newKey = crypto.randomBytes(32).toString('hex');
        await User.update({ api_key: newKey }, { where: { id: userId } });
        res.json({ message: 'API Key reset successfully', api_key: newKey });
    } catch (err) {
        res.status(500).json({ error: 'Failed to reset API Key' });
    }
};
async function deleteUser(id) {
    if (!confirm('Yakin hapus user ini?')) return;

    const token = localStorage.getItem('token');

    try {
        const res = await fetch(`http://localhost:3000/admin/users/${id}`, {
            method: 'DELETE',
            headers: { 'x-api-key': token }
        });

        if (res.ok) {
            alert('User berhasil dihapus!');
            loadUsers(); // Refresh daftar
        } else {
            const err = await res.json();
            alert(err.error || 'Gagal menghapus user');
        }
    } catch (err) {
        alert('Error: ' + err.message);
    }
}