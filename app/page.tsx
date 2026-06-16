"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { MessageCircle, ChevronRight, Star, ArrowRight, Flame } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import menuData from "@/data/menu.json";

const WA_LINK = "https://wa.me/26771234567?text=Hi%20Veetro's!%20I'd%20like%20to%20order.";

const BADGE_COLORS: Record<string, { bg: string; color: string }> = {
  "Best Seller": { bg: "rgba(0,102,255,0.2)", color: "#4d9fff" },
  "Family Deal": { bg: "rgba(214,40,40,0.2)", color: "#ff6b6b" },
  "Weekend Only": { bg: "rgba(255,165,0,0.2)", color: "#ffaa00" },
  "Signature": { bg: "rgba(168,85,247,0.2)", color: "#c084fc" },
  "Popular": { bg: "rgba(0,102,255,0.15)", color: "#4d9fff" },
  "New": { bg: "rgba(34,197,94,0.2)", color: "#4ade80" },
};

function Badge({ label }: { label: string }) {
  const colors = BADGE_COLORS[label] || { bg: "rgba(255,255,255,0.1)", color: "#fff" };
  return (
    <span style={{
      display: "inline-block",
      background: colors.bg,
      color: colors.color,
      fontSize: "11px",
      fontWeight: 700,
      padding: "3px 10px",
      borderRadius: "100px",
      letterSpacing: "0.05em",
      textTransform: "uppercase",
    }}>
      {label}
    </span>
  );
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

const testimonials = [
  { name: "Keabetswe M.", rating: 5, text: "The best flame-grilled chicken in Gaborone, no competition. I bring my family every Sunday. The full chicken meal is a masterpiece." },
  { name: "Thabo R.", rating: 5, text: "Veetro's hits different. The wings are unreal and the portions are generous. You always leave full and happy." },
  { name: "Lesedi O.", rating: 5, text: "Birthday celebrations at Veetro's every year. The vibes, the food, the service — nothing compares. Highly recommend the family combo." },
  { name: "Neo B.", rating: 5, text: "Ordered via WhatsApp, picked up in 20 minutes. Still piping hot and perfectly seasoned. Will definitely be back." },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80", cat: "Food", h: 280 },
  { src: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80", cat: "Wings", h: 200 },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80", cat: "Burgers", h: 240 },
  { src: "https://images.unsplash.com/photo-1562967914-608f82629710?w=600&q=80", cat: "Meals", h: 220 },
  { src: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80", cat: "Food", h: 260 },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", cat: "Wraps", h: 200 },
];

export default function HomePage() {
  const featured = menuData.categories
    .flatMap((c) => c.items)
    .filter((item) => item.badge === "Best Seller" || item.badge === "Popular")
    .slice(0, 6);

  return (
    <>
      <Header />
      <main>
        {/* HERO */}
        <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }} className="geo-pattern">
          <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1598103442097-8b74394b95c2?w=1600&q=80)", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.22)" }} />
          <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "800px", height: "400px", background: "radial-gradient(ellipse, rgba(0,102,255,0.12) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ position: "relative", maxWidth: "1280px", margin: "0 auto", padding: "120px 24px 80px", width: "100%" }}>
            <div style={{ maxWidth: "680px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(0,102,255,0.1)", border: "1px solid rgba(0,102,255,0.25)", borderRadius: "100px", padding: "6px 16px", marginBottom: "28px" }}>
                <Flame size={14} style={{ color: "#d62828" }} />
                <span style={{ fontSize: "12px", fontWeight: 600, color: "#4d9fff", letterSpacing: "0.12em", textTransform: "uppercase" }}>Flame-Grilled Since Day One</span>
              </div>
              <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(64px, 10vw, 108px)", lineHeight: 0.92, color: "#ffffff", marginBottom: "28px", letterSpacing: "0.02em" }}>
                GOOD FOOD.<br /><span style={{ color: "#0066ff" }}>GOOD PEOPLE.</span><br />GOOD TIMES.
              </h1>
              <p style={{ fontSize: "18px", color: "#b8b8b8", lineHeight: 1.7, marginBottom: "40px", maxWidth: "500px" }}>
                Experience Botswana's favourite flame-grilled meals, signature specials, and unforgettable dining moments.
              </p>
              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                <Link href="/menu" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#0066ff", color: "#fff", padding: "16px 32px", borderRadius: "6px", fontSize: "15px", fontWeight: 700, textDecoration: "none" }}>
                  View Menu <ArrowRight size={16} />
                </Link>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.07)", color: "#fff", padding: "16px 32px", borderRadius: "6px", fontSize: "15px", fontWeight: 700, textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>
                  <MessageCircle size={16} style={{ color: "#25D366" }} /> Order on WhatsApp
                </a>
              </div>
              <div style={{ display: "flex", gap: "40px", marginTop: "60px", flexWrap: "wrap" }}>
                {[{ value: "5★", label: "Customer Rating" }, { value: "10K+", label: "Happy Customers" }, { value: "100%", label: "Flame Grilled" }].map((s) => (
                  <div key={s.label}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", color: "#0066ff", lineHeight: 1 }}>{s.value}</div>
                    <div style={{ fontSize: "12px", color: "#666", marginTop: "4px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* VEE'S SPECIALS */}
        <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <FadeIn>
              <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}>
                <div>
                  <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#d62828", textTransform: "uppercase", marginBottom: "8px" }}>🔥 Crowd Favourites</p>
                  <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 6vw, 64px)", color: "#fff", lineHeight: 1 }}>VEE'S SPECIALS</h2>
                </div>
                <Link href="/menu" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "#0066ff", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>Full Menu <ChevronRight size={16} /></Link>
              </div>
            </FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              {menuData.specials.map((item, i) => (
                <FadeIn key={item.id} delay={i * 80}>
                  <div className="special-card" style={{ borderRadius: "12px", overflow: "hidden", background: "#111", border: "1px solid rgba(255,255,255,0.06)", transition: "all 0.3s" }}>
                    <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
                      <img src={item.image} alt={item.name} className="card-img" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} loading="lazy" />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)" }} />
                      {item.badge && <div style={{ position: "absolute", top: "14px", left: "14px" }}><Badge label={item.badge} /></div>}
                    </div>
                    <div style={{ padding: "20px" }}>
                      <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", color: "#fff", marginBottom: "8px", letterSpacing: "0.04em" }}>{item.name}</h3>
                      <p style={{ fontSize: "13px", color: "#b8b8b8", lineHeight: 1.6, marginBottom: "16px" }} className="line-clamp-2">{item.description}</p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "28px", color: "#0066ff" }}>{item.price}</span>
                        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "#25D366", color: "#fff", padding: "9px 16px", borderRadius: "6px", fontSize: "13px", fontWeight: 600, textDecoration: "none" }}>
                          <MessageCircle size={13} /> Order
                        </a>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED MENU */}
        <section style={{ padding: "80px 24px", background: "#050505" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <FadeIn>
              <div style={{ textAlign: "center", marginBottom: "56px" }}>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "8px" }}>From The Grill</p>
                <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 6vw, 64px)", color: "#fff" }}>FEATURED MENU ITEMS</h2>
              </div>
            </FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
              {featured.map((item, i) => (
                <FadeIn key={item.id} delay={i * 60}>
                  <div className="menu-card" style={{ borderRadius: "10px", overflow: "hidden", background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.05)", transition: "all 0.3s" }}>
                    <div style={{ height: "180px", overflow: "hidden" }}>
                      <img src={item.image} alt={item.name} className="card-img" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} loading="lazy" />
                    </div>
                    <div style={{ padding: "16px" }}>
                      {item.badge && <div style={{ marginBottom: "8px" }}><Badge label={item.badge} /></div>}
                      <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>{item.name}</h3>
                      <p style={{ fontSize: "12px", color: "#777", lineHeight: 1.5, marginBottom: "12px" }} className="line-clamp-2">{item.description}</p>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "22px", color: "#0066ff" }}>{item.price}</span>
                        <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ fontSize: "12px", color: "#25D366", textDecoration: "none", fontWeight: 600 }}>Order →</a>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={200}>
              <div style={{ textAlign: "center", marginTop: "48px" }}>
                <Link href="/menu" className="view-menu-btn" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", padding: "14px 32px", borderRadius: "6px", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "all 0.2s" }}>
                  View Full Menu <ArrowRight size={15} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* MOMENTS */}
        <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <FadeIn>
              <div style={{ textAlign: "center", marginBottom: "48px" }}>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#d62828", textTransform: "uppercase", marginBottom: "8px" }}>Community</p>
                <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 6vw, 64px)", color: "#fff", marginBottom: "12px" }}>MOMENTS AT VEETRO'S</h2>
                <p style={{ color: "#b8b8b8", fontSize: "16px" }}>Good Food. Great Memories.</p>
              </div>
            </FadeIn>
            <div className="masonry">
              {galleryImages.map((img, i) => (
                <FadeIn key={i} delay={i * 60} className="masonry-item">
                  <div className="gallery-item" style={{ borderRadius: "10px", overflow: "hidden", position: "relative", height: img.h, background: "#111" }}>
                    <img src={img.src} alt={img.cat} className="card-img" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} loading="lazy" />
                    <div className="gallery-overlay" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", display: "flex", alignItems: "flex-end", padding: "14px", transition: "background 0.3s" }}>
                      <span className="gallery-label" style={{ fontSize: "12px", fontWeight: 600, color: "#fff", opacity: 0, transition: "opacity 0.3s" }}>{img.cat}</span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <FadeIn delay={200}>
              <div style={{ textAlign: "center", marginTop: "40px" }}>
                <Link href="/gallery" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#0066ff", textDecoration: "none", fontSize: "14px", fontWeight: 600 }}>
                  View All Moments <ChevronRight size={15} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* MEET VEE */}
        <section style={{ padding: "80px 24px", background: "#050505" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div className="meet-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
              <FadeIn>
                <div style={{ position: "relative" }}>
                  <div style={{ borderRadius: "12px", overflow: "hidden", height: "500px" }}>
                    <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=700&q=80" alt="Vee — Founder" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div className="vee-badge" style={{ position: "absolute", bottom: "24px", right: "-16px", background: "#0066ff", borderRadius: "10px", padding: "16px 20px", boxShadow: "0 20px 60px rgba(0,102,255,0.3)" }}>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "32px", color: "#fff", lineHeight: 1 }}>10+</div>
                    <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)", marginTop: "4px" }}>Years Grilling</div>
                  </div>
                </div>
              </FadeIn>
              <FadeIn delay={150}>
                <div>
                  <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "16px" }}>The Person Behind The Flame</p>
                  <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 5vw, 60px)", color: "#fff", lineHeight: 1, marginBottom: "24px" }}>MEET VEE</h2>
                  <div style={{ width: "48px", height: "3px", background: "#d62828", marginBottom: "28px" }} />
                  <p style={{ color: "#b8b8b8", fontSize: "16px", lineHeight: 1.8, marginBottom: "20px" }}>
                    Veetro's was born from a simple belief: Botswana deserves world-class food made with real fire, real ingredients, and real heart.
                  </p>
                  <p style={{ color: "#b8b8b8", fontSize: "16px", lineHeight: 1.8, marginBottom: "32px" }}>
                    What started as a dream became a neighbourhood staple. Every chicken is still marinated by hand, every meal grilled to order. That never changes.
                  </p>
                  <blockquote style={{ borderLeft: "3px solid #0066ff", paddingLeft: "20px", fontStyle: "italic", color: "#fff", fontSize: "18px", lineHeight: 1.7, marginBottom: "36px" }}>
                    "Food is how we show love in Botswana. At Veetro's, every plate carries that."
                  </blockquote>
                  <Link href="/about" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#0066ff", textDecoration: "none", fontWeight: 600, fontSize: "14px" }}>
                    Read Our Full Story <ArrowRight size={15} />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <FadeIn>
              <div style={{ textAlign: "center", marginBottom: "56px" }}>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "8px" }}>What They're Saying</p>
                <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 6vw, 64px)", color: "#fff" }}>CUSTOMER LOVE</h2>
              </div>
            </FadeIn>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
              {testimonials.map((t, i) => (
                <FadeIn key={i} delay={i * 80}>
                  <div style={{ background: "#111", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "28px" }}>
                    <div style={{ display: "flex", gap: "3px", marginBottom: "16px" }}>
                      {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={16} style={{ fill: "#ffb800", color: "#ffb800" }} />)}
                    </div>
                    <p style={{ color: "#d4d4d4", fontSize: "15px", lineHeight: 1.7, marginBottom: "20px" }}>"{t.text}"</p>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(135deg, #0066ff, #d62828)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Bebas Neue', sans-serif", fontSize: "18px", color: "#fff" }}>
                        {t.name[0]}
                      </div>
                      <span style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>{t.name}</span>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ padding: "80px 24px", background: "#050505", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(0,102,255,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center", position: "relative" }}>
            <FadeIn>
              <Flame size={40} style={{ color: "#d62828", margin: "0 auto 24px", display: "block" }} />
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(48px, 7vw, 80px)", color: "#fff", lineHeight: 1, marginBottom: "16px" }}>
                HUNGRY?<br /><span style={{ color: "#0066ff" }}>LET'S FIX THAT.</span>
              </h2>
              <p style={{ color: "#b8b8b8", fontSize: "16px", marginBottom: "40px" }}>Order via WhatsApp, browse the full menu, or come in. We're always firing.</p>
              <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#25D366", color: "#fff", padding: "16px 32px", borderRadius: "6px", fontSize: "15px", fontWeight: 700, textDecoration: "none" }}>
                  <MessageCircle size={18} /> Order Now
                </a>
                <Link href="/menu" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#0066ff", color: "#fff", padding: "16px 32px", borderRadius: "6px", fontSize: "15px", fontWeight: 700, textDecoration: "none" }}>
                  View Menu <ArrowRight size={16} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        .btn-primary:hover { background: #0052cc !important; }
        .btn-secondary:hover { background: rgba(255,255,255,0.12) !important; }
        .view-menu-btn:hover { background: rgba(255,255,255,0.07) !important; border-color: rgba(255,255,255,0.35) !important; }
        .special-card:hover { border-color: rgba(0,102,255,0.3) !important; transform: translateY(-4px); }
        .special-card:hover .card-img { transform: scale(1.05); }
        .menu-card:hover { border-color: rgba(0,102,255,0.2) !important; transform: translateY(-3px); }
        .menu-card:hover .card-img { transform: scale(1.06); }
        .gallery-item:hover .card-img { transform: scale(1.08); }
        .gallery-item:hover .gallery-overlay { background: rgba(0,0,60,0.35) !important; }
        .gallery-item:hover .gallery-label { opacity: 1 !important; }
        @media (max-width: 768px) {
          .meet-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .vee-badge { right: 0 !important; }
        }
      `}</style>
    </>
  );
}
