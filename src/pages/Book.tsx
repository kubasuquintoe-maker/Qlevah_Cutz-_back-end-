import { useState } from "react";
import { Link } from "react-router";
import { trpc } from "@/providers/trpc";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { Calendar, Clock, User, Phone, Mail, Scissors, StickyNote, CheckCircle, CreditCard, Banknote } from "lucide-react";

type BookingStep = "form" | "payment" | "success";

export default function Book() {
  const [step, setStep] = useState<BookingStep>("form");
  const [bookingId, setBookingId] = useState<number | null>(null);
  const [paymentId, setPaymentId] = useState<number | null>(null);
  const [, setPhone] = useState("");
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    serviceId: 0,
    barberId: 0,
    bookingDate: "",
    bookingTime: "",
    notes: "",
  });

  const { data: services } = trpc.service.list.useQuery();
  const { data: barbers } = trpc.barber.list.useQuery();
  const createBooking = trpc.booking.create.useMutation({
    onSuccess: (data) => {
      setBookingId(data.id);
      setPhone(data.customerPhone);
      setStep("payment");
    },
  });
  const initiatePayment = trpc.payment.initiateMpesa.useMutation({
    onSuccess: (data) => {
      setPaymentId(data.paymentId);
    },
  });
  const mockCallback = trpc.payment.mockCallback.useMutation({
    onSuccess: () => {
      setStep("success");
    },
  });

  const selectedService = services?.find((s) => s.id === form.serviceId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking.mutate({
      customerName: form.customerName,
      customerEmail: form.customerEmail || undefined,
      customerPhone: form.customerPhone,
      serviceId: form.serviceId,
      barberId: form.barberId || undefined,
      bookingDate: form.bookingDate,
      bookingTime: form.bookingTime,
      notes: form.notes || undefined,
    });
  };

  const handlePayment = () => {
    if (!bookingId || !selectedService) return;
    initiatePayment.mutate({
      phone: form.customerPhone,
      amount: Number(selectedService.price),
      bookingId,
    });
  };

  const handleMockPay = (success: boolean) => {
    if (!paymentId) return;
    mockCallback.mutate({ paymentId, success });
  };

  const timeSlots = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
    "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
    "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
  ];

  return (
    <div style={{ background: "var(--bg-void)", minHeight: "100vh" }}>
      <Navigation />

      <div className="pt-24 pb-16">
        <div className="max-w-[600px] mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
              Book Appointment
            </p>
            <h1
              className="font-normal"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
              }}
            >
              Reserve Your Spot
            </h1>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-4 mb-10">
            {["Details", "Payment", "Confirmed"].map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                  style={{
                    background: i <= (step === "form" ? 0 : step === "payment" ? 1 : 2) ? "var(--accent-gold)" : "var(--bg-elevated)",
                    color: i <= (step === "form" ? 0 : step === "payment" ? 1 : 2) ? "#0A0A0A" : "var(--text-muted)",
                    border: `1px solid ${i <= (step === "form" ? 0 : step === "payment" ? 1 : 2) ? "var(--accent-gold)" : "var(--border-subtle)"}`,
                  }}
                >
                  {i + 1}
                </div>
                <span className="text-xs hidden sm:inline" style={{ color: "var(--text-secondary)" }}>{s}</span>
                {i < 2 && <div className="w-8 h-px" style={{ background: "var(--border-subtle)" }} />}
              </div>
            ))}
          </div>

          {/* Form Step */}
          {step === "form" && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                  <User size={12} /> Full Name *
                </label>
                <input
                  type="text" className="input-dark" placeholder="John Doe"
                  value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                  <Phone size={12} /> Phone Number *
                </label>
                <input
                  type="tel" className="input-dark" placeholder="+254 700 000 000"
                  value={form.customerPhone} onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                  <Mail size={12} /> Email (optional)
                </label>
                <input
                  type="email" className="input-dark" placeholder="john@example.com"
                  value={form.customerEmail} onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                  <Scissors size={12} /> Service *
                </label>
                <select
                  className="input-dark"
                  value={form.serviceId} onChange={(e) => setForm({ ...form, serviceId: Number(e.target.value) })}
                  required
                >
                  <option value={0}>Select a service</option>
                  {(services ?? []).map((s) => (
                    <option key={s.id} value={s.id}>{s.name} - ${s.price} ({s.duration}min)</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                  <User size={12} /> Preferred Barber
                </label>
                <select
                  className="input-dark"
                  value={form.barberId} onChange={(e) => setForm({ ...form, barberId: Number(e.target.value) })}
                >
                  <option value={0}>No preference</option>
                  {(barbers ?? []).map((b) => (
                    <option key={b.id} value={b.id}>{b.name} - {b.role}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                    <Calendar size={12} /> Date *
                  </label>
                  <input
                    type="date" className="input-dark"
                    value={form.bookingDate} onChange={(e) => setForm({ ...form, bookingDate: e.target.value })}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                    <Clock size={12} /> Time *
                  </label>
                  <select
                    className="input-dark"
                    value={form.bookingTime} onChange={(e) => setForm({ ...form, bookingTime: e.target.value })}
                    required
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider mb-2" style={{ color: "var(--text-muted)" }}>
                  <StickyNote size={12} /> Notes
                </label>
                <textarea
                  className="input-dark" rows={3} placeholder="Any special requests..."
                  value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-gold w-full" disabled={createBooking.isPending}>
                {createBooking.isPending ? "Processing..." : "Continue to Payment"}
              </button>
            </form>
          )}

          {/* Payment Step */}
          {step === "payment" && selectedService && (
            <div className="space-y-6">
              <div className="glass-card">
                <h3 className="text-sm font-medium mb-4">Booking Summary</h3>
                <div className="space-y-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  <div className="flex justify-between">
                    <span>Service</span>
                    <span style={{ color: "var(--text-primary)" }}>{selectedService.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date</span>
                    <span style={{ color: "var(--text-primary)" }}>{form.bookingDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time</span>
                    <span style={{ color: "var(--text-primary)" }}>{form.bookingTime}</span>
                  </div>
                  <div className="h-px my-3" style={{ background: "var(--border-subtle)" }} />
                  <div className="flex justify-between text-base font-medium">
                    <span>Total</span>
                    <span style={{ color: "var(--accent-gold)" }}>${selectedService.price}</span>
                  </div>
                </div>
              </div>

              {!paymentId ? (
                <div className="space-y-4">
                  <button onClick={handlePayment} className="btn-gold w-full flex items-center justify-center gap-2">
                    <CreditCard size={16} /> Pay with M-PESA
                  </button>
                  <button
                    onClick={() => setStep("success")}
                    className="btn-outline w-full flex items-center justify-center gap-2"
                  >
                    <Banknote size={16} /> Pay Cash at Shop
                  </button>
                </div>
              ) : (
                <div className="glass-card text-center">
                  <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                    M-PESA STK Push sent to {form.customerPhone}.<br />
                    Enter your PIN to complete payment.
                  </p>
                  <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>
                    (Demo mode - click a button below to simulate)
                  </p>
                  <div className="flex gap-3">
                    <button onClick={() => handleMockPay(true)} className="btn-gold flex-1">
                      Simulate Success
                    </button>
                    <button onClick={() => handleMockPay(false)} className="btn-outline flex-1" style={{ borderColor: "var(--accent-red)", color: "var(--accent-red)" }}>
                      Simulate Fail
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Success Step */}
          {step === "success" && (
            <div className="text-center">
              <CheckCircle size={64} className="mx-auto mb-6" style={{ color: "#48BB78" }} />
              <h2
                className="font-normal mb-4"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem" }}
              >
                Booking Confirmed!
              </h2>
              <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>
                Your appointment has been scheduled successfully.
              </p>
              <p className="text-sm mb-8" style={{ color: "var(--text-muted)" }}>
                {selectedService?.name} on {form.bookingDate} at {form.bookingTime}
              </p>
              <Link to="/" className="btn-gold">Back to Home</Link>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <FloatingActions />
    </div>
  );
}
