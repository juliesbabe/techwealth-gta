"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

const projects = [
  { title: "Luxe Beauty Store", cat: "E-commerce", desc: "Beauty brand store that sells 24/7", color: "linear-gradient(135deg,#ff2e88,#8b00ff)" },
  { title: "Abuja Law Firm", cat: "Business", desc: "Clean professional site that brings clients", color: "linear-gradient(135deg,#00f0ff,#0066ff)" },
  { title: "VeraBloom Natural", cat: "E-commerce", desc: "Natural skincare landing + shop", color: "linear-gradient(135deg,#ff9a00,#ff2e88)" },
  { title: "Lagos Restaurant", cat: "Business", desc: "Menu, bookings and 【entity-WhatsApp¦canonical_name=WhatsApp】 orders", color: "linear-gradient(135deg,#00ff88,#00f0ff)" },
  { title: "Fitness Coach", cat: "Landing Page", desc: "High-converting landing page", color: "linear-gradient(135deg,#8b00ff,#ff2e88)" },
  { title: "Gadget Store", cat: "E-commerce", desc: "Gadget shop with fast checkout", color: "linear-gradient(135deg,#0066ff,#00f0ff)" },
];
const missions = [
  { title: "Business Websites", desc: "Professional website that makes your business look established.", price: "From ₦150k / £250" },
  { title: "E-commerce Stores", desc: "Online store that sells while you sleep.", price: "From ₦200k / £350" },
  { title: "Landing Pages", desc: "One page that turns visitors into buyers.", price: "From ₦80k / £120" },
  { title: "Website Redesign", desc: "We rebuild your old website in a modern style.", price: "From ₦100k / £150" },
];

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [country, setCountry] = useState("NG");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const filtered = filter === "All" ? projects : projects.filter(p => p.cat === filter);

  async function handleSubmit() {
    if (!name || !message) return alert("Please enter your name and message");
    setLoading(true);
    const { error } = await supabase.from("inquiries").insert({ name, message });
    setLoading(false);
    if (error) return alert("Error: " + error.message);
    setSent(true); setName(""); setMessage("");
  }

  return (
    <div style={{ background: "#0b0014", minHeight: "100vh", color: "white" }}>
      <nav style={{ display: "flex", justifyContent: "space-between", padding: "18px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <b style={{ fontSize: 22 }}>TECH <span style={{ color: "#ff2e88" }}>WEALTH</span></b>
        <a href="#contact" style={{ background: "#ff2e88", color: "white", padding: "8px 16px", borderRadius: 999, textDecoration: "none", fontWeight: 700 }}>Start Mission</a>
      </nav>

      <section style={{ textAlign: "center", padding: "70px 20px", background: "linear-gradient(180deg,#ff2e88,#8b00ff 50%,#0b0014)" }}>
        <p style={{ letterSpacing: 3, fontWeight: 700 }}>🌴 WELCOME TO TECH WEALTH CITY 🌴</p>
        <h1 style={{ fontSize: 64, margin: "16px 0", fontWeight: 900, textShadow: "4px 4px 0 #000" }}>TECH WEALTH<br />VI</h1>
        <p style={{ fontSize: 20, maxWidth: 600, margin: "0 auto" }}>We Build Websites That Sell.</p>
        <div style={{ marginTop: 24 }}>
          <a href="#contact" style={{ background: "#00f0ff", color: "#000", padding: "14px 28px", borderRadius: 999, fontWeight: 800, textDecoration: "none" }}>Start Your Mission →</a>
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 20px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36 }}>Choose Your Mission 🎮</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16, marginTop: 28 }}>
          {missions.map((m, i) => (
            <div key={m.title} style={{ background: "#1a0033", borderRadius: 20, padding: 22, border: "1px solid #ff2e8855" }}>
              <div style={{ color: "#00f0ff", fontWeight: 800, fontSize: 12 }}>MISSION 0{i + 1}</div>
              <h3>{m.title}</h3><p style={{ opacity: 0.85 }}>{m.desc}</p>
              <b style={{ color: "#ff9a00" }}>{m.price}</b>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px 60px" }}>
        <h2 style={{ textAlign: "center", fontSize: 36 }}>City Territories 🗺️</h2>
        <div style={{ display: "flex", gap: 8, justifyContent: "center", margin: "20px 0", flexWrap: "wrap" }}>
          {["All", "Business", "E-commerce", "Landing Page"].map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{ background: filter === c ? "#ff2e88" : "#ffffff15", color: "white", border: "none", padding: "10px 18px", borderRadius: 999, cursor: "pointer", fontWeight: 700 }}>{c}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
          {filtered.map(p => (
            <div key={p.title} style={{ background: "#1a0033", borderRadius: 20, overflow: "hidden" }}>
              <div style={{ height: 140, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>🌆</div>
              <div style={{ padding: 20 }}><span style={{ color: "#00f0ff", fontSize: 12 }}>{p.cat}</span><h3>{p.title}</h3><p style={{ opacity: 0.85 }}>{p.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px 60px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36 }}>Choose Your Ride 💰</h2>
        <div style={{ margin: "20px 0" }}>
          <button onClick={() => setCountry("NG")} style={{ background: country === "NG" ? "#ff2e88" : "#ffffff15", color: "white", border: "none", padding: "10px 22px", borderRadius: 999, fontWeight: 800, cursor: "pointer" }}>🇳🇬 Nigeria</button>{" "}
          <button onClick={() => setCountry("UK")} style={{ background: country === "UK" ? "#ff2e88" : "#ffffff15", color: "white", border: "none", padding: "10px 22px", borderRadius: 999, fontWeight: 800, cursor: "pointer" }}>🇬🇧 UK</button>
        </div>
        <div style={{ background: "linear-gradient(135deg,#ff2e88,#8b00ff)", borderRadius: 24, padding: 32 }}>
          <div style={{ fontSize: 48, fontWeight: 900 }}>{country === "NG" ? "₦150,000" : "£250"}</div>
          <p style={{ fontWeight: 700 }}>{country === "NG" ? "Pay in 3 instalments — ₦50,000 x 3" : "One-time payment"}</p>
          <p>✅ 5-Page Website ✅ Mobile Friendly ✅ 【entity-WhatsApp¦canonical_name=WhatsApp】 + Contact Form</p>
        </div>
      </section>

      <section id="contact" style={{ maxWidth: 800, margin: "0 auto", padding: "0 20px 80px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36 }}>Join The City 🚀</h2>
        <p style={{ opacity: 0.85 }}>Tell us about your business. We will reply promptly.</p>
        <div style={{ background: "#1a0033", borderRadius: 24, padding: 28, textAlign: "left" }}>
          <label>Your Name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Sarah Johnson" style={{ width: "100%", padding: 14, borderRadius: 12, margin: "8px 0 16px", boxSizing: "border-box" }} />
          <label>What do you need?</label>
          <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="I need a website for my business..." rows={4} style={{ width: "100%", padding: 14, borderRadius: 12, margin: "8px 0 16px", boxSizing: "border-box" }} />
          <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", background: "#00f0ff", color: "#000", border: "none", padding: 16, borderRadius: 999, fontWeight: 800, cursor: "pointer" }}>
            {loading ? "Sending..." : "Send Mission Request →"}
          </button>
          {sent && <p style={{ color: "#00ff88", textAlign: "center" }}>✅ Received! We will contact you soon.</p>}
        </div>
        <p style={{ opacity: 0.7 }}>© 2026 Tech Wealth. All rights reserved.</p>
      </section>
    </div>
  );
}