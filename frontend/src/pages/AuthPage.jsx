import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Brand, Field, Loading } from "../components/ui.jsx";

export default function AuthPage({ mode }) {
  const { user, loading, login, register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const isRegister = mode === "register";

  if (loading) return <Loading />;
  if (user) return <Navigate to="/profile" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const fields = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      if (isRegister) await register(fields);
      else await login(fields);
      navigate("/profile", { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-page">
      <Brand className="auth-brand" />
      <main className="auth-card">
        <div className="auth-intro">
          <span className="auth-icon">{isRegister ? "✦" : "↗"}</span>
          <span className="eyebrow">{isRegister ? "A GOOD PLACE TO BEGIN" : "GOOD TO SEE YOU"}</span>
          <h1>{isRegister ? "Join the conversation." : "Welcome back."}</h1>
          <p>{isRegister ? "Create your account and share a little more of you." : "Your people and posts are right where you left them."}</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          {isRegister && <Field label="Your name" name="name" placeholder="Alex Morgan" />}
          <Field label="Email address" name="email" placeholder="you@example.com" type="email" />
          <Field label="Password" name="password" placeholder="At least 8 characters" type="password" minLength={8} />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button-primary auth-submit" disabled={busy}>
            {busy ? "One moment..." : isRegister ? "Create account" : "Log in"}
            <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="auth-switch">
          {isRegister ? "Already part of the community?" : "New around here?"}{" "}
          <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</Link>
        </p>
        <Link className="back-home" to="/">← Back to Post-It</Link>
      </main>
    </div>
  );
}
