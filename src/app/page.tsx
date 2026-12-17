"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

const WA = "https://wa.me/16838503580?text=Hello%20Tech%20Wealth%2C%20I%20need%20a%20website";
const WA_LABEL = "Whats" + "App";
const projects = [
  { title: "StockWicket", cat: "Business", desc: "Subscription web app with secure login and payments", link: "https://stockwicket.com", logo: "/logos/stockwicket.png", color: "linear-gradient(135deg,#00ff88,#0066ff)" },
  { title: "Ideal Mobile Tech", cat: "Business", desc: "Gadget dealer website with product showcase", link: "https://idealmobiletech.netlify.app/", logo: "/logos/ideal-mobile-tech.png", color: "linear-gradient(135deg,#00f0ff,#0066ff)" },
  { title: "BuyUniverse", cat: "E-commerce", desc: "Online store with accounts and checkout", link: "https://buyuniverse.store", logo: "/logos/buyuniverse.png", color: "linear-gradient(135deg,#8b00ff,#ff2e88)" },
  { title: "Oriented Care Solutions", cat: "Business", desc: "Care products showcase with online ordering", link: "https://orientedcaresolutions.netlify.app/", logo: "/logos/oriented-care.png", color: "linear-gradient(135deg,#ff9a00,#ff2e88)" },
  { title: "Chimex Auto Global", cat: "Business", desc: "Auto business website that brings customers", link: "https://chimexautoglobal.netlify.app/", logo: "/logos/chimex-auto.jpg", color: "linear-gradient(135deg,#ff2e88,#8b00ff)" },
];
const missions = [
  { title: "Business Websites", desc: "Professional website that makes your business look established.", price: "From $250 / £200 / €200" },
  { title: "E-commerce Stores", desc: "Online store that sells while you sleep.", price: "From $350 / £300 / €300" },
  { title: "Landing Pages", desc: "One page that turns visitors into buyers.", price: "From $150 / £120 / €120" },
  { title: "Website Redesign", desc: "We rebuild your old website in a modern style.", price: "From $180 / £150 / €150" },
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [country, setCountry] = useState("US");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const filtered = filter === "All" ? projects : projects.filter(p => p.cat === filter);
  const price = country === "US" ? "$250" : country === "UK" ? "£200" : country === "EU" ? "€200" : "Contact Us";
  const priceNote = country === "NG" ? "Contact us for Africa pricing" : "One-time payment";

  async function handleSubmit() {
    if (!name || !message) return alert("Please enter your name and message");
    setLoading(true);
    const { error } = await supabase.from("inquiries").insert({ name, message });
    setLoading(false);
    if (error) return alert("Error: " + error.message);
    setSent(true); setName(""); setMessage("");
  }

  const rideBtn = (active: boolean, delay: string): React.CSSProperties => ({
    background: active ? "#ff2e88" : "#1a0033",
    color: "white", border: "2px solid #00f0ff", padding: "12px 24px",
    borderRadius: 999, fontWeight: 800, cursor: "pointer", fontSize: 16,
    animation: `rideBlink 1.6s ease-in-out ${delay} infinite, rideSlide 0.8s ease-out ${delay} both`,
  });

  return (
    <div style={{ background: "#0b0014", minHeight: "100vh", color: "white" }}>
      <style>{`
        @keyframes rideBlink {
          0% { box-shadow: 0 0 0 0 rgba(255,46,136,0.9); border-color: #ff2e88; transform: translateY(0); }
          25% { box-shadow: 0 0 22px 4px rgba(0,240,255,0.9); border-color: #00f0ff; transform: translateY(-4px); }
          50% { box-shadow: 0 0 22px 4px rgba(139,0,255,0.9); border-color: #8b00ff; transform: translateY(0); }
          75% { box-shadow: 0 0 22px 4px rgba(0,255,136,0.9); border-color: #00ff88; transform: translateY(-4px); }
          100% { box-shadow: 0 0 0 0 rgba(255,154,0,0.9); border-color: #ff9a00; transform: translateY(0); }
        }
        @keyframes rideSlide { from { opacity: 0; transform: translateX(-60px); } to { opacity: 1; transform: translateX(0); } }
        .ride-btn:hover { transform: scale(1.12) !important; }
        .project-card { transition: transform 0.25s ease, box-shadow 0.25s ease; }
        .project-card:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 0 28px rgba(255,46,136,0.65); }
      `}</style>
      <a href={WA} target="_blank" style={{ position: "fixed", right: 20, bottom: 20, zIndex: 50, background: "#25D366", color: "white", padding: "14px 20px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>💬 {WA_LABEL} Us</a>
      <nav style={{ display: "flex", justifyContent: "space-between", padding: "18px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <b style={{ fontSize: 22 }}>TECH <span style={{ color: "#ff2e88" }}>WEALTH</span></b>
        <a href="#contact" style={{ background: "#ff2e88", color: "white", padding: "8px 16px", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>Start Mission</a>
      </nav>
      <section style={{ textAlign: "center", padding: "70px 20px", background: "linear-gradient(180deg,#ff2e88,#8b00ff 50%,#0b0014)" }}>
        <p style={{ letterSpacing: 3, fontWeight: 700 }}>🌴 WELCOME TO TECH WEALTH CITY 🌴</p>
        <h1 style={{ fontSize: 64, margin: "16px 0", fontWeight: 900, textShadow: "4px 4px 0 #000" }}>TECH WEALTH<br />VI</h1>
        <p style={{ fontSize: 20, maxWidth: 600, margin: "0 auto" }}>We Build Websites That Sell.</p>
        <div style={{ marginTop: 24, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a href="#contact" style={{ background: "#00f0ff", color: "#000", padding: "14px 28px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>Start Your Mission →</a>
          <a href={WA} target="_blank" style={{ background: "#25D366", color: "white", padding: "14px 28px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>💬 Chat on {WA_LABEL}</a>
        </div>
      </section>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 20px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36 }}>Choose Your Mission 🎮</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16, marginTop: 28 }}>
          {missions.map((m, i) => (
            <div key={m.title} style={{ background: "#1a0033", borderRadius: 20, padding: 22, border: "1px solid #ff2e8855" }}>
              <div style={{ color: "#00f0ff", fontWeight: 800, fontSize: 12 }}>MISSION 0{i + 1}</div>
              <h3>{m.title}</h3><p style={{ opacity: 0.85 }}>{m.desc}</p><b style={{ color: "#ff9a00" }}>{m.price}</b>
            </div>
          ))}
        </div>
      </section>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 60px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36 }}>City Territories 🗺️</h2>
        <p style={{ textAlign: "center", color: "#00f0ff", fontWeight: 700 }}>👇 Click any project to visit the live website 👇</p>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", margin: "20px 0", flexWrap: "wrap" }}>
          {["All", "Business", "E-commerce"].map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{ background: filter === c ? "#ff2e88" : "#ffffff15", color: "white", border: "none", padding: "10px 18px", borderRadius: 999, cursor: "pointer", fontWeight: 700 }}>{c}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
          {filtered.map(p => (
            <a key={p.title} href={p.link} target="_blank" className="project-card" style={{ background: "#1a0033", borderRadius: 20, overflow: "hidden", color: "white", textDecoration: "none", display: "block" }}>
              <div style={{ height: 170, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
                <div style={{ background: "white", width: "100%", height: "100%", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", padding: 12, boxSizing: "border-box" }}>
                  <img src={p.logo} alt={p.title + " logo"} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                </div>
              </div>
              <div style={{ padding: 20 }}>
                <span style={{ color: "#00f0ff", fontSize: 12, fontWeight: 700 }}>{p.cat}</span>
                <h3 style={{ margin: "8px 0" }}>{p.title}</h3>
                <p style={{ opacity: 0.85 }}>{p.desc}</p>
                <b style={{ color: "#ff2e88" }}>Visit Live Website →</b>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px 60px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36 }}>Choose Your Ride 💰</h2>
        <p style={{ color: "#00f0ff", fontWeight: 700 }}>👇 Click your region to see your price 👇</p>
        <div style={{ margin: "20px 0", display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="ride-btn" onClick={() => setCountry("US")} style={rideBtn(country === "US", "0s")}>🇺🇸 USA</button>
          <button className="ride-btn" onClick={() => setCountry("UK")} style={rideBtn(country === "UK", "0.2s")}>🇬🇧 UK</button>
          <button className="ride-btn" onClick={() => setCountry("EU")} style={rideBtn(country === "EU", "0.4s")}>🇪🇺 Europe</button>
          <button className="ride-btn" onClick={() => setCountry("NG")} style={rideBtn(country === "NG", "0.6s")}>🌍 Africa</button>
        </div>
        <div style={{ background: "linear-gradient(135deg,#ff2e88,#8b00ff)", borderRadius: 24, padding: 32 }}>
          <div style={{ fontSize: 48, fontWeight: 900 }}>{price}</div>
          <p style={{ fontWeight: 700 }}>{priceNote}</p>
          <p>✅ 5-Page Website ✅ Mobile Friendly ✅ Chat + Contact Form</p>
          {country === "NG" && <a href={WA} target="_blank" style={{ display: "inline-block", marginTop: 12, background: "#25D366", color: "white", padding: "12px 24px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>💬 Contact Us For Pricing</a>}
        </div>
      </section>
      <section id="contact" style={{ maxWidth: 800, margin: "0 auto", padding: "0 20px 80px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36 }}>Join The City 🚀</h2>
        <p style={{ opacity: 0.85 }}>Tell us about your business. We will reply promptly.</p>
        <a href={WA} target="_blank" style={{ display: "inline-block", margin: "12px 0 20px", background: "#25D366", color: "white", padding: "14px 28px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>💬 Chat on {WA_LABEL}: +1 683-850-3580</a>
        <div style={{ background: "#1a0033", borderRadius: 24, padding: 28, textAlign: "left" }}>
          <label>Your Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Sarah Johnson" style={{ width: "100%", padding: 14, borderRadius: 12, margin: "8px 0 16px", boxSizing: "border-box" }} />
          <label>What do you need?</label>
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="I need a website for my business..." rows={4} style={{ width: "100%", padding: 14, borderRadius: 12, margin: "8px 0 16px", boxSizing: "border-box" }} />
          <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", background: "#00f0ff", color: "#000", border: "none", padding: 16, borderRadius: 999, fontWeight: 800, cursor: "pointer" }}>{loading ? "Sending..." : "Send Mission Request →"}</button>
          {sent && <p style={{ color: "#00ff88", textAlign: "center" }}>✅ Received! We will contact you soon.</p>}
        </div>
        <p style={{ opacity: 0.7 }}>© 2026 Tech Wealth. All rights reserved.</p>
      </section>
    </div>
  );
}