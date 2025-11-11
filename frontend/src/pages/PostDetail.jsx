import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../api/apiClient";
import { AuthContext } from "../context/AuthContext";

export default function PostDetail() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [comment, setComment] = useState("");

  const fetchPost = async () => {
    const res = await API.get(`/posts/${id}`);
    setPost(res.data);
  };

  const addComment = async () => {
    if (!comment.trim()) return;
    await API.post(`/posts/${id}/comments`, { body: comment });
    setComment("");
    fetchPost();
  };

  useEffect(() => {
    fetchPost();
  }, [id]);

  if (!post) return <div>Loading...</div>;

  return (
    <div className="container mt-4">
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <hr />
      <h5>Comments</h5>
      {post.comments.map((c) => (
        <div key={c.id} className="mb-2">
          <b>{c.user?.name || "Unknown"}</b>: {c.body}
        </div>
      ))}
      {user && (
        <div className="mt-3">
          <textarea
            className="form-control mb-2"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button onClick={addComment} className="btn btn-primary btn-sm">
            Add Comment
          </button>
        </div>
      )}
    </div>
  );
}
