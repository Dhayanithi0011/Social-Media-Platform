// src/pages/Profile.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile, followUser } from '../api';
import PostCard from '../components/PostCard';

export default function Profile() {
  const { id } = useParams(); // route should be like /profile/:id or /profile/:username
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const data = await getUserProfile(id);
      // expecting backend to return { user: {...}, posts: [...] } OR similar
      if (data.user) {
        setProfile(data.user);
        setPosts(data.posts || []);
      } else {
        // handle if API returns user directly
        setProfile(data);
        setPosts(data.posts || []);
      }
    } catch (err) {
      console.error(err);
      setError('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadProfile();
  }, [id]);

  const handleFollow = async () => {
    if (!profile) return;
    try {
      const res = await followUser(profile._id || profile.id);
      // backend might return updated follower info or new follow state
      // optimistic or re-fetch:
      await loadProfile();
      // optionally show res message
      console.log(res);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div>{error}</div>;
  if (!profile) return <div>No profile found.</div>;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
        <div style={{
          width: 96, height: 96, borderRadius: 48,
          background: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 28
        }}>
          {profile.username?.[0] || 'U'}
        </div>
        <div>
          <h2>{profile.username}</h2>
          <p>{profile.bio}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleFollow}>Follow</button>
            <button>Edit Profile</button>
          </div>
        </div>
      </div>

      <hr />

      <h3>Posts</h3>
      {posts.length === 0 ? <p>No posts yet.</p> : (
        <div style={{ display: 'grid', gap: 12 }}>
          {posts.map(post => (
            <PostCard key={post._id || post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
