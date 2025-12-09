const mongoose = require('mongoose');
const { Schema } = mongoose;

const commentSchema = new Schema({
  author: { type: Schema.Types.ObjectId, ref: 'User', required: false },
  authorName: String,
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const postSchema = new Schema({
  author: { type: Schema.Types.ObjectId, ref: 'User', required: false },
  authorName: String,
  text: String,
  image: String,     // path to uploaded file (served from /uploads)
  tags: [String],
  likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  comments: [commentSchema],
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
