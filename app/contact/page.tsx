import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Phone, MapPin, Clock, MessageCircle, Share2, Globe, Mail } from "lucide-react";

const WA_LINK = "https://wa.me/26771234567?text=Hi%20Veetro's!%20I'd%20like%20to%20make%20an%20enquiry.";

const hours = [
  { day: "Monday – Thursday", time: "10:00 – 21:30" },
  { day: "Friday – Saturday", time: "10:00 – 22:30" },
  { day: "Sunday", time: "11:00 – 21:00" },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main style={{ background: "#050505" }}>
        {/* Header */}
        <div style={{ padding: "120px 24px 60px", textAlign: "center", background: "#0a0a0a", position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(0,102,255,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "12px" }}>Get In Touch</p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 8vw, 90px)", color: "#fff", lineHeight: 0.95, marginBottom: "16px" }}>
            FIND US.<br />FEED US.
          </h1>
          <p style={{ color: "#b8b8b8", fontSize: "16px" }}>Come in, call, or order from your couch. We're here.</p>
        </div>

        {/* Main content */}
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "60px 24px 80px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px" }} className="contact-grid">

            {/* Info */}
            <div>
              {/* Location */}
              <div style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "28px", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(0,102,255,0.1)", border: "1px solid rgba(0,102,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <MapPin size={20} style={{ color: "#0066ff" }} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", color: "#fff", marginBottom: "8px" }}>Location</h3>
                    <p style={{ color: "#b8b8b8", fontSize: "15px", lineHeight: 1.7 }}>
                      Plot 123, Main Mall<br />
                      Gaborone, Botswana
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "28px", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(0,102,255,0.1)", border: "1px solid rgba(0,102,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Phone size={20} style={{ color: "#0066ff" }} />
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", color: "#fff", marginBottom: "8px" }}>Phone</h3>
                    <a href="tel:+26771234567" style={{ color: "#b8b8b8", textDecoration: "none", fontSize: "15px", display: "block", marginBottom: "6px" }}>+267 71 234 567</a>
                    <a href="tel:+26774567890" style={{ color: "#b8b8b8", textDecoration: "none", fontSize: "15px" }}>+267 74 567 890</a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "28px", marginBottom: "20px" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(0,102,255,0.1)", border: "1px solid rgba(0,102,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Clock size={20} style={{ color: "#0066ff" }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", color: "#fff", marginBottom: "16px" }}>Operating Hours</h3>
                    {hours.map((h) => (
                      <div key={h.day} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                        <span style={{ color: "#b8b8b8", fontSize: "14px" }}>{h.day}</span>
                        <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Social */}
              <div style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "28px" }}>
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "20px", color: "#fff", marginBottom: "20px" }}>Follow Us</h3>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <a href="https://instagram.com/veetros" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 20px", textDecoration: "none", color: "#fff", fontSize: "14px", fontWeight: 600 }}>
                    <Share2 size={18} /> Instagram
                  </a>
                  <a href="https://facebook.com/veetros" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "12px 20px", textDecoration: "none", color: "#fff", fontSize: "14px", fontWeight: 600 }}>
                    <Globe size={18} /> Facebook
                  </a>
                </div>
              </div>
            </div>

            {/* Map + WhatsApp */}
            <div>
              {/* Map */}
              <div style={{ borderRadius: "12px", overflow: "hidden", marginBottom: "20px", height: "360px", background: "#111", border: "1px solid rgba(255,255,255,0.06)" }}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3629.5!2d25.9078!3d-24.6545!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDM5JzE2LjIiUyAyNcKwNTQnMjguMSJF!5e0!3m2!1sen!2sbw!4v1635000000000!5m2!1sen!2sbw"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.1)" }}
                  allowFullScreen
                  loading="lazy"
                  title="Veetro's Location"
                />
              </div>

              {/* WhatsApp order CTA */}
              <div style={{ background: "linear-gradient(135deg, rgba(37,211,102,0.08) 0%, rgba(37,211,102,0.02) 100%)", border: "1px solid rgba(37,211,102,0.2)", borderRadius: "12px", padding: "32px", textAlign: "center", marginBottom: "20px" }}>
                <MessageCircle size={36} style={{ color: "#25D366", margin: "0 auto 16px", display: "block" }} />
                <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px", color: "#fff", marginBottom: "10px" }}>ORDER ON WHATSAPP</h3>
                <p style={{ color: "#b8b8b8", fontSize: "14px", marginBottom: "24px", lineHeight: 1.6 }}>
                  The easiest way to order. Message us your order and we'll confirm in minutes.
                </p>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#25D366", color: "#fff", padding: "14px 28px", borderRadius: "8px", fontWeight: 700, fontSize: "15px", textDecoration: "none" }}>
                  <MessageCircle size={18} />
                  Start Your Order
                </a>
              </div>

              {/* Email */}
              <div style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "24px" }}>
                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "rgba(0,102,255,0.1)", border: "1px solid rgba(0,102,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Mail size={20} style={{ color: "#0066ff" }} />
                  </div>
                  <div>
                    <p style={{ fontSize: "12px", color: "#555", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "4px" }}>Email</p>
                    <a href="mailto:hello@veetros.co.bw" style={{ color: "#fff", textDecoration: "none", fontSize: "15px" }}>hello@veetros.co.bw</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.05)", padding: "60px 24px", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 56px)", color: "#fff", marginBottom: "16px" }}>
            WE'RE ALWAYS FIRING
          </h2>
          <p style={{ color: "#b8b8b8", fontSize: "16px", marginBottom: "32px" }}>
            Whether it's a quick lunch, a family dinner, or a birthday feast — Veetro's has your table.
          </p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#0066ff", color: "#fff", padding: "16px 36px", borderRadius: "6px", fontWeight: 700, fontSize: "15px", textDecoration: "none" }}>
            <MessageCircle size={18} /> Book via WhatsApp
          </a>
        </div>
      </main>
      <Footer />
      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
