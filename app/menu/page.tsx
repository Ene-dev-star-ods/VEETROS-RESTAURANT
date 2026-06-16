"use client";
import { useState, useRef, useEffect } from "react";
import { Search, MessageCircle, X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import menuData from "@/data/menu.json";

const WA_LINK = "https://wa.me/26771234567?text=Hi%20Veetro's!%20I'd%20like%20to%20order.";

const allCategories = [
  { id: "all", label: "Full Menu" },
  { id: "specials", label: "Vee's Specials" },
  ...menuData.categories.map((c) => ({ id: c.id, label: c.label })),
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const catNavRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // All items flat (for search)
  const allItems = [
    ...menuData.specials.map((i) => ({ ...i, category: "specials" })),
    ...menuData.categories.flatMap((c) => c.items.map((i) => ({ ...i, category: c.id }))),
  ];

  const filteredItems = search.trim()
    ? allItems.filter(
        (item) =>
          item.name.toLowerCase().includes(search.toLowerCase()) ||
          item.description.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const scrollToSection = (id: string) => {
    setActiveCategory(id);
    const el = sectionRefs.current[id];
    if (el) {
      const offset = 140;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (search) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveCategory(entry.target.id);
        });
      },
      { rootMargin: "-140px 0px -60% 0px" }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [search]);

  return (
    <>
      <Header />
      <main style={{ background: "#050505", minHeight: "100vh" }}>
        {/* Page header */}
        <div style={{
          padding: "120px 24px 60px",
          background: "linear-gradient(180deg, #0a0a0a 0%, #050505 100%)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(0,102,255,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
          <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "12px" }}>Everything On The Grill</p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 8vw, 90px)", color: "#fff", lineHeight: 0.95, marginBottom: "20px" }}>
            OUR MENU
          </h1>
          <p style={{ color: "#b8b8b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto 32px" }}>
            Flame-grilled to order. Every time.
          </p>

          {/* Search */}
          <div style={{ position: "relative", maxWidth: "420px", margin: "0 auto" }}>
            <Search size={16} style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "#555" }} />
            <input
              type="text"
              placeholder="Search menu..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                padding: "14px 44px 14px 44px",
                color: "#fff",
                fontSize: "15px",
                outline: "none",
                fontFamily: "'Inter', sans-serif",
              }}
            />
            {search && (
              <button onClick={() => setSearch("")} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "#555", cursor: "pointer" }}>
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Sticky category nav */}
        {!search && (
          <div style={{
            position: "sticky",
            top: "72px",
            zIndex: 50,
            background: "rgba(5,5,5,0.96)",
            backdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
          }}>
            <div ref={catNavRef} className="cat-nav" style={{ overflowX: "auto", padding: "0 24px", display: "flex", gap: "4px", maxWidth: "1280px", margin: "0 auto" }}>
              {allCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => scrollToSection(cat.id)}
                  style={{
                    flexShrink: 0,
                    padding: "16px 18px",
                    background: "none",
                    border: "none",
                    color: activeCategory === cat.id ? "#fff" : "#777",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "13px",
                    fontWeight: activeCategory === cat.id ? 700 : 500,
                    cursor: "pointer",
                    borderBottom: activeCategory === cat.id ? "2px solid #0066ff" : "2px solid transparent",
                    transition: "all 0.2s",
                    whiteSpace: "nowrap",
                    letterSpacing: "0.02em",
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content */}
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px 80px" }}>

          {/* Search results */}
          {filteredItems && (
            <div style={{ paddingTop: "40px" }}>
              <p style={{ color: "#777", fontSize: "13px", marginBottom: "28px" }}>
                {filteredItems.length} result{filteredItems.length !== 1 ? "s" : ""} for &ldquo;{search}&rdquo;
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
                {filteredItems.map((item) => (
                  <MenuCard key={item.id} item={item} />
                ))}
              </div>
              {filteredItems.length === 0 && (
                <div style={{ textAlign: "center", padding: "60px 0", color: "#555" }}>
                  <p style={{ fontSize: "18px", marginBottom: "8px" }}>No items found</p>
                  <p style={{ fontSize: "14px" }}>Try a different search term</p>
                </div>
              )}
            </div>
          )}

          {/* Normal sections */}
          {!search && (
            <>
              {/* Specials */}
              <section id="specials" ref={(el) => { sectionRefs.current["specials"] = el; }} style={{ paddingTop: "60px" }}>
                <SectionHeader title="VEE'S SPECIALS" subtitle="Our most-loved plates — big portions, better prices" />
                {/* Promo banner */}
                <div style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  marginBottom: "28px",
                  position: "relative",
                  height: "180px",
                  background: "linear-gradient(135deg, #001a40 0%, #0066ff 100%)",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 32px",
                }}>
                  <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1562967914-608f82629710?w=1200&q=60)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.15 }} />
                  <div style={{ position: "relative", zIndex: 1 }}>
                    <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.12em", color: "rgba(255,255,255,0.6)", textTransform: "uppercase", marginBottom: "8px" }}>🔥 Weekend Special</p>
                    <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "36px", color: "#fff", lineHeight: 1, marginBottom: "12px" }}>Full Chicken Meal + 2L Pepsi</h3>
                    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#fff", color: "#0066ff", padding: "10px 20px", borderRadius: "6px", fontSize: "13px", fontWeight: 700, textDecoration: "none" }}>
                      <MessageCircle size={14} /> Order This Deal
                    </a>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
                  {menuData.specials.map((item) => (
                    <MenuCard key={item.id} item={{ ...item, category: "specials" }} large />
                  ))}
                </div>
              </section>

              {/* Regular categories */}
              {menuData.categories.map((cat) => (
                <section
                  key={cat.id}
                  id={cat.id}
                  ref={(el) => { sectionRefs.current[cat.id] = el; }}
                  style={{ paddingTop: "60px" }}
                >
                  <SectionHeader title={cat.label} />
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "16px" }}>
                    {cat.items.map((item) => (
                      <MenuCard key={item.id} item={{ ...item, category: cat.id }} />
                    ))}
                  </div>
                </section>
              ))}
            </>
          )}
        </div>
      </main>
      <Footer />
      <style>{`
        input::placeholder { color: #555; }
        input:focus { border-color: rgba(0,102,255,0.4) !important; box-shadow: 0 0 0 3px rgba(0,102,255,0.1); }
      `}</style>
    </>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: "28px" }}>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(32px, 5vw, 48px)", color: "#fff", letterSpacing: "0.04em", lineHeight: 1 }}>
        {title}
      </h2>
      {subtitle && <p style={{ color: "#777", fontSize: "14px", marginTop: "6px" }}>{subtitle}</p>}
      <div style={{ width: "40px", height: "2px", background: "#0066ff", marginTop: "10px" }} />
    </div>
  );
}

