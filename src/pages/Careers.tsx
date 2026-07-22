import { useState } from "react";
import { trpc } from "@/providers/trpc";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { Briefcase, MapPin, DollarSign, CheckCircle, Send } from "lucide-react";

const positions = [
  {
    title: "Senior Barber",
    type: "Full-time",
    location: "Nairobi, Kenya",
    salary: "KES 80,000 - 120,000",
    description: "We are looking for an experienced Senior Barber with at least 5 years of professional experience. You will be responsible for delivering premium haircut services, mentoring junior barbers, and maintaining our high standards of quality.",
    requirements: ["5+ years professional barbering experience", "Expert in fades, tapers, and classic cuts", "Strong client communication skills", "Portfolio of previous work required"],
  },
  {
    title: "Junior Barber",
    type: "Full-time",
    location: "Nairobi, Kenya",
    salary: "KES 35,000 - 55,000",
    description: "Start your career with Qlevah.Cutz! We are hiring passionate Junior Barbers who are eager to learn and grow. You will receive mentorship from our senior team while building your client base.",
    requirements: ["1-2 years experience or barber school graduate", "Basic knowledge of clipper and scissor work", "Eagerness to learn and improve", "Professional appearance and attitude"],
  },
  {
    title: "Receptionist",
    type: "Full-time",
    location: "Nairobi, Kenya",
    salary: "KES 25,000 - 35,000",
    description: "Be the face of Qlevah.Cutz! We need a friendly and organized Receptionist to manage bookings, greet clients, and ensure smooth daily operations.",
    requirements: ["Excellent communication skills", "Experience with booking systems", "Customer service oriented", "Fluent in English and Swahili"],
  },
];

export default function Careers() {
  const [showApply, setShowApply] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", position: "", experience: "", message: "" });

  const createApp = trpc.application.create.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setTimeout(() => {
        setShowApply(null);
        setSubmitted(false);
        setForm({ name: "", email: "", phone: "", position: "", experience: "", message: "" });
      }, 3000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createApp.mutate({
      name: form.name,
      email: form.email,
      phone: form.phone,
      position: form.position,
      experience: form.experience,
      message: form.message,
    });
  };

  return (
    <div style={{ background: "var(--bg-void)", minHeight: "100vh" }}>
      <Navigation />

      <div className="pt-24 pb-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
              Join Our Team
            </p>
            <h1
              className="font-normal mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
              }}
            >
              Careers at Qlevah.Cutz
            </h1>
            <p className="text-sm max-w-lg mx-auto" style={{ color: "var(--text-secondary)" }}>
              Be part of Nairobi&apos;s most premium barbershop. We are always looking for talented individuals who share our passion for excellence.
            </p>
          </div>

          {/* Positions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            {positions.map((pos) => (
              <div key={pos.title} className="glass-card flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}
                  >
                    <Briefcase size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">{pos.title}</h3>
                    <span className="text-xs" style={{ color: "var(--accent-gold)" }}>{pos.type}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mb-4">
                  <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
                    <MapPin size={12} /> {pos.location}
                  </span>
                  <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-muted)" }}>
                    <DollarSign size={12} /> {pos.salary}
                  </span>
                </div>

                <p className="text-sm leading-relaxed mb-4 flex-grow" style={{ color: "var(--text-secondary)" }}>
                  {pos.description}
                </p>

                <div className="mb-4">
                  <p className="text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                    Requirements
                  </p>
                  <ul className="space-y-1">
                    {pos.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs" style={{ color: "var(--text-secondary)" }}>
                        <CheckCircle size={12} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent-gold)" }} />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setShowApply(pos.title);
                    setForm({ ...form, position: pos.title });
                  }}
                  className="btn-gold w-full flex items-center justify-center gap-2"
                >
                  <Send size={14} /> Apply via WhatsApp
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {showApply && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}>
          <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle size={48} className="mx-auto mb-4" style={{ color: "#48BB78" }} />
                <h3 className="text-lg font-medium mb-2">Application Submitted!</h3>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  We will review your application and get back to you soon.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium">Apply for {showApply}</h3>
                  <button onClick={() => setShowApply(null)} className="text-sm" style={{ color: "var(--text-muted)" }}>✕</button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text" placeholder="Full Name" className="input-dark"
                    value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                  />
                  <input
                    type="email" placeholder="Email" className="input-dark"
                    value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                  />
                  <input
                    type="tel" placeholder="Phone Number" className="input-dark"
                    value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                  <select
                    className="input-dark"
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  >
                    <option value="">Experience Level</option>
                    <option value="Entry">Entry Level (0-2 years)</option>
                    <option value="Mid">Mid Level (2-5 years)</option>
                    <option value="Senior">Senior Level (5+ years)</option>
                  </select>
                  <textarea
                    placeholder="Tell us about yourself..."
                    className="input-dark" rows={4}
                    value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  <button type="submit" className="btn-gold w-full" disabled={createApp.isPending}>
                    {createApp.isPending ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      <Footer />
      <FloatingActions />
    </div>
  );
}
