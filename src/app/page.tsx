"use client";
import { useState } from "react";

const projects = [
  { title: "Luxe Beauty Store", cat: "E-commerce", desc: "Beauty brand store that sells 24/7", color: "linear-gradient(135deg,#ff2e88,#8b00ff)" },
  { title: "Abuja Law Firm", cat: "Business", desc: "Clean professional site that brings clients", color: "linear-gradient(135deg,#00f0ff,#0066ff)" },
  { title: "VeraBloom Natural", cat: "E-commerce", desc: "Natural skincare landing + shop", color: "linear-gradient(135deg,#ff9a00,#ff2e88)" },
  { title: "Lagos Restaurant", cat: "Business", desc: "Menu, bookings and WhatsApp orders", color: "linear-gradient(135deg,#00ff88,#00f0ff)" },
  { title: "Fitness Coach", cat: "Landing Page", desc: "High-converting landing page for coaching", color: "linear-gradient(135deg,#8b00ff,#ff2e88)" },
  { title: "Gadget Store", cat: "E-commerce", desc: "Gadget shop with fast checkout", color: "linear-gradient(135deg,#0066ff,#00f0ff)" },
];

const missions = [
  { title: "Business Websites", desc: "Professional website that makes your business look big and trustworthy.", price: "From ₦150k / £250" },
  { title: "E-commerce Stores", desc: "Online store that sells while you sleep. Products, payments, orders.", price: "From ₦200k / £350" },
  { title: "Landing Pages", desc: "One page that turns visitors to buyers for your product or offer.", price: "From ₦80k / £120" },
  { title: "Website Redesign", desc: "Your old site don old? We rebuild am to modern GTA style.", price: "From ₦100k / £150" },
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [country, setCountry] = useState<"NG" | "UK">("NG");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const filtered = filter === "All" ? projects : projects.filter(p => p.cat === filter);

  return (
    <div style={{ background: "#0b0014", minHeight: "100vh", overflowX: "hidden" }}>
      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: 1 }}>TECH <span style={{ color: "#ff2e88" }}>WEALTH</span></div>
        <div style={{ display: "flex", gap: 18, fontSize: 14 }}>
          <a href="#missions" style={{ color: "white", textDecoration: "none" }}>Missions</a>
          <a href="#projects" style={{ color: "white", textDecoration: "none" }}>Territories</a>
          <a href="#pricing" style={{ color: "white", textDecoration: "none" }}>Pricing</a>
          <a href="#contact" style={{ background: "#ff2e88", color: "white", padding: "8px 16px", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>Start Mission</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ textAlign: "center", padding: "70px 20px 50px", background: "linear-gradient(180deg,#ff2e88 0%,#8b00ff 45%,#0b0014 100%)" }}>
        <p style={{ letterSpacing: 3, fontWeight: 700 }}>🌴 WELCOME TO TECH WEALTH CITY 🌴</p>
        <h1 style={{ fontSize: 64, lineHeight: 1, margin: "16px 0", fontWeight: 900, textShadow: "4px 4px 0 #000" }}>TECH WEALTH<br />VI</h1>
        <p style={{ fontSize: 20, maxWidth: 600, margin: "0 auto" }}>We Build Websites That Sell. Your business deserves a website that looks expensive and brings customers.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, flexWrap: "wrap" }}>
          <a href="#contact" style={{ background: "#00f0ff", color: "#000", padding: "14px 28px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>Start Your Mission →</a>
          <a href="#projects" style={{ background: "white", color: "#000", padding: "14px 28px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>View Our Work</a>
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
          {[["Design", "95%"], ["Speed", "90%"], ["Sales Power", "98%"]].map(([label, val]) => (
            <div key={label} style={{ background: "rgba(0,0,0,0.4)", padding: "12px 20px", borderRadius: 16, minWidth: 160 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>{label}</span><span>{val}</span></div>
              <div style={{ height: 8, background: "#ffffff33", borderRadius: 999, marginTop: 8, overflow: "hidden" }}>
                <div style={{ width: val, height: "100%", background: "#00f0ff" }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MISSIONS */}
      <section id="missions" style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 20px" }}>
        <h2 style={{ fontSize: 36, textAlign: "center" }}>Choose Your Mission 🎮</h2>
        <p style={{ textAlign: "center", opacity: 0.8 }}>Pick the mission. We go handle the rest.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16, marginTop: 28 }}>
          {missions.map((m, i) => (
            <div key={m.title} style={{ background: "#1a0033", border: "1px solid #ff2e8855", borderRadius: 20, padding: 22 }}>
              <div style={{ fontSize: 12, color: "#00f0ff", fontWeight: 800 }}>MISSION 0{i + 1}</div>
              <h3 style={{ margin: "10px 0 8px" }}>{m.title}</h3>
              <p style={{ opacity: 0.85, fontSize: 14, lineHeight: 1.6 }}>{m.desc}</p>
              <div style={{ marginTop: 14, color: "#ff9a00", fontWeight: 800 }}>{m.price}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ maxWidth: 1200, margin: "0 auto", padding: "20px 20px 60px" }}>
        <h2 style={{ fontSize: 36, textAlign: "center" }}>City Territories 🗺️</h2>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", margin: "20px 0", flexWrap: "wrap" }}>
          {["All", "Business", "E-commerce", "Landing Page"].map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{ background: filter === c ? "#ff2e88" : "#ffffff15", color: "white", border: "none", padding: "10px 18px", borderRadius: 999, cursor: "pointer", fontWeight: 700 }}>{c}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
          {filtered.map(p => (
            <div key={p.title} style={{ background: "#1a0033", borderRadius: 20, overflow: "hidden", border: "1px solid #ffffff22" }}>
              <div style={{ height: 140, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>🌆</div>
              <div style={{ padding: 20 }}>
                <span style={{ fontSize: 12, background: "#00f0ff22", color: "#00f0ff", padding: "4px 10px", borderRadius: 999 }}>{p.cat}</span>
                <h3 style={{ margin: "12px 0 6px" }}>{p.title}</h3>
                <p style={{ opacity: 0.85, fontSize: 14 }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ maxWidth: 900, margin: "0 auto", padding: "20px 20px 60px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36 }}>Choose Your Ride 💰</h2>
        <div style={{ display: "inline-flex", background: "#ffffff15", borderRadius: 999, padding: 4, margin: "20px 0" }}>
          <button onClick={() => setCountry("NG")} style={{ background: country === "NG" ? "#ff2e88" : "transparent", color: "white", border: "none", padding: "10px 22px", borderRadius: 999, cursor: "pointer", fontWeight: 800 }}>🇳🇬 Nigeria</button>
          <button onClick={() => setCountry("UK")} style={{ background: country === "UK" ? "#ff2e88" : "transparent", color: "white", border: "none", padding: "10px 22px", borderRadius: 999, cursor: "pointer", fontWeight: 800 }}>🇬🇧 UK</button>
        </div>
        <div style={{ background: "linear-gradient(135deg,#ff2e88,#8b00ff)", borderRadius: 24, padding: 32 }}>
          <h3 style={{ fontSize: 28, margin: 0 }}>{country === "NG" ? "Business Website" : "Business Website - UK"}</h3>
          <div style={{ fontSize: 48, fontWeight: 900, margin: "12px 0" }}>{country === "NG" ? "₦150,000" : "£250"}</div>
          <p style={{ fontWeight: 700 }}>{country === "NG" ? "Pay 3 times — ₦50k x 3" : "One-time payment"}</p>
          <div style={{ textAlign: "left", maxWidth: 400, margin: "20px auto", lineHeight: 2 }}>✅ 5-Page Professional Website<br />✅ Mobile Friendly Design<br />✅ WhatsApp + Contact Form<br />✅ Free Domain Guidance<br />✅ 2 Weeks Free Support</div>
          <a href="#contact" style={{ display: "inline-block", background: "white", color: "#000", padding: "14px 28px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>Claim This Level →</a>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ maxWidth: 800, margin: "0 auto", padding: "0 20px 60px" }}>
        <h2 style={{ textAlign: "center", fontSize: 32 }}>Questions From The Streets ❓</h2>
        {[
          ["How long does it take?", "Most business websites take 5-7 days. Landing pages 2-3 days."],
          ["Do I need to pay everything at once?", "No. For Nigeria, you pay ₦50k x 3 times. We start after first payment."],
          ["Will my website work on phone?", "Yes, 100%. Every Tech Wealth site is mobile-first and fast."],
        ].map(([q, a], i) => (
          <div key={q} style={{ background: "#1a0033", borderRadius: 16, marginTop: 12, overflow: "hidden" }}>
            <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: "100%", background: "transparent", color: "white", border: "none", padding: 18, textAlign: "left", fontSize: 16, fontWeight: 700, cursor: "pointer", display: "flex", justifyContent: "space-between" }}>{q} <span>{openFaq === i ? "−" : "+"}</span></button>
            {openFaq === i && <p style={{ padding: "0 18px 18px", opacity: 0.85, margin: 0 }}>{a}</p>}
          </div>
        ))}
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ maxWidth: 800, margin: "0 auto", padding: "0 20px 80px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36 }}>Join The City 🚀</h2>
        <p style={{ opacity: 0.85 }}>Tell us about your business. We go reply sharp sharp.</p>
        <div style={{ background: "#1a0033", borderRadius: 24, padding: 28, marginTop: 20, textAlign: "left" }}>
          <label style={{ fontSize: 14 }}>Your Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Adaeze" style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ffffff33", background: "#0b0014", color: "white", margin: "8px 0 16px", boxSizing: "border-box" }} />
          <label style={{ fontSize: 14 }}>What do you need?</label>
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="I need a website for my..." rows={4} style={{ width: "100%", padding: 14, borderRadius: 12, border: "1px solid #ffffff33", background: "#0b0014", color: "white", margin: "8px 0 16px", boxSizing: "border-box" }} />
          <button onClick={() => { if (!name || !message) return alert("Abeg fill name and message"); setSent(true); }} style={{ width: "100%", background: "#00f0ff", color: "#000", border: "none", padding: 16, borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 16 }}>Send Mission Request →</button>
          {sent && <p style={{ background: "#00ff881f", color: "#00ff88", padding: 12, borderRadius: 12, marginTop: 14, textAlign: "center" }}>✅ Received! We go contact you soon, {name}. (Next step: we go connect this to Supabase so e go save for real)</p>}
        </div>
        <p style={{ marginTop: 24, opacity: 0.7 }}>© 2026 Tech Wealth — Built to Sell</p>
      </section>
    </div>
  );
}