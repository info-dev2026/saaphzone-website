import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Zap, Shield, Smartphone, BatteryCharging, CheckCircle2, Download, ArrowRight } from "lucide-react";

export const metadata: Metadata = { title: "LEVDC Charger | Saaphzone Technologies" };

export default function LEVDCPage() {
  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", paddingTop: "80px" }}>
      
      {/* HERO SECTION */}
      <section style={{ 
        background: "linear-gradient(145deg, #020817 0%, #0c1a3a 45%, #0a2640 75%, #071428 100%)",
        padding: "5rem 1.5rem 6rem",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "800px", height: "500px", background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 60%)", filter: "blur(60px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <Link href="/services/chargers" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "rgba(255,255,255,0.5)", textDecoration: "none", fontWeight: 600, marginBottom: "2.5rem", transition: "color 0.2s" }}>
            <ArrowLeft size={16} /> Back to Chargers
          </Link>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="responsive-grid">
            <div style={{ paddingTop: "0.5rem" }}>
              <h1 style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 900, lineHeight: 1.05, color: "#ffffff", marginBottom: "1.25rem", fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.03em" }}>
                LEVDC <br />
                <span style={{ background: "linear-gradient(90deg, #818cf8, #6366f1, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Fast Charger
                </span>
              </h1>
              <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "500px" }}>
                Accelerate your micro-mobility fleet with Saaphzone's Light Electric Vehicle (LEV) DC Fast Charger, purpose-built for high-turnaround 2-wheeler and 3-wheeler operations.
              </p>

              <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", padding: "1.25rem 1.5rem", borderRadius: "12px", display: "inline-block", marginBottom: "2.5rem", backdropFilter: "blur(8px)" }}>
                <span style={{ fontWeight: 700, color: "#a5b4fc", display: "block", marginBottom: "0.35rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Available Variants:
                </span>
                <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 700, fontSize: "1.1rem" }}>
                  Type 6 &nbsp;|&nbsp; Type 7 Connectors
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                <Link href="/contact" style={{ padding: "1rem 2.25rem", background: "linear-gradient(135deg, #6366f1, #4f46e5)", color: "white", borderRadius: "12px", textDecoration: "none", fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif", display: "inline-flex", alignItems: "center", gap: "0.5rem", boxShadow: "0 4px 20px rgba(99,102,241,0.4)", transition: "all 0.2s" }}>
                  Request a Quote <ArrowRight size={18} />
                </Link>
                <a href="/LEVDC_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem", fontWeight: 600, color: "#a5b4fc", textDecoration: "none" }}>
                  <span>To know more, <span style={{ textDecoration: "underline" }}>download catalogue</span></span><Download size={18} />
                </a>
              </div>
            </div>

            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", width: "100%", maxWidth: "440px", borderRadius: "24px", background: "#000", padding: "0", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", overflow: "hidden" }}>
                <video src="/LEVDC_Intro.mp4" autoPlay muted loop playsInline style={{ width: "100%", height: "auto", display: "block", aspectRatio: "9/16", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section style={{ padding: "7rem 1.5rem", background: "var(--surface-canvas)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ display: "inline-block", background: "var(--brand-50)", color: "var(--brand-600)", fontSize: "0.75rem", fontWeight: 700, padding: "0.35rem 1rem", borderRadius: "100px", letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: "1rem", border: "1px solid var(--brand-100)" }}>
              Key Features
            </div>
            <h2 style={{ fontSize: "clamp(2rem, 3vw, 2.75rem)", fontWeight: 900, color: "var(--ink-900)", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
              Engineered for the Last Mile
            </h2>
            <p style={{ color: "var(--ink-500)", fontSize: "1.1rem", maxWidth: "600px", margin: "0 auto" }}>
              Built for the unique demands of 2-wheeler and 3-wheeler commercial fleets.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
            {[
              { icon: BatteryCharging, title: "Dual Connector Flexibility", desc: "Type 6 & Type 7 connector options for versatile EV compatibility." },
              { icon: Zap, title: "Smart DC Fast Charging", desc: "Delivers rapid direct-current charging while safeguarding battery life." },
              { icon: Smartphone, title: "Smart Connectivity", desc: "IoT-enabled via 4G/Wi-Fi/Ethernet with OCPP compliance for remote fleet tracking." },
              { icon: Shield, title: "Dual-Gun Charging", desc: "Allows two vehicles to charge at once with dedicated dual emergency shut-off controls." }
            ].map((f, i) => (
               <div key={i} className="feature-card" style={{ background: "#fff", padding: "2.5rem 2rem", borderRadius: "20px", border: "1px solid var(--border-light)", boxShadow: "0 4px 20px rgba(11,18,32,0.02)", transition: "all 0.3s ease" }}>
                 <div style={{ width: 56, height: 56, borderRadius: "16px", background: "var(--brand-50)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", color: "var(--brand-500)" }}>
                   <f.icon size={28} />
                 </div>
                 <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--ink-900)", marginBottom: "0.75rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{f.title}</h3>
                 <p style={{ color: "var(--ink-500)", fontSize: "0.95rem", lineHeight: 1.7 }}>{f.desc}</p>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* REAL-WORLD PERFORMANCE SECTION (Dark Navy, BESS-style) */}
      <section style={{ 
        background: "linear-gradient(145deg, #020817 0%, #0c1a3a 45%, #0a2640 75%, #071428 100%)",
        padding: "7rem 1.5rem",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: "900px", height: "500px", background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 60%)", filter: "blur(70px)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)", backgroundSize: "40px 40px", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div style={{ display: "inline-block", background: "rgba(99,102,241,0.1)", color: "#a5b4fc", fontSize: "0.75rem", fontWeight: 700, padding: "0.5rem 1.25rem", borderRadius: "100px", letterSpacing: "0.09em", textTransform: "uppercase", marginBottom: "1rem", border: "1px solid rgba(99,102,241,0.3)" }}>
              Real-World Performance
            </div>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 900, color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1rem", letterSpacing: "-0.02em", lineHeight: 1.15 }}>
              Maximize Your <br />
              <span style={{ background: "linear-gradient(90deg, #818cf8, #6366f1, #a5b4fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Fleet Uptime
              </span>
            </h2>
            <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.65)", maxWidth: "600px", margin: "0 auto", lineHeight: 1.7 }}>
              For delivery scooters, e-rickshaws, and cargo loaders, every minute off the road is lost revenue.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }} className="responsive-grid">
            <div style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,102,241,0.2)", border: "1px solid rgba(255,255,255,0.1)" }}>
              <Image src="/LEVDC_Charging_Car.jpeg" alt="Light EV charging with LEVDC charger" width={800} height={600} style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(2,8,23,0.85), transparent 60%)" }} />
              <div style={{ position: "absolute", bottom: "1.25rem", left: "1.25rem", background: "rgba(2,8,23,0.7)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", border: "1px solid rgba(99,102,241,0.35)", padding: "0.6rem 1rem", borderRadius: "12px", display: "flex", alignItems: "center", gap: "0.65rem" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#4ade80", display: "inline-block", boxShadow: "0 0 8px rgba(74,222,128,0.8)" }} />
                <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#ffffff", letterSpacing: "0.05em", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>LIVE DEPLOYMENT</span>
              </div>
            </div>

            <div>
              <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
                For delivery scooters, e-rickshaws, and cargo loaders, every minute off the road is lost revenue. The Saaphzone LEVDC charger is engineered to deliver highly efficient power to compact EV batteries, ensuring they get back to work faster.
              </p>
              <p style={{ fontSize: "1.05rem", color: "rgba(255,255,255,0.75)", lineHeight: 1.85, marginBottom: "2.5rem" }}>
                Its compact, wall-mountable design is perfect for tight parking bays and urban depots, while the smart OCPP network allows fleet managers to monitor State of Charge (SoC), manage user access, and schedule charging during off-peak hours.
              </p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  "Simultaneous charging for 2-3 wheelers",
                  "Intelligent battery management safety",
                  "Compact footprint for urban depots",
                  "OCPP smart network ready"
                ].map((item, i) => (
                  <div key={i} className="perf-checklist-item">
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg, #6366f1, #4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 4px 12px rgba(99,102,241,0.4)" }}>
                      <CheckCircle2 size={16} color="white" />
                    </div>
                    <span style={{ color: "rgba(255,255,255,0.9)", fontWeight: 600, fontSize: "0.95rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          .perf-checklist-item { display: flex; align-items: center; gap: 0.875rem; background: rgba(255,255,255,0.04); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); padding: 1.1rem 1.25rem; border-radius: 14px; border: 1px solid rgba(99,102,241,0.2); transition: all 0.3s ease; }
          .perf-checklist-item:hover { border-color: rgba(99,102,241,0.5); background: rgba(99,102,241,0.08); transform: translateX(6px); }
        `}} />
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "6rem 1.5rem", background: "linear-gradient(135deg, #0b1220, #1e1b4b)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "100%", height: "100%", backgroundImage: "radial-gradient(circle at center, rgba(99,102,241,0.2) 0%, transparent 60%)", pointerEvents: "none" }} />
        
        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Power Your 2W & 3W Fleets
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Set up reliable, high-speed charging stations for India's fastest-growing electric mobility segment.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "#ffffff", color: "var(--brand-600)", borderRadius: "100px", textDecoration: "none", fontWeight: 800, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              Talk to an Expert <ArrowRight size={18} />
            </Link>
            <a href="/LEVDC_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "rgba(255,255,255,0.1)", color: "#ffffff", borderRadius: "100px", textDecoration: "none", fontWeight: 700, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", border: "1px solid rgba(255,255,255,0.2)" }}>
              Download Catalogue <Download size={18} />
            </a>
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) { 
          .responsive-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } 
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(99,102,241,0.08) !important;
          border-color: var(--brand-300) !important;
        }
      `}} />
    </div>
  );
}