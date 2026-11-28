export default function EmptyState({ filtered, exploreOnly, onClear }) {
  return (
    <div className="empty-state">
      <span className="empty-icon">✦</span>
      <h2>
        {filtered
          ? "No moments found"
          : exploreOnly
            ? "It’s quiet out here"
            : "A blank page is a lovely start"}
      </h2>
      <p>
        {filtered
          ? "Try another name or search term."
          : exploreOnly
            ? "New posts from the community will appear here."
            : "Share your first post and start your own little corner."}
      </p>
      {filtered && (
        <button className="text-button" type="button" onClick={onClear}>
          Clear search
        </button>
      )}
      {!filtered && !exploreOnly && (
        <a className="empty-link" href="#composer">
          Write your first post <span>→</span>
        </a>
      )}
    </div>
  );
}
