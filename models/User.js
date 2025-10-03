// models/User.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    email: { // إضافة عمود البريد الإلكتروني (Email)
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: { // إضافة عمود الدور (Role)
        type: DataTypes.STRING,
        defaultValue: 'user', // القيمة الافتراضية
    }
}, {
    timestamps: true // لتمكين أعمدة createdAt و updatedAt
});

module.exports = User;