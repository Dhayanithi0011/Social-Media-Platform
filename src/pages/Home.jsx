// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import { fetchPosts, likePost, commentPost } from '../api';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    try {
      setLoading(true);
      const data = await fetchPosts();
      setPosts(data);
    } catch (err) {
      console.error(err);
      setError('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleLike = async (postId) => {
    try {
      await likePost(postId);
      // optimistic local update
      setPosts((p) => p.map(post => post._id === postId ? { ...post, likes: (post.likes||0)+1 } : post));
    } catch (err) {
      console.error(err);
    }
  };

  const handleComment = async (postId, text) => {
    try {
      const res = await commentPost(postId, text);
      // update local comment list (res could be new comment or updated post)
      setPosts((p) => p.map(post => post._id === postId ? { ...post, comments: res.comments || [...(post.comments||[]), res] } : post));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading posts...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Feed</h2>
      {posts.length === 0 && <p>No posts yet — create one!</p>}
      <div style={{ display: 'grid', gap: 12 }}>
        {posts.map(post => (
          <PostCard
            key={post._id}
            post={post}
            onLike={() => handleLike(post._id)}
            onComment={(text) => handleComment(post._id, text)}
          />
        ))}
      </div>
    </div>
  );
}
