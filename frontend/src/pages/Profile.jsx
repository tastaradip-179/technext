import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/apiClient";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (user) {
      API.get("/profile/posts").then((res) => setPosts(res.data.data));
    }
  }, [user]);

  if (!user) return <div className="text-center mt-5">Loading...</div>;

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Left column */}
        <div className="col-md-4">
          <div className="card">
            <div className="card-body text-center">
              <img
                src="https://bootdey.com/img/Content/avatar/avatar7.png"
                alt="User Avatar"
                className="rounded-circle mb-3"
                width="120"
              />
              <h5 className="card-title">{user.name}</h5>
              <p className="text-muted mb-1">{user.email}</p>
              <p className="text-muted">{user.website || "No website"}</p>
              <button onClick={logout} className="btn btn-outline-danger mt-2">
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="col-md-8">
          <div className="card mb-3">
            <div className="card-body">
              <h5 className="mb-3">Your Posts</h5>
              {posts.length === 0 ? (
                <p>No posts found.</p>
              ) : (
                posts.map((p) => (
                  <div key={p.id} className="border-bottom pb-2 mb-2">
                    <h6 className="mb-1">{p.title}</h6>
                    <p className="small text-muted">{p.description}</p>
                    <div>
                      <button
                        onClick={() => API.delete(`/posts/${p.id}`).then(() => setPosts(posts.filter(post => post.id !== p.id)))}
                        className="btn btn-sm btn-outline-danger me-2"
                      >
                        <i className="fa fa-trash"></i>
                      </button>
                      <button
                        onClick={() => alert("Update feature here")}
                        className="btn btn-sm btn-outline-primary"
                      >
                        <i className="fa fa-pen"></i>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
