// index.js (النسخة النهائية والمصممة للعمل)

const express = require('express');
require('dotenv').config(); 

// 1. جميع الاستيرادات في البداية
const sequelize = require('./config/database'); 
const User = require('./models/User'); 
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts'); // مسار محمي

// 2. تعريف تطبيق Express أولاً
const app = express();
const PORT = process.env.PORT || 3000;

// 3. تفعيل Body Parser (مهم جداً لقراءة الـ JSON)
// يجب أن يأتي هذا قبل أي توجيه (Route)
app.use(express.json()); 

// 4. ربط جميع التوجيهات بعد تفعيل Body Parser
app.use('/api/auth', authRoutes); // مسارات التسجيل والدخول
app.use('/api/posts', postRoutes); // مسار محمي جديد

// 5. دالة بدء السيرفر والمزامنة
async function startServer() {
  try {
    // محاولة المزامنة والاتصال بقاعدة البيانات
    // ملاحظة: استخدمي { alter: true } فقط عند الحاجة لتغيير هيكل الجدول
    await sequelize.sync({ alter: true }); 
    console.log('Database synced successfully! Users table is ready.');
    
    // بدء تشغيل سيرفر Express
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    // إذا فشل الاتصال
    console.error('Unable to connect to the database or sync:', error.message);
  }
}

startServer();