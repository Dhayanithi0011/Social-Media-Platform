import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <div className="nav-left">
          <Link to="/" className="brand">SocialApp</Link>
        </div>

        <div className="nav-right">
          <Link className="btn" to="/create">Create Post</Link>
          <Link className="avatar" to="/profile/000000000000000000000001">U</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/profile/:id" element={<Profile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
