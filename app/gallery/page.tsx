"use client";
import { useState } from "react";
import { X } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const categories = ["All", "Weekend Vibes", "Birthdays", "Family Moments", "Events", "Customer Spotlights"];

const galleryItems = [
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80", cat: "Family Moments", h: 300 },
  { src: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=80", cat: "Weekend Vibes", h: 220 },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80", cat: "Customer Spotlights", h: 260 },
  { src: "https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80", cat: "Events", h: 200 },
  { src: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&q=80", cat: "Weekend Vibes", h: 280 },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80", cat: "Birthdays", h: 240 },
  { src: "https://images.unsplash.com/photo-1598103442097-8b74394b95c2?w=800&q=80", cat: "Family Moments", h: 320 },
  { src: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=800&q=80", cat: "Customer Spotlights", h: 200 },
  { src: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80", cat: "Weekend Vibes", h: 250 },
  { src: "https://images.unsplash.com/photo-1521305916504-4a1121188589?w=800&q=80", cat: "Birthdays", h: 280 },
  { src: "https://images.unsplash.com/photo-1606756790138-261d2b21cd75?w=800&q=80", cat: "Events", h: 220 },
  { src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80", cat: "Family Moments", h: 260 },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = activeFilter === "All" ? galleryItems : galleryItems.filter((g) => g.cat === activeFilter);

  return (
    <>
      <Header />
      <main style={{ background: "#050505", minHeight: "100vh" }}>
        {/* Header */}
        <div style={{ padding: "120px 24px 60px", textAlign: "center", position: "relative", background: "#0a0a0a" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 100%, rgba(214,40,40,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
          <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#d62828", textTransform: "uppercase", marginBottom: "12px" }}>Community</p>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 8vw, 90px)", color: "#fff", lineHeight: 0.95, marginBottom: "16px" }}>
            MOMENTS AT<br />VEETRO'S
          </h1>
          <p style={{ color: "#b8b8b8", fontSize: "16px", maxWidth: "440px", margin: "0 auto" }}>
            Good Food. Great Memories. Every table has a story.
          </p>
        </div>

        {/* Filter */}
        <div style={{ background: "rgba(5,5,5,0.96)", borderBottom: "1px solid rgba(255,255,255,0.06)", padding: "0 24px" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", gap: "4px", overflowX: "auto" }} className="cat-nav">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveFilter(cat)} style={{
                flexShrink: 0,
                padding: "16px 18px",
                background: "none",
                border: "none",
                color: activeFilter === cat ? "#fff" : "#777",
                fontFamily: "'Inter', sans-serif",
                fontSize: "13px",
                fontWeight: activeFilter === cat ? 700 : 500,
                cursor: "pointer",
                borderBottom: activeFilter === cat ? "2px solid #d62828" : "2px solid transparent",
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry */}
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 24px 80px" }}>
          <div className="masonry">
            {filtered.map((item, i) => (
              <div key={i} className="masonry-item">
                <div
                  className="gallery-card"
                  onClick={() => setLightbox(item.src)}
                  style={{ borderRadius: "10px", overflow: "hidden", cursor: "pointer", position: "relative", height: item.h, background: "#111" }}
                >
                  <img src={item.src} alt={item.cat} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }} className="card-img" loading="lazy" />
                  <div className="gallery-hover" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", transition: "background 0.3s", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "16px" }}>
                    <span className="gallery-cat-label" style={{ fontSize: "11px", fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0, transition: "opacity 0.3s", background: "rgba(0,0,0,0.5)", padding: "4px 10px", borderRadius: "100px", display: "inline-block", alignSelf: "flex-start" }}>
                      {item.cat}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "#555" }}>
              <p style={{ fontSize: "18px" }}>No photos in this category yet</p>
            </div>
          )}
        </div>
      </main>

      {/* Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
        >
          <button onClick={() => setLightbox(null)} style={{ position: "absolute", top: "20px", right: "20px", background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", width: "44px", height: "44px", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={20} />
          </button>
          <img src={lightbox} alt="Gallery" style={{ maxWidth: "90vw", maxHeight: "85vh", objectFit: "contain", borderRadius: "8px" }} onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      <Footer />
      <style>{`
        .gallery-card:hover .card-img { transform: scale(1.06); }
        .gallery-card:hover .gallery-hover { background: rgba(0,0,0,0.35) !important; }
        .gallery-card:hover .gallery-cat-label { opacity: 1 !important; }
      `}</style>
    </>
  );
}
