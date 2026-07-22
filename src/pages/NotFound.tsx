import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "var(--bg-void)" }}>
      <div className="text-center">
        <h1
          className="font-light mb-4"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "6rem",
            color: "var(--accent-gold)",
            opacity: 0.3,
          }}
        >
          404
        </h1>
        <h2 className="text-xl font-light mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Page Not Found
        </h2>
        <p className="text-sm mb-8" style={{ color: "var(--text-secondary)" }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/" className="btn-gold inline-flex items-center gap-2">
            <Home size={14} /> Back to Home
          </Link>
          <button onClick={() => window.history.back()} className="btn-outline inline-flex items-center gap-2">
            <ArrowLeft size={14} /> Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
