import { Link } from "react-router";
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from "lucide-react";
import { trpc } from "@/providers/trpc";

export default function Footer() {
  const { data: settings } = trpc.settings.getAll.useQuery();

  return (
    <footer style={{ background: "var(--bg-surface)", borderTop: "1px solid var(--border-subtle)" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="text-sm font-bold tracking-[0.12em] uppercase mb-4" style={{ color: "var(--accent-gold)" }}>
              QLEVAH.CUTZ
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Where precision meets style. Premium grooming experiences crafted with artistry since 2018.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-muted)" }}>
              Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.address || "123 Luxury Lane, Nairobi, Kenya"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="flex-shrink-0" style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.phone || "+254 700 123 456"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0" style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.email || "hello@qlevahcutz.com"}
                </span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-muted)" }}>
              Opening Hours
            </h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <Clock size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.opening_hours || "Mon-Fri: 8AM-8PM\nSat: 9AM-6PM\nSun: 10AM-4PM"}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: "var(--text-muted)" }}>
              Quick Links
            </h4>
            <div className="space-y-2">
              <Link to="/" className="block text-sm transition-colors hover:text-[var(--accent-gold)]" style={{ color: "var(--text-secondary)" }}>Home</Link>
              <Link to="/reviews" className="block text-sm transition-colors hover:text-[var(--accent-gold)]" style={{ color: "var(--text-secondary)" }}>Reviews</Link>
              <Link to="/book" className="block text-sm transition-colors hover:text-[var(--accent-gold)]" style={{ color: "var(--text-secondary)" }}>Book Now</Link>
              <Link to="/careers" className="block text-sm transition-colors hover:text-[var(--accent-gold)]" style={{ color: "var(--text-secondary)" }}>Careers</Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid var(--border-subtle)" }}>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            &copy; {new Date().getFullYear()} Qlevah.Cutz. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={`https://wa.me/${(settings?.social_whatsapp || "+254700123456").replace(/\+/g, "")}`} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[var(--accent-gold)]" style={{ color: "var(--text-muted)" }}>
              <MessageCircle size={18} />
            </a>
            <a href={`https://instagram.com/${(settings?.social_instagram || "@qlevahcutz").replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[var(--accent-gold)]" style={{ color: "var(--text-muted)" }}>
              <Instagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
