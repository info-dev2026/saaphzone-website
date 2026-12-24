import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Activity, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Pollution Monitoring Devices | Saaphzone Technologies",
  description: "Advanced environmental monitoring equipment including Flow Meters, SPM Analyzers, Water Analyzers, AAQMS, and Gas Analyzers.",
};

const devices = [
  {
    title: "SPM Analyzer",
    desc: "Real-time dust concentration tracking in flue gas using rugged optical technology.",
    href: "/services/pollution-monitoring/spm",
    image: "/SPM_Analyzer.jpeg",
    badge: "Stack Monitoring",
  },
  {
    title: "Water Analyzer",
    desc: "Continuous water quality monitoring for pH, TDS, DO, and turbidity.",
    href: "/services/pollution-monitoring/water-analyzer",
    image: "/Water_Analyzer.jpeg",
    badge: "Water Quality",
  },
  {
    title: "AAQMS",
    desc: "Ambient Air Quality Monitoring System for real-time PM2.5, PM10, and gas tracking.",
    href: "/services/pollution-monitoring/aaqms",
    image: "/AAQMS.jpeg",
    badge: "Smart City",
  },
  {
    title: "Gas Analyzer",
    desc: "High-precision stack gas analyzers for SO2, NOx, CO, and CO2 emissions.",
    href: "/services/pollution-monitoring/gas-analyzer",
    image: "/Gas_Analyzer.jpeg",
    badge: "CEMS",
  },
  {
    title: "Flow Meter",
    desc: "Electromagnetic flow meters for precise, obstructionless liquid measurement.",
    href: "/services/pollution-monitoring/flow-meter",
    image: "/Flow_Meter.jpeg",
    badge: "Industrial Grade",
  },
];

export default function PollutionMonitoringPage() {
  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", paddingTop: "80px" }}>
      
      {/* HERO SECTION (Dark Navy) */}
      <section
        style={{
          background: "linear-gradient(145deg, #020817 0%, #0c1a3a 45%, #0a2640 75%, #071428 100%)",
          padding: "6rem 1.5rem 5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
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
          <div style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", padding: "0.5rem 1.25rem", borderRadius: "100px", marginBottom: "1.5rem" }}>
              <Activity size={16} color="#a5b4fc" />
              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: "#a5b4fc", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Environmental Monitoring
              </span>
            </div>

            <h1 style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 900, color: "#ffffff", marginBottom: "1.5rem", fontFamily: "'Plus Jakarta Sans', sans-serif", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              Pollution Monitoring <br />
              <span style={{ backgroundImage: "linear-gradient(90deg, #818cf8, #6366f1, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Devices
              </span>
            </h1>

            <p style={{ fontSize: "1.15rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.75 }}>
              Industry-leading analyzers and sensors engineered for accurate, real-time compliance and environmental data tracking.
            </p>
          </div>
        </div>
      </section>

      {/* DEVICES GRID (Light Section) */}
      <section style={{ padding: "6rem 1.5rem", background: "var(--surface-canvas)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
            <div style={{ height: "2px", flex: 1, background: "linear-gradient(90deg, transparent, var(--brand-200))" }} />
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--ink-900)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Our Monitoring Lineup</h2>
            <div style={{ height: "2px", flex: 1, background: "linear-gradient(90deg, var(--brand-200), transparent)" }} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: "2rem",
            }}
          >
            {devices.map((prod, i) => (
              <Link
                key={i}
                href={prod.href}
                className="device-card"
                style={{
                  background: "#ffffff",
                  border: "1px solid var(--border-light)",
                  borderRadius: "24px",
                  padding: "1.5rem",
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                  boxShadow: "0 4px 20px rgba(11,18,32,0.03)"
                }}
              >
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "4 / 3",
                    background: "var(--surface-canvas)",
                    borderRadius: "16px",
                    marginBottom: "1.5rem",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Image
                    src={prod.image}
                    alt={prod.title}
                    fill
                    style={{ objectFit: "contain", padding: "10px" }}
                  />
                  
                  {prod.badge && (
                    <span
                      style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        background: "var(--brand-500)",
                        color: "white",
                        fontSize: "0.7rem",
                        fontWeight: 800,
                        padding: "0.35rem 0.75rem",
                        borderRadius: "100px",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        boxShadow: "0 4px 12px rgba(99,102,241,0.3)",
                      }}
                    >
                      {prod.badge}
                    </span>
                  )}
                </div>

                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    color: "var(--ink-900)",
                    marginBottom: "0.5rem",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {prod.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--ink-400)",
                    lineHeight: 1.6,
                    flexGrow: 1,
                    marginBottom: "1.5rem",
                  }}
                >
                  {prod.desc}
                </p>
                
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "1rem",
                    borderTop: "1px solid var(--border-light)",
                  }}
                >
                  <span style={{ color: "var(--brand-500)", fontWeight: 700, fontSize: "0.95rem" }}>
                    View Specs
                  </span>
                  <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--brand-50)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-500)" }}>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "6rem 1.5rem", background: "linear-gradient(135deg, #0b1220, #1e1b4b)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "100%", height: "100%", backgroundImage: "radial-gradient(circle at center, rgba(99,102,241,0.2) 0%, transparent 60%)", pointerEvents: "none" }} />
        
        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Need Help Choosing a Monitor?
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Our experts can help you design a complete environmental monitoring network for your facility.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "#ffffff", color: "var(--brand-600)", borderRadius: "100px", textDecoration: "none", fontWeight: 800, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              Contact Sales <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        .device-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(99,102,241,0.12) !important;
          border-color: var(--brand-300) !important;
        }
      `}} />
    </div>
  );
}