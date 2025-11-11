import React, { useEffect, useState } from "react";
import API from "../api/apiClient";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadPosts = async (nextPage = 1) => {
    const res = await API.get(`/posts?limit=10&page=${nextPage}`);
    const data = res.data;
    setPosts((prev) => [...prev, ...data.data]);
    setHasMore(!!data.next_page_url);
    setPage(nextPage);
  };

  useEffect(() => {
    loadPosts(1);
  }, []);

  return (
    <div className="container mt-4">
      <h3>All Posts</h3>
      {posts.map((p, i) => (
        <PostCard key={`${p.id}-${i}`} post={p} />
      ))}
      {hasMore && (
        <button onClick={() => loadPosts(page + 1)} className="btn btn-outline-primary">
          Load More
        </button>
      )}
    </div>
  );
}
