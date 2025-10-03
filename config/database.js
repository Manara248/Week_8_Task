// config/database.js

const { Sequelize } = require('sequelize');
require('dotenv').config(); // لتحميل المتغيرات من ملف .env

// إنشاء مثيل Sequelize
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT,
    logging: false // لإيقاف رسائل الاستعلام في الطرفية
  }
);

module.exports = sequelize;