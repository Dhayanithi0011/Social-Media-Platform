import React, { useState } from 'react';
import { createPost } from '../api';
import { useNavigate } from 'react-router-dom';

export default function CreatePost(){
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [tags, setTags] = useState('');
  const nav = useNavigate();
  // demo author values (replace with auth)
  const authorId = '000000000000000000000001';
  const authorName = 'Demo User';

  async function handleSubmit(e){
    e.preventDefault();
    const fd = new FormData();
    fd.append('text', text);
    fd.append('tags', tags);
    fd.append('authorId', authorId);
    fd.append('authorName', authorName);
    if(imageFile) fd.append('image', imageFile);

    try{
      await createPost(fd);
      nav('/');
    } catch(e){ console.error(e); }
  }

  return (
    <div className="page create-page">
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit} className="create-form">
        <textarea placeholder="What's on your mind?" value={text} onChange={e=>setText(e.target.value)} />
        <input type="text" placeholder="tags comma separated (e.g. travel,food)" value={tags} onChange={e=>setTags(e.target.value)} />
        <input type="file" accept="image/*,video/*" onChange={e=>setImageFile(e.target.files[0])} />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}
