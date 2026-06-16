import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Heart, Flame, Users, Award } from "lucide-react";

const values = [
  { icon: Flame, title: "Real Fire", desc: "Every meal cooked over live flame. No shortcuts, no microwave shortcuts. The grill is everything." },
  { icon: Heart, title: "Made With Love", desc: "Vee still checks every order personally. That personal touch is why customers keep coming back." },
  { icon: Users, title: "Community First", desc: "We're not just a restaurant — we're a gathering place. From birthdays to first dates, this is your spot." },
  { icon: Award, title: "Quality Always", desc: "We source fresh ingredients daily. If it's not good enough for our family, it's not going on your plate." },
];

const team = [
  { name: "Vee", role: "Founder & Head Chef", img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80" },
  { name: "Mpho", role: "Front of House Manager", img: "https://images.unsplash.com/photo-1589156288859-f0cb0d82b065?w=400&q=80" },
  { name: "Tiro", role: "Senior Grill Master", img: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=400&q=80" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main style={{ background: "#050505" }}>
        {/* Hero */}
        <section style={{ position: "relative", padding: "140px 24px 80px", overflow: "hidden", background: "#0a0a0a" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "url(https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=70)", backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.12)" }} />
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(0,102,255,0.1) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
            <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "16px" }}>Our Story</p>
            <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(56px, 8vw, 90px)", color: "#fff", lineHeight: 0.95, marginBottom: "24px" }}>
              BORN FROM THE<br /><span style={{ color: "#d62828" }}>FLAME</span>
            </h1>
            <p style={{ color: "#b8b8b8", fontSize: "18px", lineHeight: 1.8, maxWidth: "600px", margin: "0 auto" }}>
              Veetro's didn't start as a business plan. It started as a backyard, a grill, and a belief that Botswana deserved better food.
            </p>
          </div>
        </section>

        {/* Story */}
        <section style={{ padding: "80px 24px", background: "#050505" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }} className="about-grid">
              <div>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "16px" }}>The Origin</p>
                <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 54px)", color: "#fff", lineHeight: 1, marginBottom: "24px" }}>
                  HOW VEETRO'S STARTED
                </h2>
                <div style={{ width: "48px", height: "3px", background: "#d62828", marginBottom: "28px" }} />
                <div style={{ color: "#b8b8b8", fontSize: "16px", lineHeight: 1.85 }}>
                  <p style={{ marginBottom: "20px" }}>
                    Long before the restaurant, there was a driveway, a homemade grill, and Vee cooking for the entire neighbourhood on weekends. People would arrive from three streets over just from the smell.
                  </p>
                  <p style={{ marginBottom: "20px" }}>
                    When everyone told Vee to open a restaurant, the answer was always "one day." Then one day became now. Veetro's opened with eight tables and a single grill station. Within three months, there was a waitlist.
                  </p>
                  <p>
                    Today, Veetro's is one of Gaborone's most-loved eateries — but the food still tastes like it came from that original driveway. That's the whole point.
                  </p>
                </div>
              </div>
              <div style={{ position: "relative" }}>
                <div style={{ borderRadius: "12px", overflow: "hidden", height: "480px" }}>
                  <img src="https://images.unsplash.com/photo-1581349485608-9469926a8e5e?w=800&q=80" alt="Restaurant story" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ position: "absolute", bottom: "24px", left: "-20px", background: "#d62828", borderRadius: "10px", padding: "16px 20px", boxShadow: "0 20px 60px rgba(214,40,40,0.3)" }} className="story-badge">
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "32px", color: "#fff", lineHeight: 1 }}>2014</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.8)", marginTop: "4px" }}>Est. Gaborone</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Meet Vee */}
        <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }} className="about-grid">
              <div>
                <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#d62828", textTransform: "uppercase", marginBottom: "16px" }}>The Person</p>
                <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 5vw, 54px)", color: "#fff", lineHeight: 1, marginBottom: "24px" }}>MEET VEE</h2>
                <div style={{ width: "48px", height: "3px", background: "#0066ff", marginBottom: "28px" }} />
                <div style={{ color: "#b8b8b8", fontSize: "16px", lineHeight: 1.85 }}>
                  <p style={{ marginBottom: "20px" }}>
                    Vee grew up watching her grandmother turn simple ingredients into extraordinary meals. That respect for food — the time, the care, the seasoning — is what Veetro's is built on.
                  </p>
                  <p style={{ marginBottom: "20px" }}>
                    After years in hospitality, Vee decided it was time to build something of her own. Something that reflected Botswana: bold, warm, and unmistakably real.
                  </p>
                  <blockquote style={{ borderLeft: "3px solid #0066ff", paddingLeft: "20px", fontStyle: "italic", color: "#fff", fontSize: "18px", lineHeight: 1.7, margin: "28px 0" }}>
                    "The restaurant is my grandmother's kitchen, scaled up. Same love, bigger grill."
                  </blockquote>
                </div>
              </div>
              <div style={{ borderRadius: "12px", overflow: "hidden", height: "480px" }}>
                <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80" alt="Vee, Founder" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section style={{ padding: "80px 24px", background: "#050505" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "12px" }}>What Drives Us</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 6vw, 60px)", color: "#fff" }}>OUR CORE VALUES</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
              {values.map((val, i) => (
                <div key={i} style={{ background: "#0f0f0f", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "32px 24px" }}>
                  <div style={{ width: "52px", height: "52px", borderRadius: "10px", background: "rgba(0,102,255,0.1)", border: "1px solid rgba(0,102,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                    <val.icon size={24} style={{ color: "#0066ff" }} />
                  </div>
                  <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px", color: "#fff", marginBottom: "10px", letterSpacing: "0.04em" }}>{val.title}</h3>
                  <p style={{ color: "#b8b8b8", fontSize: "14px", lineHeight: 1.7 }}>{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section style={{ padding: "80px 24px", background: "#0a0a0a" }}>
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "56px" }}>
              <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#d62828", textTransform: "uppercase", marginBottom: "12px" }}>The Crew</p>
              <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 6vw, 60px)", color: "#fff" }}>MEET THE TEAM</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
              {team.map((member, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ width: "160px", height: "160px", borderRadius: "50%", overflow: "hidden", margin: "0 auto 20px", border: "3px solid rgba(0,102,255,0.3)" }}>
                    <img src={member.img} alt={member.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <h3 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "24px", color: "#fff", letterSpacing: "0.04em", marginBottom: "6px" }}>{member.name}</h3>
                  <p style={{ color: "#0066ff", fontSize: "13px", fontWeight: 600 }}>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Community impact */}
        <section style={{ padding: "80px 24px", background: "#050505" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
            <p style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "0.15em", color: "#0066ff", textTransform: "uppercase", marginBottom: "12px" }}>Giving Back</p>
            <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(40px, 6vw, 60px)", color: "#fff", marginBottom: "24px" }}>COMMUNITY IMPACT</h2>
            <p style={{ color: "#b8b8b8", fontSize: "16px", lineHeight: 1.8, marginBottom: "48px" }}>
              Every month, Veetro's donates 50 meals to the Gaborone Community Kitchen. We also run an annual cooking workshop for young people in the neighbourhood who want to learn the craft. Food is community — and community is everything.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
              {[
                { value: "600+", label: "Meals Donated Per Year" },
                { value: "200+", label: "Youth Trained" },
                { value: "10+", label: "Community Events" },
              ].map((stat) => (
                <div key={stat.label} style={{ background: "#0f0f0f", borderRadius: "10px", padding: "28px 20px", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "44px", color: "#0066ff", lineHeight: 1 }}>{stat.value}</div>
                  <div style={{ fontSize: "13px", color: "#777", marginTop: "6px" }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .story-badge { left: 0 !important; }
        }
      `}</style>
    </>
  );
}
