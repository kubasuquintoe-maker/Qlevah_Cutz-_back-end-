import { useEffect } from "react";
import { Link } from "react-router";
import { LogIn, ArrowLeft } from "lucide-react";

function getOAuthUrl() {
  const kimiAuthUrl = import.meta.env.VITE_KIMI_AUTH_URL;
  const appID = import.meta.env.VITE_APP_ID;
  const redirectUri = `${window.location.origin}/api/oauth/callback`;
  const state = btoa(redirectUri);

  const url = new URL(kimiAuthUrl);
  url.searchParams.set("client_id", appID);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "profile");
  url.searchParams.set("state", state);

  return url.toString();
}

export default function Login() {
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("code");
    if (code) {
      window.location.href = `/api/oauth/callback?code=${code}&redirect_uri=${encodeURIComponent(window.location.origin + "/login")}`;
    }
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "var(--bg-void)" }}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-xs mb-6 transition-colors hover:text-[var(--accent-gold)]" style={{ color: "var(--text-muted)" }}>
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <h1 className="text-2xl font-light mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Welcome Back
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Sign in to access your dashboard
          </p>
        </div>

        <div className="glass-card text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ background: "var(--accent-gold-dim)" }}
          >
            <LogIn size={24} style={{ color: "var(--accent-gold)" }} />
          </div>

          <a
            href={getOAuthUrl()}
            className="btn-gold w-full inline-flex items-center justify-center gap-2"
          >
            Sign in with Kimi
          </a>

          <p className="text-xs mt-4" style={{ color: "var(--text-muted)" }}>
            Secure OAuth 2.0 authentication
          </p>
        </div>
      </div>
    </div>
  );
}
