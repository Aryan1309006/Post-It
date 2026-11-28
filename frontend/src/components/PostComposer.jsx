import { useState } from "react";
import { Avatar, Icon } from "./ui.jsx";

export default function PostComposer({ user, busy, onSubmit }) {
  const [fileName, setFileName] = useState("");

  function handleSubmit(event) {
    onSubmit(event, () => setFileName(""));
  }

  return (
    <form className="composer-card" id="composer" onSubmit={handleSubmit}>
      <div className="composer-top">
        <Avatar name={user?.name} src={user?.avatar} />
        <label className="composer-label" htmlFor="post-caption">Share a moment</label>
      </div>
      <textarea
        id="post-caption"
        name="caption"
        placeholder="Write something you’d like to remember..."
        maxLength={2200}
        required
      />
      <div className="composer-bottom">
        <label className="upload-button">
          <Icon name="image" size={19} />
          <span>{fileName || "Add a photo"}</span>
          <input
            accept="image/*"
            name="image"
            onChange={(event) => setFileName(event.target.files?.[0]?.name || "")}
            type="file"
          />
        </label>
        <button className="button-primary share-button" disabled={busy}>
          {busy ? "Sharing..." : "Share post"} <span aria-hidden="true">↗</span>
        </button>
      </div>
    </form>
  );
}
