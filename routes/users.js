const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Post = require('../models/Post');

// GET /api/users/:id -> user profile + posts
router.get('/:id', async (req, res) => {
  try {
    const u = await User.findById(req.params.id);
    if (!u) return res.status(404).json({ error: 'User not found' });
    const posts = await Post.find({ author: u._id }).sort({ createdAt: -1 });
    res.json({ user: u, posts });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// POST /api/users/:id/follow -> toggle follow body { actorId }
router.post('/:id/follow', async (req, res) => {
  try {
    const targetId = req.params.id;
    const { actorId } = req.body;
    if (!actorId) return res.status(400).json({ error: 'actorId required' });

    if (actorId === targetId) return res.status(400).json({ error: 'Cannot follow yourself' });

    const actor = await User.findById(actorId);
    const target = await User.findById(targetId);
    if (!actor || !target) return res.status(404).json({ error: 'User(s) not found' });

    const i1 = actor.following.findIndex(id => id.toString() === targetId);
    if (i1 === -1) {
      actor.following.push(target._id);
      target.followers.push(actor._id);
    } else {
      actor.following.splice(i1, 1);
      const i2 = target.followers.findIndex(id => id.toString() === actorId);
      if (i2 !== -1) target.followers.splice(i2, 1);
    }
    await actor.save();
    await target.save();
    res.json({ actor, target });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
