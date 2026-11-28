import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Avatar, Brand, Icon } from "./ui.jsx";

export default function SocialLayout({
  children,
  active,
  search,
  onSearch,
  community = [],
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    setLogoutError("");
    try {
      await logout();
      navigate("/");
    } catch (error) {
      setLogoutError(error.message);
    }
  }

  return (
    <div className="app-frame">
      <aside className="sidebar">
        <Brand to="/profile" />

        <nav className="primary-nav" aria-label="Main navigation">
          <Link className={`nav-link${active === "home" ? " is-active" : ""}`} to="/profile">
            <Icon name="home" />
            <span>Home</span>
          </Link>
          <Link className={`nav-link${active === "explore" ? " is-active" : ""}`} to="/explore">
            <Icon name="explore" />
            <span>Explore</span>
          </Link>
        </nav>

        <Link className="sidebar-create" to="/profile#composer">
          <Icon name="plus" />
          <span>Create a post</span>
        </Link>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <Avatar name={user?.name} src={user?.avatar} />
            <div className="sidebar-profile-copy">
              <strong>{user?.name}</strong>
              <span>@{user?.username || "postit"}</span>
            </div>
          </div>
          <button className="logout-button" type="button" onClick={handleLogout}>
            <Icon name="logout" size={18} />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div className="content-column">
        <header className="topbar">
          <Brand to="/profile" className="mobile-brand" />
          <label className="global-search">
            <Icon name="search" size={18} />
            <input
              aria-label="Search posts"
              onChange={(event) => onSearch(event.target.value)}
              placeholder="Search posts, people..."
              value={search}
            />
            <kbd>⌘ K</kbd>
          </label>
          <Link className="topbar-avatar" to="/profile" aria-label="Your profile">
            <Avatar name={user?.name} src={user?.avatar} size="small" />
          </Link>
        </header>

        <main className="feed-grid">
          <section className="feed-main">{children}</section>
          <aside className="right-rail">
            <section className="rail-card profile-card">
              <div className="rail-heading">
                <h2>Your corner</h2>
                <span className="online-dot" aria-label="Signed in" />
              </div>
              <div className="profile-summary">
                <Avatar name={user?.name} src={user?.avatar} size="large" />
                <div>
                  <strong>{user?.name}</strong>
                  <span>@{user?.username || "postit"}</span>
                </div>
              </div>
              <p className="profile-card-note">A little space to share what’s on your mind.</p>
              <Link className="rail-action" to="/profile#composer">
                Write something <span aria-hidden="true">↗</span>
              </Link>
            </section>

            <section className="rail-card">
              <div className="rail-heading">
                <h2>People in your feed</h2>
                <Link to="/explore">Explore</Link>
              </div>
              {community.length ? (
                <div className="people-list">
                  {community.slice(0, 4).map((person) => (
                    <div className="person-row" key={person._id}>
                      <Avatar name={person.name} src={person.avatar} size="small" />
                      <div className="person-copy">
                        <strong>{person.name}</strong>
                        <span>@{person.username || "community"}</span>
                      </div>
                      <span className="person-presence" aria-label="Recent post" />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rail-empty">Community posts will show up here.</p>
              )}
            </section>

            <p className="rail-footer">A brighter place for everyday thoughts.</p>
          </aside>
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <Link className={active === "home" ? "is-active" : ""} to="/profile" aria-label="Home">
          <Icon name="home" />
        </Link>
        <Link className={active === "explore" ? "is-active" : ""} to="/explore" aria-label="Explore">
          <Icon name="explore" />
        </Link>
        <Link className="mobile-create" to="/profile#composer" aria-label="Create a post">
          <Icon name="plus" />
        </Link>
        <button type="button" onClick={handleLogout} aria-label="Log out">
          <Icon name="logout" />
        </button>
      </nav>
      {logoutError && <p className="toast-error">{logoutError}</p>}
    </div>
  );
}
