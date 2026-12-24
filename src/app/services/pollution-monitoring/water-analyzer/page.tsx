import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Activity, ShieldCheck, Globe, CheckCircle2, Download, ArrowRight, Wifi, Waves, FlaskConical, Droplet, Factory } from "lucide-react";
import AnimatedHeading from "@/components/home/AnimatedHeading";

export const metadata: Metadata = {
  title: "Water Analyser | Saaphzone Technologies",
  description: "Advanced, high-performance water quality monitoring solution for continuous, real-time analysis of multiple water parameters.",
};

export default function WaterAnalyzerPage() {
  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", paddingTop: "80px" }}>
      
      {/* HERO SECTION (Neutral Light Background) */}
      <section style={{ 
        background: "linear-gradient(145deg, #f8fafc 0%, #f1f5f9 50%, #ffffff 100%)",
        padding: "5rem 1.5rem 6rem",
        position: "relative",
        overflow: "hidden"
      }}>
        {/* Subtle Indigo Glow */}
        <div style={{ position: "absolute", top: "-20%", left: "50%", transform: "translateX(-50%)", width: "800px", height: "500px", background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 60%)", filter: "blur(60px)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          
          <Link href="/services/pollution-monitoring" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "var(--brand-500)", textDecoration: "none", fontWeight: 600, marginBottom: "2.5rem", transition: "color 0.2s" }}>
            <ArrowLeft size={16} /> Back to Pollution Monitoring
          </Link>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="responsive-grid">
            
            <div style={{ paddingTop: "0.5rem" }}>
              <h1 style={{ fontSize: "clamp(2.5rem, 4vw, 3.5rem)", fontWeight: 900, lineHeight: 1.05, color: "var(--ink-900)", marginBottom: "1.25rem", fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.03em" }}>
                Water <br />
                <span style={{ backgroundImage: "linear-gradient(90deg, var(--brand-400), var(--brand-600))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Analyser
                </span>
              </h1>
              <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "520px" }}>
                Continuous, real-time analysis of multiple water parameters. Powered by advanced optical technology for accurate, reliable measurement of up to seven user-selectable parameters.
              </p>

              {/* Parameters Highlight Box */}
              <div style={{ background: "#ffffff", border: "1px solid var(--border-light)", padding: "1.25rem 1.5rem", borderRadius: "12px", display: "inline-block", marginBottom: "2.5rem", boxShadow: "0 4px 12px rgba(11,18,32,0.03)" }}>
                <span style={{ fontWeight: 700, color: "var(--brand-600)", display: "block", marginBottom: "0.35rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Measurable Parameters:
                </span>
                <span style={{ color: "var(--ink-700)", fontWeight: 700, fontSize: "1.05rem" }}>
                  COD · BOD · TSS · TOC · pH · Turbidity · DO · Conductivity
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                <Link href="/contact" style={{ padding: "1rem 2.25rem", background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))", color: "white", borderRadius: "12px", textDecoration: "none", fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif", display: "inline-flex", alignItems: "center", gap: "0.5rem", boxShadow: "0 8px 24px rgba(99,102,241,0.35)", transition: "all 0.2s" }}>
                  Request a Quote <ArrowRight size={18} />
                </Link>
                <a href="/Water_Analyzer_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem", fontWeight: 600, color: "var(--brand-600)", textDecoration: "none" }}>
                  <span>To know more, <span style={{ textDecoration: "underline" }}>download catalogue</span></span><Download size={18} />
                </a>
              </div>
            </div>

            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", width: "100%", maxWidth: "440px", borderRadius: "24px", background: "#000", padding: "0", border: "4px solid #ffffff", boxShadow: "0 30px 60px rgba(11,18,32,0.15)", overflow: "hidden" }}>
                <video src="/Water_Analyzer_Intro.mp4" autoPlay muted loop playsInline style={{ width: "100%", height: "auto", display: "block", aspectRatio: "9/16", objectFit: "cover" }} />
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
            title="Advanced Water Quality Monitoring"
            subtitle="The Water Analyser by Saaphzone Technologies delivers continuous, real-time analysis for wastewater treatment, industrial facilities, and river monitoring."
          />
          <div style={{ background: "#ffffff", padding: "3rem", borderRadius: "20px", border: "1px solid var(--border-light)", boxShadow: "0 10px 30px rgba(11,18,32,0.03)" }}>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              The <strong>Water Analyser</strong> by Saaphzone Technologies is an advanced, high-performance water quality monitoring solution designed for continuous, real-time analysis of multiple water parameters.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              Powered by <strong>advanced optical technology</strong>, it provides accurate and reliable measurements of up to seven user-selectable parameters, including COD, BOD, TSS, TOC, pH, turbidity, dissolved oxygen, conductivity, nitrates and more.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "2rem" }}>
              Featuring a modular design, intelligent monitoring capabilities and a user-friendly touchscreen interface, it ensures efficient water quality management across wastewater treatment plants, industrial facilities and river monitoring stations.
            </p>
            <div style={{ padding: "1rem 1.5rem", background: "var(--brand-50)", borderRadius: "12px", borderLeft: "4px solid var(--brand-500)" }}>
              <p style={{ fontSize: "0.95rem", color: "var(--brand-700)", fontWeight: 700, margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Real-time Analysis. Reagent-Free. Precision You Can Trust.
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
            title="Engineered for Accurate Water Analysis"
            subtitle="Every detail built for precision, durability, and ease of operation."
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {[
              { icon: Activity, title: "Multi-Parameter Monitoring", desc: "Enables simultaneous measurement of up to seven user-selectable water quality parameters through a single integrated analyser." },
              { icon: Waves, title: "Advanced Optical Technology", desc: "Utilises advanced UV-Visible spectroscopy with a scanning wavelength range of 180–750 nm, delivering high-precision measurements and rapid, reagent-free analysis." },
              { icon: ShieldCheck, title: "Automatic Cleaning System", desc: "Features a built-in automatic cleaning system and long-lasting lamps, helping maintain measurement stability and reduce manual maintenance requirements." },
              { icon: FlaskConical, title: "Modular & Expandable Design", desc: "Supports external sensor integration for additional measurements such as pH, conductivity and dissolved oxygen, offering flexibility to meet different monitoring requirements." },
              { icon: Wifi, title: "Smart Monitoring & Connectivity", desc: "Equipped with a 7-inch intuitive touchscreen display and standard MODBUS RS485 communication, enabling easy operation and real-time data transmission." },
              { icon: Droplet, title: "Real-Time Data Access", desc: "Instant access to water quality data from anywhere, enabling proactive decision-making and faster response to anomalies." }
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
            title="Built for Every Water Monitoring Need"
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {[
              { icon: Factory, label: "Wastewater Treatment Plants" },
              { icon: Factory, label: "Industrial Facilities" },
              { icon: Factory, label: "River Monitoring Stations" },
              { icon: Factory, label: "Effluent Treatment Plants" },
              { icon: Factory, label: "Sewage Treatment Plants" },
              { icon: Factory, label: "Chemical Processing Plants" },
              { icon: Factory, label: "Food & Beverage Industry" },
              { icon: Factory, label: "Pharmaceutical Units" }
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

      {/* LIFESTYLE SECTION */}
      <section style={{ padding: "7rem 1.5rem", background: "#ffffff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <AnimatedHeading
            badge="Real-World Performance"
            title="Ensuring Cleaner Water Bodies"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="responsive-grid">
            <div style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 30px 60px rgba(11,18,32,0.1)", border: "1px solid var(--border-light)" }}>
              <Image src="/Water_Analyzer.jpeg" alt="Water Analyzer installed at a treatment plant" width={800} height={600} style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,18,32,0.4), transparent)" }} />
            </div>

            <div>
              <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                Whether you're monitoring a municipal wastewater plant, an industrial effluent discharge, or a river water quality station, the Saaphzone Water Analyser delivers the continuous, reliable data you need.
              </p>
              <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
                The reagent-free optical measurement technology eliminates chemical consumables and simplifies operations. All data is seamlessly transmitted via MODBUS RS485 to central monitoring systems, allowing operators to receive alerts, generate compliance reports, and act faster.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {[
                  "Reagent-free optical measurement",
                  "Automatic cleaning for low maintenance",
                  "Supports up to 7 parameters simultaneously",
                  "IP65 rated for outdoor installations"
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
            Need Reliable Water Quality Data?
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Get in touch with our monitoring experts to design a solution for your water quality needs.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "#ffffff", color: "var(--brand-600)", borderRadius: "100px", textDecoration: "none", fontWeight: 800, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              Talk to an Expert <ArrowRight size={18} />
            </Link>
            <a href="/Water_Analyzer_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "rgba(255,255,255,0.1)", color: "#ffffff", borderRadius: "100px", textDecoration: "none", fontWeight: 700, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", border: "1px solid rgba(255,255,255,0.2)" }}>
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