const Post = require('../models/Post');

// @desc    Create a post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
    try {
        const { text } = req.body;
        let image = '';

        if (req.file) {
            image = `/uploads/${req.file.filename}`;
        }

        const post = await Post.create({
            user: req.user.id,
            text,
            image
        });

        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate('user', 'username profilePic').sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Get posts by user
// @route   GET /api/posts/user/:username
// @access  Public
const getUserPosts = async (req, res) => {
    try {
        const user = await require('../models/User').findOne({ username: req.params.username });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const posts = await Post.find({ user: user._id }).populate('user', 'username profilePic').sort({ createdAt: -1 });
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};


// @desc    Like a post
// @route   PUT /api/posts/:id/like
// @access  Private
const likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (post) {
            if (post.likes.includes(req.user.id)) {
                post.likes = post.likes.filter(id => id.toString() !== req.user.id);
            } else {
                post.likes.push(req.user.id);
            }
            await post.save();
            res.json(post.likes);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Comment on a post
// @route   POST /api/posts/:id/comment
// @access  Private
const commentPost = async (req, res) => {
    try {
        const { text } = req.body;
        const post = await Post.findById(req.params.id);

        if (post) {
            const comment = {
                user: req.user.id,
                text,
            };

            post.comments.push(comment);
            await post.save();

            // Populate user for the new comment to return it properly if needed, 
            // but for now just returning the comments array is fine.
            res.json(post.comments);
        } else {
            res.status(404).json({ message: 'Post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = { createPost, getPosts, getUserPosts, likePost, commentPost };
