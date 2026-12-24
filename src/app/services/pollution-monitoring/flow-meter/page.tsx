import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Activity, ShieldCheck, Globe, CheckCircle2, Download, ArrowRight, Wifi, Gauge, Droplet, Factory, Waves } from "lucide-react";
import AnimatedHeading from "@/components/home/AnimatedHeading";

export const metadata: Metadata = {
  title: "Electromagnetic Flow Meter | Saaphzone Technologies",
  description: "Advanced flow measurement solution for accurate and reliable measurement of liquid flow rates in industrial applications.",
};

export default function FlowMeterPage() {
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
                Electromagnetic <br />
                <span style={{ backgroundImage: "linear-gradient(90deg, var(--brand-400), var(--brand-600))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  Flow Meter
                </span>
              </h1>
              <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "500px" }}>
                Accurate and reliable measurement of liquid flow rates in industrial applications. Based on electromagnetic induction, it measures conductive liquids without any moving parts or obstruction in the flow path.
              </p>

              {/* Applications Box */}
              <div style={{ background: "#ffffff", border: "1px solid var(--border-light)", padding: "1.25rem 1.5rem", borderRadius: "12px", display: "inline-block", marginBottom: "2.5rem", boxShadow: "0 4px 12px rgba(11,18,32,0.03)" }}>
                <span style={{ fontWeight: 700, color: "var(--brand-600)", display: "block", marginBottom: "0.35rem", fontSize: "0.85rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Ideal For:
                </span>
                <span style={{ color: "var(--ink-700)", fontWeight: 700, fontSize: "1.05rem" }}>
                  Water Supply · Wastewater · Chemical · Industrial
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
                <Link href="/contact" style={{ padding: "1rem 2.25rem", background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))", color: "white", borderRadius: "12px", textDecoration: "none", fontWeight: 700, fontFamily: "'Plus Jakarta Sans', sans-serif", display: "inline-flex", alignItems: "center", gap: "0.5rem", boxShadow: "0 8px 24px rgba(99,102,241,0.35)", transition: "all 0.2s" }}>
                  Request a Quote <ArrowRight size={18} />
                </Link>
                <a href="/Flow_Meter_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontSize: "0.95rem", fontWeight: 600, color: "var(--brand-600)", textDecoration: "none" }}>
                  <span>To know more, <span style={{ textDecoration: "underline" }}>download catalogue</span></span><Download size={18} />
                </a>
              </div>
            </div>

            <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", width: "100%", maxWidth: "440px", borderRadius: "24px", background: "#000", padding: "0", border: "4px solid #ffffff", boxShadow: "0 30px 60px rgba(11,18,32,0.15)", overflow: "hidden" }}>
                <video src="/Flow_Meter_Intro.mp4" autoPlay muted loop playsInline style={{ width: "100%", height: "auto", display: "block", aspectRatio: "9/16", objectFit: "cover" }} />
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
            title="Precision Flow Measurement"
            subtitle="Based on electromagnetic induction, delivering accurate liquid flow data without moving parts."
          />
          <div style={{ background: "#ffffff", padding: "3rem", borderRadius: "20px", border: "1px solid var(--border-light)", boxShadow: "0 10px 30px rgba(11,18,32,0.03)" }}>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              The <strong>Electromagnetic Flow Meter</strong> by Saaphzone Technologies is an advanced flow measurement solution designed to provide accurate and reliable measurement of liquid flow rates in industrial applications.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "1.5rem" }}>
              Based on the principle of <strong>electromagnetic induction</strong>, it measures the flow of conductive liquids without any moving parts or obstruction in the flow path. Its high measurement accuracy, minimal pressure loss, and low maintenance requirements make it an ideal choice for applications involving water supply, wastewater treatment, chemical processing, and industrial fluid management.
            </p>
            <p style={{ fontSize: "1.1rem", color: "var(--ink-500)", lineHeight: 1.85, marginBottom: "2rem" }}>
              Designed for dependable performance, it ensures efficient flow monitoring and better process control.
            </p>
            <div style={{ padding: "1rem 1.5rem", background: "var(--brand-50)", borderRadius: "12px", borderLeft: "4px solid var(--brand-500)" }}>
              <p style={{ fontSize: "0.95rem", color: "var(--brand-700)", fontWeight: 700, margin: 0, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Accurate. Reliable. Maintenance-Free.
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
            title="Engineered for Industrial Flow Measurement"
            subtitle="Every detail built for precision, durability, and low maintenance."
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
            {[
              { icon: Activity, title: "High Measurement Accuracy", desc: "Provides precise and reliable measurement of liquid flow rates, ensuring consistent monitoring and improved process control across industrial applications." },
              { icon: ShieldCheck, title: "No Moving Parts", desc: "Features an obstruction-free measuring tube with no moving mechanical components, reducing wear and tear while ensuring long-term operational reliability." },
              { icon: Waves, title: "Low Pressure Loss", desc: "Designed with a full-bore construction that allows smooth liquid flow with minimal pressure drop, supporting efficient fluid transportation." },
              { icon: CheckCircle2, title: "Low Maintenance Operation", desc: "With no moving parts exposed to the flowing liquid, the meter requires minimal maintenance and offers dependable performance over extended periods." },
              { icon: Globe, title: "Wide Range of Applications", desc: "Suitable for measuring conductive liquids in water treatment, wastewater management, chemical processing, and various industrial fluid-handling applications." },
              { icon: Gauge, title: "Real-Time Flow Data", desc: "Instant access to flow data from anywhere, enabling proactive decision-making and faster response to process changes." }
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
            title="Built for Every Fluid-Handling Process"
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
            {[
              { icon: Factory, label: "Water Treatment Plants" },
              { icon: Factory, label: "Wastewater Management" },
              { icon: Factory, label: "Chemical Processing" },
              { icon: Factory, label: "Food & Beverage" },
              { icon: Factory, label: "Pharmaceutical Units" },
              { icon: Factory, label: "Industrial Fluid Management" },
              { icon: Factory, label: "Power Plants" },
              { icon: Factory, label: "Municipal Water Supply" }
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
            title="Reliable Flow Data, Every Time"
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }} className="responsive-grid">
            <div style={{ position: "relative", borderRadius: "32px", overflow: "hidden", boxShadow: "0 30px 60px rgba(11,18,32,0.1)", border: "1px solid var(--border-light)" }}>
              <Image src="/Flow_Meter.jpeg" alt="Flow Meter installed on a pipeline" width={800} height={600} style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,18,32,0.4), transparent)" }} />
            </div>

            <div>
              <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                Whether you're measuring flow in a municipal water network, a chemical process line, or an industrial effluent discharge, the Saaphzone Electromagnetic Flow Meter delivers the data you need for efficient process control.
              </p>
              <p style={{ fontSize: "1.05rem", color: "var(--ink-500)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
                Its full-bore design with no moving parts means low pressure loss and minimal wear — making it ideal for continuous duty in demanding environments. The meter easily integrates with existing SCADA and PLC systems via standard outputs.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {[
                  "Suitable for conductive liquids",
                  "Full-bore construction with no obstruction",
                  "Minimal maintenance with no moving parts",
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
            Need Reliable Flow Measurement?
          </h2>
          <p style={{ fontSize: "1.1rem", color: "rgba(255,255,255,0.7)", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Get in touch with our experts to select the right flow meter for your process.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "#ffffff", color: "var(--brand-600)", borderRadius: "100px", textDecoration: "none", fontWeight: 800, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}>
              Talk to an Expert <ArrowRight size={18} />
            </Link>
            <a href="/Flow_Meter_Catalogue.pdf" download style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2.5rem", background: "rgba(255,255,255,0.1)", color: "#ffffff", borderRadius: "100px", textDecoration: "none", fontWeight: 700, fontSize: "1rem", fontFamily: "'Plus Jakarta Sans', sans-serif", border: "1px solid rgba(255,255,255,0.2)" }}>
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