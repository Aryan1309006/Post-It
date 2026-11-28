import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Avatar, Brand, Icon, Loading } from "../components/ui.jsx";

export default function Home() {
  const { user, loading } = useAuth();
  if (loading) return <Loading />;
  if (user) return <Navigate to="/profile" replace />;

  return (
    <div className="landing-page">
      <header className="landing-header">
        <Brand />
        <div>
          <Link className="landing-login" to="/login">Log in</Link>
          <Link className="button-primary" to="/register">Join the community <span>↗</span></Link>
        </div>
      </header>
      <main className="landing-content">
        <div className="landing-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY, OUT LOUD</span>
          <h1>Little moments.<br /><span>Big feelings.</span></h1>
          <p>Make room for the things you want to remember. Share a thought, add a photo, and find your people along the way.</p>
          <div className="landing-actions">
            <Link className="button-primary" to="/register">Create your account <span>→</span></Link>
            <Link className="landing-explore" to="/login">I already have an account</Link>
          </div>
          <div className="landing-proof">
            <span className="proof-avatars"><Avatar name="Mia Lee" size="tiny" /><Avatar name="Alex Kim" size="tiny" /><Avatar name="Sam Reed" size="tiny" /></span>
            <span>A friendly corner of the internet.</span>
          </div>
        </div>
        <div className="landing-preview">
          <div className="preview-glow" />
          <article className="preview-post">
            <div className="preview-post-user">
              <Avatar name="Olivia Johnson" size="small" />
              <div><strong>Olivia Johnson</strong><span>@oliviaj · just now</span></div>
              <Icon name="more" />
            </div>
            <div className="preview-photo">
              <span className="sun" />
              <span className="mountain mountain-back" />
              <span className="mountain mountain-front" />
              <span className="flower-field" />
            </div>
            <div className="preview-reactions"><span>♥ 128</span><span>↗ Share</span></div>
            <p><strong>Olivia</strong> Found a new favorite place to watch the day end. 🌤️</p>
            <span className="preview-tag">#littlemoments #outside</span>
          </article>
          <div className="preview-note"><span>✦</span><div><strong>Make it yours</strong><p>Share what matters to you.</p></div></div>
        </div>
      </main>
      <footer className="landing-footer"><span>Post-It © 2025</span><span>Share a little more of you.</span></footer>
    </div>
  );
}