interface MenuItemType {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  badge?: string;
  category: string;
}

function MenuCard({ item, large = false }: { item: MenuItemType; large?: boolean }) {
  return (
    <div className="menu-item-card" style={{
      borderRadius: "10px",
      overflow: "hidden",
      background: "#0f0f0f",
      border: "1px solid rgba(255,255,255,0.06)",
      transition: "all 0.3s",
    }}>
      <div style={{ height: large ? "200px" : "170px", overflow: "hidden", position: "relative" }}>
        <img src={item.image} alt={item.name} className="card-img" style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} loading="lazy" />
        {item.badge && (
          <div style={{ position: "absolute", top: "12px", left: "12px" }}>
            <span style={{
              display: "inline-block",
              background: BADGE_COLORS[item.badge]?.bg || "rgba(255,255,255,0.1)",
              color: BADGE_COLORS[item.badge]?.color || "#fff",
              fontSize: "10px",
              fontWeight: 700,
              padding: "3px 9px",
              borderRadius: "100px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}>
              {item.badge}
            </span>
          </div>
        )}
      </div>
      <div style={{ padding: "16px" }}>
        <h3 style={{ fontSize: large ? "18px" : "15px", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>{item.name}</h3>
        <p style={{ fontSize: "12px", color: "#666", lineHeight: 1.5, marginBottom: "14px" }} className="line-clamp-2">{item.description}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: large ? "26px" : "22px", color: "#0066ff" }}>{item.price}</span>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "5px", background: "rgba(37,211,102,0.1)", color: "#25D366", border: "1px solid rgba(37,211,102,0.25)", padding: "7px 13px", borderRadius: "6px", fontSize: "12px", fontWeight: 600, textDecoration: "none", transition: "all 0.2s" }} className="order-btn">
            <MessageCircle size={12} /> Order
          </a>
        </div>
      </div>
    </div>
  );
}

const BADGE_COLORS: Record<string, { bg: string; color: string }> = {
  "Best Seller": { bg: "rgba(0,102,255,0.2)", color: "#4d9fff" },
  "Family Deal": { bg: "rgba(214,40,40,0.2)", color: "#ff6b6b" },
  "Weekend Only": { bg: "rgba(255,165,0,0.2)", color: "#ffaa00" },
  "Signature": { bg: "rgba(168,85,247,0.2)", color: "#c084fc" },
  "Popular": { bg: "rgba(0,102,255,0.15)", color: "#4d9fff" },
  "New": { bg: "rgba(34,197,94,0.2)", color: "#4ade80" },
  "Party Pack": { bg: "rgba(255,165,0,0.15)", color: "#ffaa00" },
};
