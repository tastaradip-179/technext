import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/apiClient";

export default function UserProfile() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  const loadUser = async () => {
    const res = await API.get(`/users/${id}`);
    setUser(res.data.user);
    setPosts(res.data.posts.data);
  };

  useEffect(() => {
    loadUser();
  }, [id]);

  if (!user) return <div className="container mt-4">Loading...</div>;

  return (
    <div className="container mt-4">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      <p>Website: {user.website}</p>
      <hr />
      <h5>User’s Posts</h5>
      {posts.length === 0 && <p>No posts yet.</p>}
      {posts.map((p) => (
        <div key={p.id} className="card mb-2">
          <div className="card-body">
            <h6>{p.title}</h6>
            <p>{p.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
