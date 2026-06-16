import Link from "next/link";
import { MessageCircle, Phone, MapPin, Clock, Share2, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0a0a0a",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "60px 24px 32px",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "48px",
            marginBottom: "48px",
          }}
        >
          {/* Brand */}
          <div>
            <div className="logo-flame" style={{ marginBottom: "16px" }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "32px", color: "#fff" }}>
                VEETRO
              </span>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "32px", color: "#d62828" }}>
                'S
              </span>
            </div>
            <p style={{ color: "#b8b8b8", fontSize: "14px", lineHeight: "1.7", maxWidth: "220px" }}>
              Botswana's favourite flame-grilled restaurant. Real fire. Real flavour.
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
              <a href="https://instagram.com/veetros" target="_blank" rel="noopener noreferrer" className="social-icon">
                <Share2 size={20} />
              </a>
              <a href="https://facebook.com/veetros" target="_blank" rel="noopener noreferrer" className="social-icon">
                <Globe size={20} />
              </a>
              <a href="https://wa.me/26771234567" target="_blank" rel="noopener noreferrer" className="social-icon" style={{ background: "rgba(37,211,102,0.1)", borderColor: "rgba(37,211,102,0.3)", color: "#25D366" }}>
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "18px", letterSpacing: "0.1em", color: "#fff", marginBottom: "20px" }}>
              Quick Links
            </h4>
            {[
              { label: "Home", href: "/" },
              { label: "Menu", href: "/menu" },
              { label: "Gallery", href: "/gallery" },
              { label: "About Us", href: "/about" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: "block",
                  color: "#b8b8b8",
                  textDecoration: "none",
                  fontSize: "14px",
                  marginBottom: "10px",
                  transition: "color 0.2s",
                }}
                className="footer-link"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "18px", letterSpacing: "0.1em", color: "#fff", marginBottom: "20px" }}>
              Find Us
            </h4>
            <div style={{ color: "#b8b8b8", fontSize: "14px", lineHeight: "1.8" }}>
              <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                <MapPin size={16} style={{ color: "#0066ff", flexShrink: 0, marginTop: "2px" }} />
                <span>Plot 123, Main Mall<br />Gaborone, Botswana</span>
              </div>
              <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
                <Phone size={16} style={{ color: "#0066ff", flexShrink: 0, marginTop: "2px" }} />
                <span>+267 71 234 567</span>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <Clock size={16} style={{ color: "#0066ff", flexShrink: 0, marginTop: "2px" }} />
                <span>Mon–Sun: 10:00 – 22:00</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "18px", letterSpacing: "0.1em", color: "#fff", marginBottom: "20px" }}>
              Order Direct
            </h4>
            <p style={{ color: "#b8b8b8", fontSize: "14px", marginBottom: "16px", lineHeight: "1.7" }}>
              Skip the queue. Order on WhatsApp and pick up fresh.
            </p>
            <a
              href="https://wa.me/26771234567?text=Hi%20Veetro's!%20I'd%20like%20to%20order."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#25D366",
                color: "#fff",
                padding: "12px 20px",
                borderRadius: "6px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              <MessageCircle size={16} />
              WhatsApp Order
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingTop: "24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <p style={{ color: "#555", fontSize: "13px" }}>
            © 2025 Veetro's Restaurant. All rights reserved.
          </p>
          <p style={{ color: "#555", fontSize: "13px" }}>
            Gaborone, Botswana 🇧🇼
          </p>
        </div>
      </div>

      <style>{`
        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.1);
          color: #b8b8b8;
          text-decoration: none;
          transition: all 0.2s;
        }
        .social-icon:hover { background: rgba(0,102,255,0.15); border-color: rgba(0,102,255,0.4); color: #fff; }
        .footer-link:hover { color: #0066ff !important; }
      `}</style>
    </footer>
  );
}
