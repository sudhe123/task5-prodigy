const express = require('express');
const router = express.Router();
const { createPost, getPosts, getUserPosts, likePost, commentPost } = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/').get(getPosts).post(protect, upload.single('image'), createPost);
router.get('/user/:username', getUserPosts);
router.put('/:id/like', protect, likePost);
router.post('/:id/comment', protect, commentPost);

module.exports = router;
