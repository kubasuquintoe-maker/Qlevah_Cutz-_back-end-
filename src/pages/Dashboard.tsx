import { useState } from "react";
import { Routes, Route, Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/providers/trpc";
import CountUp from "react-countup";
import {
  LayoutDashboard, Calendar, CreditCard, Star, Briefcase,
  Image, Users, Scissors, BarChart3, Settings, LogOut,
  TrendingUp, TrendingDown, CheckCircle, XCircle, Eye,
  Trash2, ArrowLeft, Clock
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer,
  LineChart, Line
} from "recharts";

const tabs = [
  { id: "", label: "Overview", icon: LayoutDashboard },
  { id: "bookings", label: "Bookings", icon: Calendar },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "applications", label: "Applications", icon: Briefcase },
  { id: "gallery", label: "Gallery", icon: Image },
  { id: "customers", label: "Customers", icon: Users },
  { id: "barbers", label: "Barbers", icon: Scissors },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "settings", label: "Settings", icon: Settings },
];

// ─── Stat Card ──────────────────────────────────────────────────────
function StatCard({ label, value, trend, icon: Icon }: { label: string; value: number | string; trend?: number; icon: React.ElementType }) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "var(--accent-gold-dim)" }}>
          <Icon size={18} style={{ color: "var(--accent-gold)" }} />
        </div>
        {trend !== undefined && (
          <span className={`flex items-center gap-1 text-xs font-medium ${trend >= 0 ? "text-green-400" : "text-red-400"}`}>
            {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-2xl font-light mb-1" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--text-primary)" }}>
        {typeof value === "number" ? <CountUp end={value} duration={2.5} separator="," /> : value}
      </p>
      <p className="text-xs uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{label}</p>
    </div>
  );
}

