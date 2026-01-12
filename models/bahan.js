// models/bahan.js
'use strict';

module.exports = (sequelize, DataTypes) => {
  const Bahan = sequelize.define('Bahan', {
    nama: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    volume: {
      type: DataTypes.STRING(50), // ← HARUS STRING, BUKAN FLOAT!
      allowNull: false
    },
    expired: {
      type: DataTypes.DATE,
      allowNull: true
    },
    kondisi: {
      type: DataTypes.ENUM('Baik', 'Expired'),
      defaultValue: 'Baik'
    }
  }, {
    tableName: 'bahan',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });

  return Bahan;
};