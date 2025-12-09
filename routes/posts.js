const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Post = require('../models/Post');
const User = require('../models/User');

// multer setup (disk storage)
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random()*1e9);
    cb(null, unique + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// GET /api/posts -> list posts (with recent first)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 }).limit(200).populate('author', 'name avatar');
    res.json(posts);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/posts -> create post (multipart form)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { text = '', tags = '', authorId, authorName } = req.body;
    const tagsArr = tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : [];
    const imagePath = req.file ? `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}` : null;

    // if authorId is provided, ensure user exists (optional)
    let author = null;
    if (authorId) {
      author = await User.findById(authorId);
      if (!author) {
        // create a minimal user if not exist (for demo)
        author = await User.create({ _id: authorId, name: authorName || 'Unknown' });
      }
    }

    const post = await Post.create({
      author: author ? author._id : null,
      authorName: author ? author.name : (authorName || 'Unknown'),
      text,
      image: imagePath,
      tags: tagsArr
    });
    res.json(post);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/posts/:id/like -> toggle like (body: { userId })
router.post('/:id/like', async (req, res) => {
  try {
    const postId = req.params.id;
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId required' });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const idx = post.likes.findIndex(id => id.toString() === userId);
    if (idx === -1) {
      post.likes.push(userId);
    } else {
      post.likes.splice(idx, 1);
    }
    await post.save();
    res.json(post);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/posts/:id/comment -> add comment { userId, text }
router.post('/:id/comment', async (req, res) => {
  try {
    const postId = req.params.id;
    const { userId, text, authorName } = req.body;
    if (!text) return res.status(400).json({ error: 'Comment text required' });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    post.comments.push({ author: userId || null, authorName: authorName || 'User', text });
    await post.save();
    res.json(post);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
