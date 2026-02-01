const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/:username', getUserProfile);
router.put('/profile', protect, upload.single('profilePic'), updateUserProfile);

module.exports = router;
