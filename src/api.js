// src/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // set true if you use cookies/auth
});

/* POSTS */
export const fetchPosts = async () => {
  const res = await API.get('/posts');
  return res.data;
};

export const createPost = async (postData) => {
  // If sending files, postData should be FormData and you must not set JSON header
  if (postData instanceof FormData) {
    const res = await axios.post(`${API.defaults.baseURL}/posts`, postData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  }
  const res = await API.post('/posts', postData);
  return res.data;
};

export const likePost = async (postId) => {
  const res = await API.post(`/posts/${postId}/like`);
  return res.data;
};

export const commentPost = async (postId, comment) => {
  const res = await API.post(`/posts/${postId}/comment`, { comment });
  return res.data;
};

/* USER / PROFILE */
export const getUserProfile = async (usernameOrId) => {
  // Accept either username or id depending on your backend routes
  // Try username route first, fallback to id route if needed
  try {
    const res = await API.get(`/users/${usernameOrId}`);
    return res.data;
  } catch (err) {
    // rethrow for caller to handle
    throw err;
  }
};

export const followUser = async (userId) => {
  // toggles follow/unfollow depending on backend implementation
  const res = await API.post(`/users/${userId}/follow`);
  return res.data;
};

export const unfollowUser = async (userId) => {
  const res = await API.post(`/users/${userId}/unfollow`);
  return res.data;
};

/* AUTH (optional) */
export const register = async (payload) => {
  const res = await API.post('/auth/register', payload);
  return res.data;
};

export const login = async (payload) => {
  const res = await API.post('/auth/login', payload);
  return res.data;
};

export const getCurrentUser = async () => {
  const res = await API.get('/auth/me');
  return res.data;
};

export default API;
