import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Activity, Wind, Globe, ShieldCheck, CheckCircle2, Download, ArrowRight, Wifi, Gauge, Cloud, Factory, Thermometer, Droplet, Cpu, Radio } from "lucide-react";
import AnimatedHeading from "@/components/home/AnimatedHeading";

export const metadata: Metadata = {
  title: "AAQMS | Saaphzone Technologies",
  description: "Ambient Air Quality Monitoring System for continuous, real-time monitoring of outdoor air pollution and weather conditions.",
};

export default function AAQMSPage() {
  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", paddingTop: "80px" }}>
      
      {/* HERO SECTION (Neutral Light Background) */}
      <section style={{ 
        background: "linear-gradient(145deg, #f8fafc 0%, #f1f5f9 50%, #ffffff 100%)",
        padding: "5rem 1.5rem 6rem",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ position: "absolute", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "800px", height: "500px", background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 60%)", filter: "blur(60px)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          
          <Link href="/services/pollution-monitoring" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--brand-500)", textDecoration: "none", fontWeight: 600, marginBottom: "2.5rem", transition: "color 0.2s" }}>
            <ArrowLeft size={16} /> Back to Pollution Monitoring
          </Link>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="responsive-grid">
            
            <div style={{ paddingTop: "0.5rem" }}>
              <h1 style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 900, lineHeight: 1.05, color: "var(--ink-900)", marginBottom: "1.25rem", fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.03em" }}>
                Ambient Air <br />
                <span style={{ background: "linear-gradient(90deg, var(--brand-400), var(--brand-600))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Quality Monitoring
                </span>
              </h1>
              <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "520px" }}>
                An automated environmental solution engineered to continuously monitor outdoor air pollution and weather conditions in real time. Built for 24/7 operation across industrial perimeters and urban zones.
              </p>

              <div style={{ background: "#ffffff", border: "1px solid var(--border-light)", padding: "1.25rem 1.5rem", borderRadius: "12px", display: "inline-block", marginBottom: "2.5rem", boxShadow: "0 4px 12px rgba(11,18,32,0.03)" }}>
                <span style={{ fontWeight: 700, color: "var(--brand-600)", display: "block", marginBottom: "0.35rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Monitored Parameters:
                </span>
                <span style={{ color: "var(--ink-700)", fontWeight: 700, fontSize: "1.05rem" }}>
                  PM2.5 · PM10 · SO₂ · NOx · CO · O₃
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                <Link href="/contact" style={{ padding: "1rem 2.25rem", background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))", color: "white", borderRadius: "12px", textDecoration: "none", fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif", display: "inline-flex", alignItems: "center", gap: "0.5rem", boxShadow: "0 8px 24px rgba(99,102,241,0.35)", transition: "all 0.2s" }}>
                  Request a Quote <ArrowRight size={18} />
                </Link>
                <a href="/AAQMS_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem", fontWeight: 600, color: "var(--brand-600)", textDecoration: "none" }}>
                  <span>To know more, <span style={{ textDecoration: "underline" }}>download catalogue</span></span><Download size={18} />
                </a>
              </div>
            </div>

            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", width: "100%", maxWidth: "440px", borderRadius: "24px", background: "#000", padding: "0", border: "4px solid #ffffff", boxShadow: "0 30px 60px rgba(11,18,32,0.15)", overflow: "hidden" }}>
                <video src="/AAQMS_Intro.mp4" autoPlay muted loop playsInline style={{ width: "100%", height: "auto", display: "block", aspectRatio: "9/16", objectFit: "cover" }} />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section style={{ padding: "7rem 1.5rem", background: "var(--surface-canvas)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <AnimatedHeading
            badge="Overview"
            title="Continuous Environmental Intelligence"
            subtitle="Real-time monitoring of air quality and meteorological conditions for industrial and urban zones."
          />
          <div style={{ background: "#ffffff", padding: "3rem", borderRadius: "20px", border: "1px solid var(--border-light)", boxShadow: "0 10px 30px rgba(11,18,32,0.03)" }}>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              Saaphzone's <strong>Ambient Air Quality Monitoring System (AAQMS)</strong> is an automated environmental solution engineered to continuously monitor outdoor air pollution and weather conditions in real time. Built for 24/7 operation across industrial perimeters and urban zones, it utilizes a cyclone-type sample detection method paired with a <strong>660 nm optical laser sensor</strong> to track particulate matter accurately.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              The system measures <strong>PM2.5</strong> (0.3 to 2.5 µm) and <strong>PM10</strong> (0.3 to 10.0 µm) across a wide mass concentration range of <strong>0 to 1,000 µg/m³</strong>, delivering high-resolution PM2.5 mass concentration outputs alongside key gaseous pollutants. Simultaneously, integrated meteorological sensors record wind speed, wind direction, temperature, and humidity to map how emissions disperse across the surrounding environment.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              To guarantee laboratory-grade precision, automated calibration routines continuously validate sensor readings and minimize baseline drift. An onboard <strong>Data Acquisition System (DAS)</strong> logs all incoming data, computes rolling averages, and flags any threshold anomalies automatically.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              Through built-in wireless telemetry, the unit enables seamless, real-time data transmission and automated submission directly to <strong>CPCB and SPCB central servers</strong>. Operators also gain instant cloud dashboard access and automated alerts whenever emissions approach prescribed National Ambient Air Quality Standards (NAAQS).
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "2rem" }}>
              Housed inside a rugged, weatherproof outdoor enclosure, the system ensures uninterrupted performance in harsh industrial climates. Ultimately, this AAQMS delivers reliable, compliant, and actionable air quality intelligence to protect public health and meet regulatory norms.
            </p>
            <div style={{ padding: "1rem 1.5rem", background: "var(--brand-50)", borderRadius: "12px", borderLeft: "4px solid var(--brand-500)" }}>
              <p style={{ fontSize: "0.95rem", color: "var(--brand-700)", fontWeight: 700, margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Reliable. Compliant. Actionable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KEY FEATURES SECTION */}
      <section style={{ padding: "7rem 1.5rem", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <AnimatedHeading
            badge="Key Features"
            title="Complete Environmental Intelligence"
            subtitle="Industrial-grade sensors designed for continuous, accurate environmental monitoring."
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {[
              { icon: Gauge, title: "Precision Optical PM Sensing", desc: "Cyclone-type sample detection with 660 nm laser to accurately measure PM2.5 (0.3–2.5 µm) and PM10 (0.3–10.0 µm)." },
              { icon: Activity, title: "Wide Measurement Range", desc: "Tracks particulate mass concentrations from 0 to 1,000 µg/m³ with dedicated PM2.5 mass concentration output alongside toxic gases (SO₂, NOx, CO, O₃, NH₃)." },
              { icon: Globe, title: "Direct CPCB & SPCB Telemetry", desc: "Integrated wireless data transmission for automated, real-time data submission directly to CPCB and SPCB central servers." },
              { icon: Thermometer, title: "Weather & Dispersion Tracking", desc: "Captures wind speed, wind direction, temperature, and humidity to map how emissions spread around industrial perimeters." },
              { icon: ShieldCheck, title: "Rugged 24/7 Outdoor Enclosure", desc: "Weatherproof industrial cabinet with automated data logging and threshold alerts for uninterrupted field operation." },
              { icon: Wifi, title: "Cloud Dashboard & Alerts", desc: "Instant access to real-time data and automated alerts whenever emissions approach prescribed NAAQS limits." }
            ].map((f, i) => (
               <div key={i} className="feature-card" style={{ background: "var(--surface-canvas)", padding: "2.5rem 2rem", borderRadius: "20px", border: "1px solid var(--border-light)", boxShadow: "0 4px 20px rgba(11,18,32,0.02)", transition: "all 0.3s ease" }}>
                 <div style={{ width: 56, height: 56, borderRadius: "16px", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", color: "var(--brand-500)", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
                   <f.icon size={28} />
                 </div>
                 <h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--ink-900)", marginBottom: "0.75rem", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{f.title}</h3>
                 <p style={{ color: "var(--ink-500)", fontSize: "0.95rem", lineHeight: 1.7 }}>{f.desc}</p>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATIONS SECTION */}
      <section style={{ padding: "7rem 1.5rem", background: "var(--surface-canvas)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <AnimatedHeading
            badge="Applications"
            title="Built for Every Environment"
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {[
              { icon: Factory, label: "Industrial Perimeters" },
              { icon: Factory, label: "Urban Zones" },
              { icon: Factory, label: "Smart Cities" },
              { icon: Factory, label: "Traffic Intersections" },
              { icon: Factory, label: "Construction Sites" },
              { icon: Factory, label: "Ports & Airports" },
              { icon: Factory, label: "Environmental Research" },
              { icon: Factory, label: "Mining Operations" }
            ].map((app, i) => (
              <div key={i} style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "16px", border: "1px solid var(--border-light)", display: "flex", alignItems: "center", gap: "0.875rem", transition: "all 0.2s", boxShadow: "0 4px 12px rgba(11,18,32,0.02)" }}>
                <div style={{ width: 44, height: 44, borderRadius: "12px", background: "var(--brand-50)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--brand-500)", flexShrink: 0 }}>
                  <app.icon size={22} />
                </div>
                <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--ink-900)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{app.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIFESTYLE SECTION — IMAGE SIZE REDUCED */}
      <section style={{ padding: "7rem 1.5rem", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <AnimatedHeading
            badge="Real-World Performance"
            title="Smart City Air Quality Networks"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="responsive-grid">
            
            {/* 👇 IMAGE — REDUCED SIZE, CENTERED */}
            <div style={{ 
              position: "relative", 
              borderRadius: "32px", 
              overflow: "hidden", 
              boxShadow: "0 20px 50px rgba(11,18,32,0.12)", 
              border: "1px solid var(--border-light)", 
              maxWidth: "480px",
              margin: "0 auto"
            }}>
              <Image 
                src="/AAQMS.jpeg" 
                alt="AAQMS installed in a smart city" 
                width={600} 
                height={450} 
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }} 
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,18,32,0.3), transparent)" }} />
            </div>

            <div>
              <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                The Saaphzone AAQMS forms the backbone of urban air quality monitoring. Deployed across traffic intersections, industrial perimeters, and public parks, it provides city planners with the data needed to make informed environmental decisions.
              </p>
              <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
                All data is seamlessly integrated with our central dashboard, allowing operators to view live AQI maps, generate compliance reports, and receive instant alerts when pollutant levels exceed safe thresholds.
              </p>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {[
                  "Live AQI data transmission to CPCB",
                  "Modular sensor bays for easy upgrades",
                  "Low-power operation with solar integration",
                  "Automated zero and span calibration"
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.875rem", background: "var(--surface-canvas)", padding: "1rem 1.25rem", borderRadius: "12px", border: "1px solid var(--border-light)" }}>
                    <div style={{ width: 24, height: 24, borderRadius: "50%", background: "var(--brand-100)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <CheckCircle2 size={14} color="var(--brand-600)" />
                    </div>
                    <span style={{ color: "var(--ink-700)", fontWeight: 600, fontSize: "0.95rem" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding: "6rem 1.5rem", background: "linear-gradient(135deg, #0b1220, #1e1b4b)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "100%", height: "100%", backgroundImage: "radial-gradient(circle at center, rgba(99,102,241,0.2) 0%, transparent 60%)", pointerEvents: "none" }} />
        
        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#ffffff", fontFamily: "'Plus Jakarta Sans', sans-serif", marginBottom: "1rem", letterSpacing: "-0.02em" }}>
            Monitor Your City's Air Quality
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Contact our environmental experts to design an AAQMS network tailored to your regulatory needs.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "#ffffff", color: "var(--brand-600)", borderRadius: "100px", textDecoration: "none", fontWeight: 800, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              Talk to an Expert <ArrowRight size={18} />
            </Link>
            <a href="/AAQMS_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "rgba(255,255,255,0.1)", color: "#ffffff", borderRadius: "100px", textDecoration: "none", fontWeight: 700, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", border: "1px solid rgba(255,255,255,0.2)" }}>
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