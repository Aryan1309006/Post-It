export default function FeedHeading({ exploreOnly, user }) {
  return (
    <div className="feed-heading">
      <div>
        <span className="eyebrow"><span className="eyebrow-dot" /> YOUR COMMUNITY</span>
        <h1>{exploreOnly ? "Explore" : `Good to see you, ${user?.name?.split(" ")[0] || "friend"}.`}</h1>
        <p>
          {exploreOnly
            ? "A few fresh moments from the people here."
            : "What’s one little thing on your mind today?"}
        </p>
      </div>
      <span className="heading-sparkle" aria-hidden="true">✦</span>
    </div>
  );
}
