import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { Menu, X, LogOut, User, LayoutDashboard } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showNav = !isHome || isScrolled;

  const navLinks = [
    { label: "Services", href: "/#services" },
    { label: "Reviews", href: "/reviews" },
    { label: "Book", href: "/book" },
    { label: "Careers", href: "/careers" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showNav
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
        style={{
          background: "rgba(5,5,5,0.85)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid var(--border-subtle)",
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="text-sm font-bold tracking-[0.12em] uppercase"
              style={{ color: "var(--accent-gold)" }}
            >
              QLEVAH.CUTZ
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className="text-xs font-medium tracking-wide uppercase transition-colors hover:text-[var(--accent-gold)]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {link.label}
                </Link>
              ))}

              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-[var(--accent-gold)]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <LayoutDashboard size={14} />
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 text-xs transition-colors hover:text-[var(--accent-red)]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <LogOut size={14} />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 text-xs font-medium transition-colors hover:text-[var(--accent-gold)]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <User size={14} />
                  Login
                </Link>
              )}

              <Link to="/book" className="btn-gold">
                Book Now
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? (
                <X size={20} style={{ color: "var(--text-primary)" }} />
              ) : (
                <Menu size={20} style={{ color: "var(--text-primary)" }} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div
            className="md:hidden px-6 pb-6 pt-2"
            style={{ background: "rgba(5,5,5,0.95)", backdropFilter: "blur(16px)" }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="block py-3 text-sm font-medium transition-colors hover:text-[var(--accent-gold)]"
                style={{ color: "var(--text-secondary)", borderBottom: "1px solid var(--border-subtle)" }}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 py-3 text-sm transition-colors hover:text-[var(--accent-gold)]"
                  style={{ color: "var(--text-secondary)", borderBottom: "1px solid var(--border-subtle)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  <LayoutDashboard size={14} /> Dashboard
                </Link>
                <button onClick={logout} className="flex items-center gap-2 py-3 text-sm text-[var(--accent-red)]">
                  <LogOut size={14} /> Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 py-3 text-sm transition-colors hover:text-[var(--accent-gold)]"
                style={{ color: "var(--text-secondary)" }}
                onClick={() => setMobileOpen(false)}
              >
                <User size={14} /> Login
              </Link>
            )}
          </div>
        )}
      </nav>
    </>
  );
}
