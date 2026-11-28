import { Link } from "react-router-dom";
import { Avatar, Icon } from "./ui.jsx";

export default function PostCard({ post, user, onLike, onDelete }) {
  const author = post.author && typeof post.author === "object" ? post.author : null;
  const likes = post.likes || [];
  const liked = likes.some((id) => String(id?._id || id) === String(user?._id));
  const media = post.media?.[0];
  const date = post.createdAt
    ? new Intl.DateTimeFormat(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date(post.createdAt))
    : "";

  return (
    <article className="post-card">
      <header className="post-header">
        <div className="post-author">
          <Avatar name={author?.name} src={author?.avatar} />
          <div>
            <strong>{author?.name || "Post-It member"}</strong>
            <span>@{author?.username || "community"} <i>·</i> {date}</span>
          </div>
        </div>
        {onDelete && (
          <div className="post-owner-actions">
            <Link className="post-edit-link" to={`/posts/${post._id}/edit`}>Edit</Link>
            <button
              className="icon-button"
              type="button"
              title="Delete post"
              aria-label="Delete post"
              onClick={() => onDelete(post._id)}
            >
              <Icon name="trash" size={17} />
            </button>
          </div>
        )}
      </header>
      {media?.url && (
        <img className="post-image" src={media.url} alt="Image shared with this post" loading="lazy" />
      )}
      <p className={`post-caption${media?.url ? " has-image" : ""}`}>{post.caption}</p>
      {post.hashtags?.length > 0 && (
        <div className="post-tags">
          {post.hashtags.map((tag) => <span key={tag}>#{tag.replace(/^#/, "")}</span>)}
        </div>
      )}
      <footer className="post-actions">
        <button
          aria-label={liked ? "Unlike post" : "Like post"}
          aria-pressed={liked}
          className={`like-button${liked ? " is-liked" : ""}`}
          onClick={() => onLike(post._id)}
          type="button"
        >
          <Icon name="heart" size={19} />
          <span>{likes.length}</span>
        </button>
        <span className="post-action-note">
          {likes.length ? "A little love goes a long way" : "Be the first to like this"}
        </span>
      </footer>
    </article>
  );
}
