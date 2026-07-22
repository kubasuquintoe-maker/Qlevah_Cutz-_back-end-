import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { trpc } from "@/providers/trpc";
import ParticleVortex from "@/components/ParticleVortex";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import {
  Scissors, Sparkles, Droplets, Palette, Crown, Star,
  ChevronRight, MapPin, Phone, Mail, Clock
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Scissors: <Scissors size={28} />,
  Sparkles: <Sparkles size={28} />,
  Droplets: <Droplets size={28} />,
  Palette: <Palette size={28} />,
  Crown: <Crown size={28} />,
};

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <ParticleVortex />
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 w-full" style={{ paddingLeft: "10%" }}>
        <div className="max-w-xl">
          <h1
            className="font-light leading-tight mb-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Where Precision<br />
            <span className="text-gradient-gold">Meets Style</span>
          </h1>
          <p className="text-base mb-8 leading-relaxed" style={{ color: "var(--text-secondary)", maxWidth: 480 }}>
            Premium grooming experiences crafted with artistry. Elevate your look with our master barbers.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/book" className="btn-gold inline-flex items-center gap-2">
              Book Appointment <ChevronRight size={14} />
            </Link>
            <Link to="/reviews" className="btn-outline">View Reviews</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const { data: services } = trpc.service.list.useQuery();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24" style={{ background: "var(--bg-void)" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
            Our Services
          </p>
          <h2
            className="font-normal"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Premium Grooming Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(services ?? []).map((service, i) => (
            <div
              key={service.id}
              className={`glass-card group cursor-pointer ${isVisible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div
                className="w-16 h-16 rounded-xl flex items-center justify-center mb-5 transition-colors"
                style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}
              >
                {iconMap[service.icon ?? "Scissors"] ?? <Scissors size={28} />}
              </div>
              <h3 className="text-base font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                {service.name}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                {service.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--accent-gold)" }}>
                  ${service.price}
                </span>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                  {service.duration} min
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const { data: barbers } = trpc.barber.list.useQuery();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
            Our Team
          </p>
          <h2
            className="font-normal"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Meet Our Master Barbers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {(barbers ?? []).map((barber, i) => (
            <div
              key={barber.id}
              className={`group ${isVisible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="glass-card p-0 overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={barber.photo ?? "/assets/barber-1.jpg"}
                    alt={barber.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-medium mb-0.5">{barber.name}</h3>
                  <p className="text-xs mb-2" style={{ color: "var(--accent-gold)" }}>{barber.role}</p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {barber.experience} years experience
                  </p>
                  {barber.specialties && (
                    <p className="text-xs mt-2" style={{ color: "var(--text-muted)" }}>
                      {barber.specialties}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const { data: galleryItems } = trpc.gallery.list.useQuery();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24" style={{ background: "var(--bg-void)" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
            Portfolio
          </p>
          <h2
            className="font-normal"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Our Work
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {(galleryItems ?? []).slice(0, 6).map((item, i) => (
            <div
              key={item.id}
              className={`relative aspect-square overflow-hidden rounded-xl group cursor-pointer ${
                isVisible ? "animate-fade-in" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <img
                src={item.imageUrl}
                alt={item.caption ?? ""}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-end">
                <p className="text-sm font-medium p-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const { data: reviews } = trpc.review.list.useQuery({ status: "approved" });
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24" style={{ background: "var(--bg-surface)" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-14">
          <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
            Testimonials
          </p>
          <h2
            className="font-normal"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              letterSpacing: "-0.01em",
            }}
          >
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(reviews ?? []).slice(0, 6).map((review, i) => (
            <div
              key={review.id}
              className={`glass-card ${isVisible ? "animate-fade-in" : "opacity-0"}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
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
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
                  style={{ background: "var(--accent-gold-dim)", color: "var(--accent-gold)" }}
                >
                  {review.customerName.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium">{review.customerName}</p>
                  {review.isVerified && (
                    <p className="text-xs" style={{ color: "var(--accent-gold)" }}>Verified Customer</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/reviews" className="btn-outline inline-flex items-center gap-2">
            View All Reviews <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { data: settings } = trpc.settings.getAll.useQuery();

  return (
    <section className="py-24" style={{ background: "var(--bg-void)" }}>
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] mb-3" style={{ color: "var(--accent-gold)" }}>
              Get In Touch
            </p>
            <h2
              className="font-normal mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                letterSpacing: "-0.01em",
              }}
            >
              Visit Our Shop
            </h2>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
              Experience luxury grooming at our premium location. Walk-ins welcome, but appointments recommended for the best experience.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin size={18} style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.address || "123 Luxury Lane, Nairobi, Kenya"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.phone || "+254 700 123 456"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.email || "hello@qlevahcutz.com"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} style={{ color: "var(--accent-gold)" }} />
                <span className="text-sm" style={{ color: "var(--text-secondary)" }}>
                  {settings?.opening_hours || "Mon-Fri: 8AM-8PM, Sat: 9AM-6PM, Sun: 10AM-4PM"}
                </span>
              </div>
            </div>
          </div>
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid var(--border-subtle)" }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255281.198919068!2d36.68258760546873!3d-1.30286109489972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf7cf0254b297924c!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 350 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Qlevah.Cutz Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div style={{ background: "var(--bg-void)" }}>
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <TeamSection />
      <GallerySection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
      <FloatingActions />
    </div>
  );
}
