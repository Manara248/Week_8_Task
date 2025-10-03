// routes/posts.js

const router = require('express').Router();
const verifyToken = require('../middleware/verifyToken');
// هذا المسار محمي بـ verifyToken
router.get('/', verifyToken, (req, res) => {
    // إذا وصل الطلب إلى هنا، فإنه ناجح ومصرح له بالوصول
    
    // يمكننا الوصول إلى بيانات المستخدم من req.user
    const userId = req.user.id;
    const userRole = req.user.role;

    res.status(200).json({
        message: "SUCCESS: You are authorized to view this data.",
        data: `This is confidential data for user ID: ${userId} with role: ${userRole}`
    });
});

module.exports = router;