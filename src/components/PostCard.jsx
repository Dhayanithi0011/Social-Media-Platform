// src/components/PostCard.jsx
import React, { useState } from 'react';

export default function PostCard({ post, onLike, onComment }) {
  const [commentText, setCommentText] = useState('');
  return (
    <div style={{
      border: '1px solid #ddd',
      padding: 12,
      borderRadius: 8,
      background: '#fff'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 40, height: 40, borderRadius: 20,
          background: '#bbb', display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>{(post.author && post.author.username?.[0]) || 'U'}</div>
        <div>
          <strong>{post.author?.username || 'Unknown'}</strong>
          <div style={{ fontSize: 12, color: '#666' }}>{new Date(post.createdAt).toLocaleString()}</div>
        </div>
      </div>

      <div style={{ marginTop: 10 }}>
        <p>{post.text}</p>
        {post.image && <img src={post.image} alt="post" style={{ maxWidth: '100%', borderRadius: 8 }} />}
        {post.video && <video controls src={post.video} style={{ maxWidth: '100%', borderRadius: 8 }} />}
      </div>

      <div style={{ marginTop: 10, display: 'flex', gap: 8, alignItems: 'center' }}>
        <button onClick={onLike}>Like ({post.likes || 0})</button>
      </div>

      <div style={{ marginTop: 8 }}>
        <div>
          {(post.comments || []).map((c, i) => (
            <div key={i} style={{ fontSize: 13, marginBottom: 6 }}>
              <strong style={{ marginRight: 8 }}>{c.author?.username || 'U'}</strong>
              <span>{c.text || c}</span>
            </div>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (!commentText) return; onComment(commentText); setCommentText(''); }}>
          <input
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
            style={{ width: '80%', padding: 6 }}
          />
          <button type="submit" style={{ padding: 6, marginLeft: 8 }}>Comment</button>
        </form>
      </div>
    </div>
  );
}
