import { Link } from "react-router-dom";

const iconPaths = {
  home: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  explore: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm3.8 5.2-2.2 5.4-5.4 2.2 2.2-5.4z",
  search: "m20 20-4.4-4.4m2-5.1a7.1 7.1 0 1 1-14.2 0 7.1 7.1 0 0 1 14.2 0Z",
  plus: "M12 5v14m-7-7h14",
  heart: "M20.8 8.8c0 4.2-8.8 10-8.8 10S3.2 13 3.2 8.8A4.3 4.3 0 0 1 12 7.5a4.3 4.3 0 0 1 8.8 1.3Z",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  logout: "M10 17l5-5-5-5m5 5H3m9-9h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6",
  image: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm3 10 3-3 3 3 2-2 4 4M8 9h.01",
  trash: "M4 7h16m-10 4v6m4-6v6M5 7l1 14h12l1-14m-8 0V4h4v3",
};

export function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

export function Avatar({ name, src, size = "normal", ring = false }) {
  const initials = (name || "P")
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className={`avatar avatar-${size}${ring ? " avatar-ring" : ""}`}>
      {src ? <img src={src} alt="" /> : <span>{initials}</span>}
    </span>
  );
}

export function Brand({ to = "/", className = "" }) {
  return (
    <Link className={`brand ${className}`.trim()} to={to}>
      <span className="brand-mark">P</span>
      <span>Post-It</span>
    </Link>
  );
}

export function Loading() {
  return (
    <div className="loading-screen" role="status">
      <span className="loading-mark">P</span>
      <span>Getting your feed ready…</span>
    </div>
  );
}

export function Field({ label, ...props }) {
  return (
    <label className="field-label">
      <span>{label}</span>
      <input className="form-input" required {...props} />
    </label>
  );
}
