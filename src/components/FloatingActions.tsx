import { MessageCircle, Instagram, Phone } from "lucide-react";
import { trpc } from "@/providers/trpc";

export default function FloatingActions() {
  const { data: settings } = trpc.settings.getAll.useQuery();
  const whatsapp = settings?.social_whatsapp || "+254700123456";
  const instagram = settings?.social_instagram || "qlevahcutz";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${whatsapp.replace(/\+/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{ background: "#25D366", color: "white", boxShadow: "0 4px 16px rgba(37,211,102,0.4)" }}
      >
        <MessageCircle size={22} />
      </a>
      <a
        href={`https://instagram.com/${instagram.replace("@", "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{
          background: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
          color: "white",
          boxShadow: "0 4px 16px rgba(220,39,67,0.4)",
        }}
      >
        <Instagram size={22} />
      </a>
      <a
        href={`tel:${whatsapp}`}
        className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
        style={{ background: "var(--accent-gold)", color: "#0A0A0A", boxShadow: "0 4px 16px rgba(200,164,92,0.4)" }}
      >
        <Phone size={22} />
      </a>
    </div>
  );
}
