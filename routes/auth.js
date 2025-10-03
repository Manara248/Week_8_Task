// routes/auth.js (تأكدي من إضافة استيراد jsonwebtoken)

const router = require('express').Router();
const User = require('../models/User'); 
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken'); // <--- استيراد مكتبة JWT

// ... (مسار التسجيل /register يبقى كما هو)

// مسار POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        // 1. البحث عن المستخدم بالبريد الإلكتروني
        const user = await User.findOne({ where: { email: req.body.email } });
        
        // إذا لم يتم العثور على المستخدم
        if (!user) {
            return res.status(404).json({ message: "Invalid credentials (User not found)" });
        }

        // 2. مقارنة كلمة المرور
        const isPasswordCorrect = await bcrypt.compare(
            req.body.password,
            user.password 
        );

        // إذا كانت كلمة المرور غير صحيحة
        if (!isPasswordCorrect) {
            return res.status(401).json({ message: "Invalid credentials (Wrong password)" });
        }

        // 3. إنشاء رمز JWT (عند نجاح الدخول)
        const token = jwt.sign(
            { id: user.id, role: user.role }, // حمولة (Payload) الرمز
            process.env.JWT_SECRET,            // المفتاح السري من .env
            { expiresIn: "7d" }               // تاريخ انتهاء الصلاحية
        );

        // 4. إرسال رد النجاح مع الرمز
        const userResponse = {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
        };
        
        return res.status(200).json({ token: token, user: userResponse });

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ message: "Internal server error during login." });
    }
});

module.exports = router;