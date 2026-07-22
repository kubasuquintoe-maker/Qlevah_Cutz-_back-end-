import { useState } from "react";
import { trpc } from "@/providers/trpc";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { Star, Send, CheckCircle } from "lucide-react";

const tabs = ["All", "5 Stars", "4 Stars", "3 Stars", "Recent"];

export default function Reviews() {
  const [activeTab, setActiveTab] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", rating: 5, comment: "" });

  const { data: reviews, refetch } = trpc.review.list.useQuery(
    activeTab === "All" || activeTab === "Recent"
      ? { status: "approved" }
      : { status: "approved", rating: parseInt(activeTab) }
  );
  const { data: stats } = trpc.review.stats.useQuery();
  const createReview = trpc.review.create.useMutation({
    onSuccess: () => {
      setSubmitted(true);
      setForm({ name: "", email: "", rating: 5, comment: "" });
      refetch();
      setTimeout(() => {
        setShowForm(false);
        setSubmitted(false);
      }, 3000);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createReview.mutate({
      customerName: form.name,
      customerEmail: form.email || undefined,
      rating: form.rating,
      comment: form.comment,
    });
  };

  const filteredReviews = activeTab === "Recent"
    ? (reviews ?? []).slice(0, 5)
    : (reviews ?? []);

  return (
    <div style={{ background: "var(--bg-void)", minHeight: "100vh" }}>
      <Navigation />

      <div className="pt-24 pb-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          {/* Header */}
          <div className="text-center mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
              Reviews
            </p>
            <h1
              className="font-normal mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
              }}
            >
              Customer Reviews
            </h1>
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="text-center">
                <p className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--accent-gold)" }}>
                  {stats?.average ?? "0"}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Average Rating</p>
              </div>
              <div className="w-px h-10" style={{ background: "var(--border-subtle)" }} />
              <div className="text-center">
                <p className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--accent-gold)" }}>
                  {stats?.total ?? 0}
                </p>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>Total Reviews</p>
              </div>
            </div>
            <button onClick={() => setShowForm(true)} className="btn-gold inline-flex items-center gap-2">
              <Send size={14} /> Write a Review
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-4 py-2 rounded-lg text-xs font-medium transition-all"
                style={{
                  background: activeTab === tab ? "var(--accent-gold-dim)" : "transparent",
                  border: `1px solid ${activeTab === tab ? "rgba(200,164,92,0.3)" : "var(--border-subtle)"}`,
                  color: activeTab === tab ? "var(--accent-gold)" : "var(--text-muted)",
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Review Form Modal */}
          {showForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}>
              <div className="w-full max-w-md rounded-2xl p-6" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle size={48} className="mx-auto mb-4" style={{ color: "#48BB78" }} />
                    <h3 className="text-lg font-medium mb-2">Thank You!</h3>
                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                      Your review has been submitted and is pending approval.
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-medium">Write a Review</h3>
                      <button onClick={() => setShowForm(false)} className="text-sm" style={{ color: "var(--text-muted)" }}>✕</button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <input
                        type="text"
                        placeholder="Your Name"
                        className="input-dark"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                      />
                      <input
                        type="email"
                        placeholder="Email (optional)"
                        className="input-dark"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-sm" style={{ color: "var(--text-secondary)" }}>Rating:</span>
                        {Array.from({ length: 5 }).map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setForm({ ...form, rating: i + 1 })}
                          >
                            <Star
                              size={20}
                              fill={i < form.rating ? "var(--accent-gold)" : "none"}
                              style={{ color: i < form.rating ? "var(--accent-gold)" : "var(--text-muted)" }}
                            />
                          </button>
                        ))}
                      </div>
                      <textarea
                        placeholder="Your review..."
                        className="input-dark"
                        rows={4}
                        value={form.comment}
                        onChange={(e) => setForm({ ...form, comment: e.target.value })}
                        required
                      />
                      <button type="submit" className="btn-gold w-full" disabled={createReview.isPending}>
                        {createReview.isPending ? "Submitting..." : "Submit Review"}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <div key={review.id} className="glass-card">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, si) => (
                    <Star
                      key={si}
                      size={14}
                      fill={si < review.rating ? "var(--accent-gold)" : "none"}
                      style={{ color: si < review.rating ? "var(--accent-gold)" : "var(--text-muted)" }}
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  &ldquo;{review.comment}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                      style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}
                    >
                      {review.customerName.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{review.customerName}</span>
                  </div>
                  {review.isVerified && (
                    <span className="text-xs flex items-center gap-1" style={{ color: "var(--accent-gold)" }}>
                      <CheckCircle size={12} /> Verified
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
      <FloatingActions />
    </div>
  );
}
