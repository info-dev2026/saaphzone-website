"use client";

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Zap } from "lucide-react";

const chargers = [
  { title: "240 kW DC Fast Charger", desc: "Dual-gun ultra-fast charging for highways and fleet hubs.", href: "/services/chargers/240kw", image: "/DC_240k.jpeg", badge: "Flagship", stats: "120kW + 120kW" },
  { title: "120 kW DC Fast Charger", desc: "Versatile dual-port charger ideal for commercial hubs.", href: "/services/chargers/120kw", image: "/DC_120k.jpeg", badge: "Popular", stats: "60kW + 60kW" },
  { title: "60 kW DC Fast Charger", desc: "Compact dual port DC charging for fleet depots.", href: "/services/chargers/60kw", image: "/DC_60k.jpeg", badge: null, stats: "30kW + 30kW" },
  { title: "30 kW DC Fast Charger", desc: "Entry-level DC charging for small businesses and parking lots.", href: "/services/chargers/30kw", image: "/DC_30k.jpeg", badge: "New", stats: "30kW Output" },
  { title: "LEVDC Charger", desc: "Purpose-built DC fast charging for 2-wheelers and 3-wheelers.", href: "/services/chargers/levdc", image: "/LEVDC_Charger.jpeg", badge: null, stats: "Dual Connector" },
  { title: "Smart AC Chargers", desc: "Type-2 AC charging stations for residential and commercial spaces.", href: "/services/chargers/ac", image: "/AC_Charger.jpeg", badge: null, stats: "7.2 - 22 kW" },
];

export default function ChargersPage() {
  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", paddingTop: "80px" }}>
      
      {/* HERO SECTION */}
      <section style={{ 
        background: "linear-gradient(145deg, #020817 0%, #0c1a3a 45%, #0a2640 75%, #071428 100%)",
        padding: "8rem 1.5rem 6rem", 
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Ambient Glow */}
        <div style={{ position: "absolute", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "800px", height: "500px", background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 60%)", filter: "blur(60px)", pointerEvents: "none" }} />
        
        {/* Grid Overlay */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          
          {/* 👇 BACK LINK — LEFT ALIGNED, PILL STYLE, GOES TO HOME */}
          <div style={{ display: "flex", justifyContent: "flex-start", marginBottom: "2rem" }}>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "rgba(255,255,255,0.75)",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.15)",
                padding: "0.55rem 1.1rem",
                borderRadius: "100px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.875rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                transition: "all 0.2s ease",
              }}
            >
              <ArrowLeft size={16} /> Back to Home
            </Link>
          </div>

          {/* CENTERED CONTENT */}
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", padding: "0.5rem 1.25rem", borderRadius: "100px", marginBottom: "2rem" }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#818cf8", display: "inline-block", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#a5b4fc", textTransform: "uppercase", letterSpacing: "0.08em" }}>EV Charging Infrastructure</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 900, color: "#ffffff", marginBottom: "1.5rem", fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.1, letterSpacing: "-0.03em" }}
            >
              Powering the <br />
              <span style={{ backgroundImage: "linear-gradient(90deg, #818cf8, #6366f1, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                EV Revolution
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: "1.15rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.75, maxWidth: "700px", margin: "0 auto 3rem" }}
            >
              Reliable, high-efficiency charging infrastructure engineered for India's toughest conditions. From 30kW to 240kW, we have the perfect charger for your fleet or commercial hub.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ display: "flex", gap: "2rem", justifyContent: "center", flexWrap: "wrap" }}
            >
              {[
                { label: "Max Output", value: "240 kW" },
                { label: "Configurations", value: "6 Models" },
                { label: "Network", value: "OCPP 2.0.1" }
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: 900, color: "#a5b4fc", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{stat.value}</div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "0.25rem" }}>{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CHARGER GRID SECTION */}
      <section style={{ padding: "6rem 1.5rem 6rem", background: "var(--surface-canvas)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
            <div style={{ height: "2px", flex: 1, background: "linear-gradient(90deg, transparent, var(--brand-200))" }} />
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--ink-900)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Charging Lineup</h2>
            <div style={{ height: "2px", flex: 1, background: "linear-gradient(90deg, var(--brand-200), transparent)" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "2rem" }}>
            {chargers.map((prod, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={prod.href} style={{ textDecoration: "none", display: "block", height: "100%" }}>
                  <div style={{ 
                    background: "#ffffff", 
                    border: "1px solid var(--border-light)", 
                    borderRadius: "24px", 
                    padding: "1.5rem", 
                    height: "100%", 
                    display: "flex", 
                    flexDirection: "column",
                    transition: "all 0.3s ease",
                    boxShadow: "0 4px 20px rgba(11,18,32,0.03)"
                  }}
                  className="charger-card"
                  >
                    <div style={{ width: "100%", aspectRatio: "4 / 3", background: "var(--surface-canvas)", borderRadius: "16px", marginBottom: "1.5rem", position: "relative", overflow: "hidden" }}>
                      <Image src={prod.image} alt={prod.title} fill style={{ objectFit: "contain", padding: "15px" }} />
                      
                      {prod.badge && (
                        <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "var(--brand-500)", color: "white", fontSize: "0.7rem", fontWeight: 800, padding: "0.35rem 0.75rem", borderRadius: "100px", textTransform: "uppercase", letterSpacing: "0.05em", boxShadow: "0 4px 12px rgba(99,102,241,0.3)" }}>
                          {prod.badge}
                        </div>
                      )}

                      <div style={{ position: "absolute", bottom: "1rem", left: "1rem", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(4px)", color: "var(--ink-900)", fontSize: "0.75rem", fontWeight: 800, padding: "0.35rem 0.75rem", borderRadius: "8px", border: "1px solid var(--border-light)" }}>
                        {prod.stats}
                      </div>
                    </div>

                    <h3 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--ink-900)", marginBottom: "0.5rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{prod.title}</h3>
                    <p style={{ fontSize: "0.95rem", color: "var(--ink-500)", flexGrow: 1, marginBottom: "1.5rem", lineHeight: 1.6 }}>{prod.desc}</p>
                    
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1rem", borderTop: "1px solid var(--border-light)" }}>
                      <span style={{ color: "var(--brand-500)", fontWeight: 700, fontSize: "0.95rem" }}>View Specs</span>
                      <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--brand-50)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-500)" }}>
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section style={{ padding: "6rem 1.5rem", background: "linear-gradient(135deg, var(--brand-600), var(--brand-500))", textAlign: "center" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1rem" }}>Ready to Electrify Your Space?</h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.8)", marginBottom: "2.5rem" }}>Talk to our experts to find the perfect charging solution for your business or fleet.</p>
          <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "#ffffff", color: "var(--brand-600)", borderRadius: "100px", textDecoration: "none", fontWeight: 800, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: "0 10px 30px rgba(0,0,0,0.2)" }}>
            Get a Custom Quote <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 0 0 rgba(129,140,248,0.5); }
          50% { opacity: 0.7; transform: scale(0.9); box-shadow: 0 0 0 6px rgba(129,140,248,0); }
        }
        .charger-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(99,102,241,0.12) !important;
          border-color: var(--brand-300) !important;
        }
      `}} />
    </div>
  );
}