// ─── Overview ───────────────────────────────────────────────────────
function OverviewPage() {
  const { data: stats } = trpc.analytics.overview.useQuery();
  const { data: bookingsList } = trpc.booking.list.useQuery();
  const { data: reviewsList } = trpc.review.list.useQuery();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Bookings" value={stats?.totalBookings ?? 0} trend={12} icon={Calendar} />
        <StatCard label="Revenue" value={`$${(stats?.totalRevenue ?? 0).toLocaleString()}`} trend={8} icon={CreditCard} />
        <StatCard label="Avg Rating" value={stats?.avgRating ?? "0"} icon={Star} />
        <StatCard label="Pending" value={stats?.pendingBookings ?? 0} icon={Clock} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card">
          <h3 className="text-sm font-medium mb-4">Recent Bookings</h3>
          <div className="space-y-3">
            {(bookingsList ?? []).slice(0, 5).map((b) => (
              <div key={b.id} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <div>
                  <p className="text-sm font-medium">{b.customerName}</p>
                  <p className="text-xs" style={{ color: "var(--text-muted)" }}>{b.bookingDate ? new Date(b.bookingDate).toLocaleDateString() : "-"} at {b.bookingTime ?? "-"}</p>
                </div>
                <span className={`status-badge ${b.status}`}>{b.status}</span>
              </div>
            ))}
            {(!bookingsList || bookingsList.length === 0) && (
              <p className="text-sm text-center py-4" style={{ color: "var(--text-muted)" }}>No bookings yet</p>
            )}
          </div>
        </div>

        <div className="glass-card">
          <h3 className="text-sm font-medium mb-4">Recent Reviews</h3>
          <div className="space-y-3">
            {(reviewsList ?? []).slice(0, 5).map((r) => (
              <div key={r.id} className="flex items-start gap-3 py-2" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs flex-shrink-0" style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}>
                  {r.customerName.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{r.customerName}</p>
                  <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{r.comment}</p>
                </div>
                <span className={`status-badge ${r.status}`}>{r.status}</span>
              </div>
            ))}
            {(!reviewsList || reviewsList.length === 0) && (
              <p className="text-sm text-center py-4" style={{ color: "var(--text-muted)" }}>No reviews yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Bookings ───────────────────────────────────────────────────────
function BookingsPage() {
  const [filter, setFilter] = useState("");
  const { data: bookingsList, refetch } = trpc.booking.list.useQuery();
  const updateBooking = trpc.booking.update.useMutation({ onSuccess: () => refetch() });
  const deleteBooking = trpc.booking.delete.useMutation({ onSuccess: () => refetch() });

  const filtered = (bookingsList ?? []).filter((b) =>
    !filter || b.status === filter || b.customerName.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {["", "pending", "confirmed", "completed", "cancelled"].map((s) => (
          <button
            key={s} onClick={() => setFilter(s)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{
              background: filter === s ? "var(--accent-gold-dim)" : "transparent",
              border: `1px solid ${filter === s ? "rgba(200,164,92,0.3)" : "var(--border-subtle)"}`,
              color: filter === s ? "var(--accent-gold)" : "var(--text-muted)",
            }}
          >
            {s || "All"}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ background: "var(--bg-elevated)" }}>
              {["Customer", "Service", "Date", "Time", "Status", "Payment", "Actions"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td className="px-4 py-3 text-sm">{b.customerName}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{b.serviceId}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{b.bookingDate ? new Date(b.bookingDate).toLocaleDateString() : "-"}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{b.bookingTime ?? "-"}</td>
                <td className="px-4 py-3"><span className={`status-badge ${b.status}`}>{b.status}</span></td>
                <td className="px-4 py-3"><span className={`status-badge ${b.paymentStatus}`}>{b.paymentStatus}</span></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => updateBooking.mutate({ id: b.id, status: "confirmed" })} className="p-1.5 rounded hover:bg-green-500/10" title="Confirm">
                      <CheckCircle size={14} className="text-green-400" />
                    </button>
                    <button onClick={() => updateBooking.mutate({ id: b.id, status: "completed" })} className="p-1.5 rounded hover:bg-blue-500/10" title="Complete">
                      <CheckCircle size={14} className="text-blue-400" />
                    </button>
                    <button onClick={() => deleteBooking.mutate({ id: b.id })} className="p-1.5 rounded hover:bg-red-500/10" title="Delete">
                      <Trash2 size={14} className="text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Payments ───────────────────────────────────────────────────────
function PaymentsPage() {
  const { data: paymentsList } = trpc.payment.list.useQuery();

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr style={{ background: "var(--bg-elevated)" }}>
              {["ID", "Amount", "Phone", "Receipt", "Status", "Date"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(paymentsList ?? []).map((p) => (
              <tr key={p.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td className="px-4 py-3 text-sm">#{p.id}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--accent-gold)" }}>${p.amount}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{p.phoneNumber}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{p.mpesaReceipt ?? "-"}</td>
                <td className="px-4 py-3"><span className={`status-badge ${p.status}`}>{p.status}</span></td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-muted)" }}>
                  {new Date(p.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Reviews ────────────────────────────────────────────────────────
function ReviewsPage() {
  const [filter, setFilter] = useState("");
  const { data: reviewsList, refetch } = trpc.review.list.useQuery();
  const updateReview = trpc.review.update.useMutation({ onSuccess: () => refetch() });
  const deleteReview = trpc.review.delete.useMutation({ onSuccess: () => refetch() });

  const filtered = (reviewsList ?? []).filter((r) => !filter || r.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {["", "pending", "approved", "rejected"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{ background: filter === s ? "var(--accent-gold-dim)" : "transparent", border: `1px solid ${filter === s ? "rgba(200,164,92,0.3)" : "var(--border-subtle)"}`, color: filter === s ? "var(--accent-gold)" : "var(--text-muted)" }}
          >{s || "All"}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((r) => (
          <div key={r.id} className="glass-card">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}>
                  {r.customerName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium">{r.customerName}</p>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={10} fill={i < r.rating ? "var(--accent-gold)" : "none"} style={{ color: i < r.rating ? "var(--accent-gold)" : "var(--text-muted)" }} />
                    ))}
                  </div>
                </div>
              </div>
              <span className={`status-badge ${r.status}`}>{r.status}</span>
            </div>
            <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{r.comment}</p>
            <div className="flex items-center gap-2">
              <button onClick={() => updateReview.mutate({ id: r.id, status: "approved" })} className="p-1.5 rounded hover:bg-green-500/10" title="Approve">
                <CheckCircle size={14} className="text-green-400" />
              </button>
              <button onClick={() => updateReview.mutate({ id: r.id, status: "rejected" })} className="p-1.5 rounded hover:bg-red-500/10" title="Reject">
                <XCircle size={14} className="text-red-400" />
              </button>
              <button onClick={() => deleteReview.mutate({ id: r.id })} className="p-1.5 rounded hover:bg-red-500/10" title="Delete">
                <Trash2 size={14} className="text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Applications ───────────────────────────────────────────────────
function ApplicationsPage() {
  const [filter, setFilter] = useState("");
  const { data: appsList, refetch } = trpc.application.list.useQuery();
  const updateApp = trpc.application.update.useMutation({ onSuccess: () => refetch() });
  const deleteApp = trpc.application.delete.useMutation({ onSuccess: () => refetch() });

  const filtered = (appsList ?? []).filter((a) => !filter || a.status === filter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {["", "new", "under_review", "approved", "rejected"].map((s) => (
          <button key={s} onClick={() => setFilter(s)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
            style={{ background: filter === s ? "var(--accent-gold-dim)" : "transparent", border: `1px solid ${filter === s ? "rgba(200,164,92,0.3)" : "var(--border-subtle)"}`, color: filter === s ? "var(--accent-gold)" : "var(--text-muted)" }}
          >{s.replace("_", " ") || "All"}</button>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead><tr style={{ background: "var(--bg-elevated)" }}>
            {["Name", "Position", "Experience", "Status", "Actions"].map((h) => (
              <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a.id} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                <td className="px-4 py-3 text-sm">{a.name}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{a.position}</td>
                <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{a.experience}</td>
                <td className="px-4 py-3"><span className={`status-badge ${a.status}`}>{a.status.replace("_", " ")}</span></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => updateApp.mutate({ id: a.id, status: "under_review" })} className="p-1.5 rounded hover:bg-blue-500/10" title="Review"><Eye size={14} className="text-blue-400" /></button>
                    <button onClick={() => updateApp.mutate({ id: a.id, status: "approved" })} className="p-1.5 rounded hover:bg-green-500/10" title="Approve"><CheckCircle size={14} className="text-green-400" /></button>
                    <button onClick={() => updateApp.mutate({ id: a.id, status: "rejected" })} className="p-1.5 rounded hover:bg-red-500/10" title="Reject"><XCircle size={14} className="text-red-400" /></button>
                    <button onClick={() => deleteApp.mutate({ id: a.id })} className="p-1.5 rounded hover:bg-red-500/10" title="Delete"><Trash2 size={14} className="text-red-400" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Gallery ────────────────────────────────────────────────────────
function GalleryPage() {
  const { data: galleryItems, refetch } = trpc.gallery.list.useQuery();
  const deleteItem = trpc.gallery.delete.useMutation({ onSuccess: () => refetch() });

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {(galleryItems ?? []).map((item) => (
          <div key={item.id} className="relative group rounded-xl overflow-hidden aspect-square" style={{ border: "1px solid var(--border-subtle)" }}>
            <img src={item.imageUrl} alt={item.caption ?? ""} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
              <p className="text-sm font-medium mb-2">{item.caption}</p>
              <button onClick={() => deleteItem.mutate({ id: item.id })} className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/40 transition-colors">
                <Trash2 size={16} className="text-red-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Analytics ──────────────────────────────────────────────────────
function AnalyticsPage() {
  const { data: overview } = trpc.analytics.overview.useQuery();
  const { data: bookingsTrend } = trpc.analytics.bookingsOverTime.useQuery();
  trpc.analytics.revenueTrend.useQuery();
  const { data: servicePop } = trpc.analytics.servicePopularity.useQuery();
  const { data: peakHours } = trpc.analytics.peakHours.useQuery();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Weekly Bookings" value={overview?.totalBookings ?? 0} icon={Calendar} />
        <StatCard label="Revenue" value={`$${(overview?.totalRevenue ?? 0).toLocaleString()}`} icon={CreditCard} />
        <StatCard label="Avg Rating" value={overview?.avgRating ?? "0"} icon={Star} />
        <StatCard label="Repeat Customers" value={0} icon={Users} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card">
          <h3 className="text-sm font-medium mb-4">Bookings Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={bookingsTrend ?? []}>
              <defs><linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#C8A45C" stopOpacity={0.3} /><stop offset="95%" stopColor="#C8A45C" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", borderRadius: 8, fontSize: 12 }} />
              <Area type="monotone" dataKey="count" stroke="#C8A45C" strokeWidth={2} fill="url(#gold)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card">
          <h3 className="text-sm font-medium mb-4">Service Popularity</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={servicePop ?? []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="service" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="count" fill="#C8A45C" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card">
          <h3 className="text-sm font-medium mb-4">Peak Hours</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={peakHours ?? []}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
              <XAxis dataKey="hour" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", borderRadius: 8, fontSize: 12 }} />
              <Line type="monotone" dataKey="count" stroke="#C8A45C" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card">
          <h3 className="text-sm font-medium mb-4">Customer Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={[{ name: "New", value: 65 }, { name: "Returning", value: 35 }]} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                <Cell fill="#C8A45C" /><Cell fill="#4A90D9" />
              </Pie>
              <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)", borderRadius: 8, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-secondary)" }}><span className="w-2 h-2 rounded-full" style={{ background: "#C8A45C" }} /> New 65%</span>
            <span className="flex items-center gap-1 text-xs" style={{ color: "var(--text-secondary)" }}><span className="w-2 h-2 rounded-full" style={{ background: "#4A90D9" }} /> Returning 35%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Settings ───────────────────────────────────────────────────────
function SettingsPage() {
  const { data: settings, refetch } = trpc.settings.getAll.useQuery();
  const setSetting = trpc.settings.set.useMutation({ onSuccess: () => refetch() });
  const [localSettings, setLocalSettings] = useState<Record<string, string>>({});

  const handleSave = (key: string) => {
    const value = localSettings[key];
    if (value !== undefined) {
      setSetting.mutate({ key, value });
    }
  };

  const handleChange = (key: string, value: string) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
  };

  const settingFields = [
    { key: "business_name", label: "Business Name" },
    { key: "address", label: "Address" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "opening_hours", label: "Opening Hours" },
    { key: "social_whatsapp", label: "WhatsApp Number" },
    { key: "social_instagram", label: "Instagram Handle" },
  ];

  return (
    <div className="max-w-2xl">
      <h3 className="text-sm font-medium mb-6">Business Settings</h3>
      <div className="space-y-5">
        {settingFields.map((field) => (
          <div key={field.key}>
            <label className="text-xs font-medium uppercase tracking-wider mb-2 block" style={{ color: "var(--text-muted)" }}>
              {field.label}
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                className="input-dark flex-1"
                defaultValue={settings?.[field.key] ?? ""}
                onChange={(e) => handleChange(field.key, e.target.value)}
              />
              <button onClick={() => handleSave(field.key)} className="btn-gold px-4">Save</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Customers ──────────────────────────────────────────────────────
function CustomersPage() {
  const { data: bookingsList } = trpc.booking.list.useQuery();
  const customers = (bookingsList ?? []).reduce((acc, b) => {
    if (!acc[b.customerPhone]) {
      acc[b.customerPhone] = { name: b.customerName, phone: b.customerPhone, email: b.customerEmail, bookings: 0 };
    }
    acc[b.customerPhone].bookings++;
    return acc;
  }, {} as Record<string, { name: string; phone: string; email: string | null; bookings: number }>);

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead><tr style={{ background: "var(--bg-elevated)" }}>
          {["Name", "Phone", "Email", "Bookings"].map((h) => (
            <th key={h} className="text-left px-4 py-3 text-xs font-medium uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>{h}</th>
          ))}
        </tr></thead>
        <tbody>
          {Object.values(customers).map((c, i) => (
            <tr key={i} className="transition-colors hover:bg-white/[0.02]" style={{ borderBottom: "1px solid var(--border-subtle)" }}>
              <td className="px-4 py-3 text-sm font-medium">{c.name}</td>
              <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{c.phone}</td>
              <td className="px-4 py-3 text-sm" style={{ color: "var(--text-secondary)" }}>{c.email ?? "-"}</td>
              <td className="px-4 py-3"><span className="status-badge pending">{c.bookings}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Barbers ────────────────────────────────────────────────────────
function BarbersPage() {
  const { data: barbersList, refetch } = trpc.barber.list.useQuery();
  const updateBarber = trpc.barber.update.useMutation({ onSuccess: () => refetch() });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {(barbersList ?? []).map((b) => (
        <div key={b.id} className="glass-card">
          <div className="flex items-center gap-4 mb-4">
            <img src={b.photo ?? "/assets/barber-1.jpg"} alt={b.name} className="w-14 h-14 rounded-xl object-cover" />
            <div>
              <h3 className="text-sm font-medium">{b.name}</h3>
              <p className="text-xs" style={{ color: "var(--accent-gold)" }}>{b.role}</p>
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>{b.experience} years</p>
            </div>
          </div>
          <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>{b.bio}</p>
          <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{b.specialties}</p>
          <div className="flex gap-2">
            <button onClick={() => updateBarber.mutate({ id: b.id, isActive: false })} className="btn-outline flex-1 text-xs py-2">
              <Trash2 size={12} className="inline mr-1" /> Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Main Dashboard ─────────────────────────────────────────────────
export default function Dashboard() {
  const { user, isAuthenticated, isLoading, logout } = useAuth({ redirectOnUnauthenticated: true });
  const location = useLocation();
  const navigate = useNavigate();
  const currentTab = location.pathname.replace("/dashboard/", "").replace("/dashboard", "");

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--bg-void)" }}>
        <div className="shimmer w-12 h-12 rounded-lg" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen flex" style={{ background: "var(--bg-void)" }}>
      {/* Sidebar */}
      <aside
        className="hidden lg:flex flex-col w-64 fixed h-full"
        style={{ background: "var(--bg-surface)", borderRight: "1px solid var(--border-subtle)" }}
      >
        <div className="p-6">
          <Link to="/" className="text-sm font-bold tracking-[0.12em] uppercase" style={{ color: "var(--accent-gold)" }}>
            QLEVAH.CUTZ
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {tabs.map((tab) => (
            <Link
              key={tab.id}
              to={`/dashboard/${tab.id}`}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all"
              style={{
                background: currentTab === tab.id ? "var(--accent-gold-dim)" : "transparent",
                color: currentTab === tab.id ? "var(--accent-gold)" : "var(--text-secondary)",
                border: `1px solid ${currentTab === tab.id ? "rgba(200,164,92,0.3)" : "transparent"}`,
              }}
            >
              <tab.icon size={16} />
              {tab.label}
            </Link>
          ))}
        </nav>

        <div className="p-4" style={{ borderTop: "1px solid var(--border-subtle)" }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs" style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}>
              {user?.name?.charAt(0) ?? "A"}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name ?? "Admin"}</p>
              <p className="text-xs capitalize" style={{ color: "var(--text-muted)" }}>{user?.role ?? "admin"}</p>
            </div>
          </div>
          <button onClick={logout} className="flex items-center gap-2 text-xs w-full px-3 py-2 rounded-lg transition-colors hover:bg-white/5" style={{ color: "var(--text-muted)" }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 px-4 py-3 flex items-center justify-between" style={{ background: "var(--bg-surface)", borderBottom: "1px solid var(--border-subtle)" }}>
        <Link to="/" className="text-sm font-bold tracking-[0.12em] uppercase" style={{ color: "var(--accent-gold)" }}>QLEVAH.CUTZ</Link>
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs" style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}>
            {user?.name?.charAt(0) ?? "A"}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-14 lg:pt-0">
        <div className="p-6 lg:p-8 max-w-[1400px]">
          <div className="flex items-center gap-3 mb-6">
            <button onClick={() => navigate("/")} className="p-2 rounded-lg hover:bg-white/5 transition-colors" style={{ color: "var(--text-muted)" }}>
              <ArrowLeft size={18} />
            </button>
            <h1 className="text-xl font-normal" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {tabs.find((t) => t.id === currentTab)?.label ?? "Overview"}
            </h1>
          </div>

          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="bookings" element={<BookingsPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="reviews" element={<ReviewsPage />} />
            <Route path="applications" element={<ApplicationsPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="barbers" element={<BarbersPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
