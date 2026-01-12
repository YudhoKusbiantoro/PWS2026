'use strict';

module.exports = (sequelize, DataTypes) => {
  const Alat = sequelize.define('Alat', {
    nama: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    jumlah: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0
    },
    tanggal_kalibrasi: {
      type: DataTypes.DATE,
      allowNull: true
    },
    masa_kalibrasi: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    kondisi: {
      type: DataTypes.ENUM('Baik', 'Rusak'),
      defaultValue: 'Baik'
    }
  }, {
    tableName: 'alat',
    timestamps: false
  });

  return Alat;
};