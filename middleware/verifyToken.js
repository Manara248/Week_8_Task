// middleware/verifyToken.js

const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    // 1. استخراج الرمز من رأس الطلب (Header)
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "Access Denied: No Token Provided." });
    }
    
    // استخراج الرمز بعد كلمة "Bearer "
    const token = authHeader.split(" ")[1];
    
    if (!token) {
        return res.status(401).json({ message: "Access Denied: Invalid Token Format." });
    }

    try {
        // 2. التحقق من صلاحية الرمز باستخدام المفتاح السري
        const verified = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. تخزين بيانات المستخدم (id, role) في الطلب للمسارات اللاحقة
        req.user = verified;
        
        // الانتقال إلى الدالة التالية (مسار الـ API)
        next();

    } catch (err) {
        // إذا كان الرمز غير صالح أو منتهي الصلاحية
        return res.status(403).json({ message: "Access Denied: Invalid or Expired Token." });
    }
};

module.exports = verifyToken;