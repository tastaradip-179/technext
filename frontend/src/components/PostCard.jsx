import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5>{post.title}</h5>
        <p>{post.description.slice(0, 120)}...</p>
        <p className="text-muted">By {post.user?.name}</p>
        <Link to={`/posts/${post.id}`} className="btn btn-sm btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
}
