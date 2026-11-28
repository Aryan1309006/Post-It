import { useEffect, useMemo, useState } from "react";
import { api, formDataOptions } from "../api.js";
import CommunityStrip from "../components/CommunityStrip.jsx";
import EmptyState from "../components/EmptyState.jsx";
import FeedHeading from "../components/FeedHeading.jsx";
import PostCard from "../components/PostCard.jsx";
import PostComposer from "../components/PostComposer.jsx";
import SocialLayout from "../components/SocialLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function FeedPage({ exploreOnly = false }) {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function loadPosts() {
    const requests = exploreOnly
      ? [api("/api/posts/explore")]
      : [api("/api/auth/me"), api("/api/posts/explore")];
    const data = await Promise.all(requests);
    const loaded = exploreOnly
      ? data[0].posts
      : [...data[0].posts, ...data[1].posts].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
    setPosts(loaded);
  }

  useEffect(() => {
    setLoading(true);
    setError("");
    loadPosts()
      .catch((loadError) => setError(loadError.message))
      .finally(() => setLoading(false));
  }, [exploreOnly]);

  const people = useMemo(() => {
    const unique = new Map();
    for (const post of posts) {
      const author = post.author;
      if (author?._id && !unique.has(author._id)) unique.set(author._id, author);
    }
    return [...unique.values()];
  }, [posts]);

  const visiblePosts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return posts;
    return posts.filter((post) => {
      const author = post.author;
      return `${post.caption} ${author?.name || ""} ${author?.username || ""}`
        .toLowerCase()
        .includes(query);
    });
  }, [posts, search]);

  async function createPost(event, resetFileName) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = event.currentTarget;
    try {
      await api("/api/posts", formDataOptions(new FormData(form)));
      form.reset();
      resetFileName();
      await loadPosts();
    } catch (postError) {
      setError(postError.message);
    } finally {
      setBusy(false);
    }
  }

  async function toggleLike(id) {
    try {
      const { post } = await api(`/api/posts/${id}/like`, { method: "POST" });
      setPosts((current) => current.map((item) => item._id === id ? post : item));
    } catch (likeError) {
      setError(likeError.message);
    }
  }

  async function deletePost(id) {
    if (!window.confirm("Delete this post? This can’t be undone.")) return;
    setError("");
    try {
      await api(`/api/posts/${id}`, { method: "DELETE" });
      setPosts((current) => current.filter((post) => post._id !== id));
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  const active = exploreOnly ? "explore" : "home";

  return (
    <SocialLayout active={active} community={people} onSearch={setSearch} search={search}>
      <FeedHeading exploreOnly={exploreOnly} user={user} />
      {error && <div className="inline-error" role="alert">{error}</div>}

      {!exploreOnly && <CommunityStrip people={people} />}
      {!exploreOnly && (
        <PostComposer user={user} busy={busy} onSubmit={createPost} />
      )}

      <div className="posts-heading">
        <div>
          <span className="eyebrow">{exploreOnly ? "DISCOVER" : "LATEST MOMENTS"}</span>
          <h2>{exploreOnly ? "See what’s out there" : "Your feed"}</h2>
        </div>
        <span className="post-count">
          {visiblePosts.length} {visiblePosts.length === 1 ? "post" : "posts"}
        </span>
      </div>

      {loading ? (
        <div className="feed-loading"><span className="spinner" /> Loading posts…</div>
      ) : visiblePosts.length ? (
        <div className="post-list">
          {visiblePosts.map((post) => {
            const authorId = post.author?._id || post.author;
            return (
              <PostCard
                key={post._id}
                onDelete={String(authorId) === String(user?._id) ? deletePost : null}
                onLike={toggleLike}
                post={post}
                user={user}
              />
            );
          })}
        </div>
      ) : (
        <EmptyState
          filtered={Boolean(search.trim())}
          exploreOnly={exploreOnly}
          onClear={() => setSearch("")}
        />
      )}
    </SocialLayout>
  );
}
