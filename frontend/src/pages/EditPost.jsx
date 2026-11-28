import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api, formDataOptions } from "../api.js";
import { Brand, Loading } from "../components/ui.jsx";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api(`/api/posts/${id}`)
      .then(({ post: current }) => setPost(current))
      .catch((loadError) => setError(loadError.message));
  }, [id]);

  async function savePost(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await api(`/api/posts/${id}`, formDataOptions(new FormData(event.currentTarget), "PUT"));
      navigate("/profile");
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="edit-page">
      <Brand to="/profile" className="auth-brand" />
      <main className="edit-card">
        <span className="eyebrow">YOUR POST</span>
        <h1>Edit your moment</h1>
        {error && <div className="inline-error" role="alert">{error}</div>}
        {!post ? (error ? <Link to="/profile">Back to your feed</Link> : <Loading />) : (
          <form onSubmit={savePost}>
            <label className="field-label" htmlFor="edit-caption">
              <span>Caption</span>
              <textarea
                className="form-input edit-textarea"
                id="edit-caption"
                name="caption"
                defaultValue={post.caption}
                maxLength={2200}
                required
              />
            </label>
            {post.media?.[0]?.url && (
              <img className="edit-image" src={post.media[0].url} alt="Current post attachment" />
            )}
            <label className="field-label edit-upload">
              <span>Replace photo (optional)</span>
              <input type="file" name="image" accept="image/*" />
            </label>
            <div className="edit-actions">
              <button className="button-primary" disabled={busy}>
                {busy ? "Saving..." : "Save changes"}
              </button>
              <Link className="button-secondary" to="/profile">Cancel</Link>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
