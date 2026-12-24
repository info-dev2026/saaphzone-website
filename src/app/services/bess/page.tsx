"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Battery,
  Zap,
  Sun,
  ShieldCheck,
  Cpu,
  Activity,
  Leaf,
  Download,
  Home,
  Building2,
  Volume2,
  VolumeX,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────────
   Header video:
   - Full-bleed edge-to-edge (width: 100vw).
   - Inline at top, natural aspect ratio (no crop).
   - When scrolled past, pins to the top at the SAME size
     (full width, natural aspect ratio) and stays there.
   - Reports its height so the page reserves exact space and the
     heading below is never overlapped.
   ──────────────────────────────────────────────────────────────── */
function HeaderVideo({
  src,
  triggerRef,
  onPinnedChange,
  onPinnedHeightChange,
}: {
  src: string;
  triggerRef: React.RefObject<HTMLDivElement | null>;
  onPinnedChange?: (pinned: boolean) => void;
  onPinnedHeightChange?: (height: number) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [ratio, setRatio] = useState<string>("16 / 9");
  const [isPinned, setIsPinned] = useState(false);

  useEffect(() => {
    if (!triggerRef.current) return;
    const handleScroll = () => {
      const rect = triggerRef.current!.getBoundingClientRect();
      const nowPinned = rect.top <= 80;
      setIsPinned(nowPinned);
      onPinnedChange?.(nowPinned);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [triggerRef, onPinnedChange]);

  // Report the pinned height so the parent can reserve space
  useEffect(() => {
    if (!videoBoxRef.current) return;
    const report = () => {
      if (videoBoxRef.current) {
        onPinnedHeightChange?.(videoBoxRef.current.getBoundingClientRect().height);
      }
    };
    report();
    const ro = new ResizeObserver(report);
    ro.observe(videoBoxRef.current);
    window.addEventListener("resize", report);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", report);
    };
  }, [onPinnedHeightChange, ratio]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div
      ref={videoBoxRef}
      style={{
        position: isPinned ? "fixed" : "relative",
        top: isPinned ? "80px" : "auto",
        left: 0,
        width: "100vw",
        maxWidth: "100vw",
        zIndex: isPinned ? 900 : 1,
        background: "#000",
        overflow: "hidden",
        boxShadow: isPinned ? "0 10px 30px rgba(0,0,0,0.35)" : "none",
        transition: "box-shadow 0.25s ease",
      }}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (v.videoWidth && v.videoHeight) {
            setRatio(`${v.videoWidth} / ${v.videoHeight}`);
          }
        }}
        style={{
          width: "100vw",
          maxWidth: "100vw",
          height: "auto",
          aspectRatio: ratio,
          objectFit: "contain",
          display: "block",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "1rem",
          right: "1rem",
          display: "flex",
          gap: "0.5rem",
        }}
      >
        <button
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "rgba(0,0,0,0.6)",
            color: "white",
            border: "1px solid rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </div>
  );
}

/* Inline video for Portable section (no pinning) */
function InlineAspectVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [ratio, setRatio] = useState<string>("16 / 9");

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div style={{ position: "relative", width: "100%", background: "#000" }}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        onLoadedMetadata={(e) => {
          const v = e.currentTarget;
          if (v.videoWidth && v.videoHeight) {
            setRatio(`${v.videoWidth} / ${v.videoHeight}`);
          }
        }}
        style={{
          width: "100%",
          height: "auto",
          aspectRatio: ratio,
          objectFit: "contain",
          display: "block",
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: "1rem",
          right: "1rem",
          display: "flex",
          gap: "0.5rem",
        }}
      >
        <button
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "rgba(0,0,0,0.6)",
            color: "white",
            border: "1px solid rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
          }}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function BESSPage() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [headerPinned, setHeaderPinned] = useState(false);
  const [pinnedHeight, setPinnedHeight] = useState(0);

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh" }}>
      {/* SPACER FOR FIXED NAVBAR */}
      <div style={{ height: "80px" }} />

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* HEADER VIDEO — full-bleed, pins to top, reserves space */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <div
        ref={triggerRef}
        style={{
          width: "100vw",
          position: "relative",
          background: "#000",
          height: headerPinned ? `${pinnedHeight}px` : "auto",
          transition: "height 0.2s ease",
        }}
      >
        <HeaderVideo
          src="/BESS_Hero_Video.mp4"
          triggerRef={triggerRef}
          onPinnedChange={setHeaderPinned}
          onPinnedHeightChange={setPinnedHeight}
        />

        {/* Back to Services button — only while NOT pinned */}
        {!headerPinned && (
          <div
            style={{
              position: "absolute",
              top: "2rem",
              left: "2rem",
              zIndex: 10,
              pointerEvents: "auto",
            }}
          >
            <Link
              href="/services"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "#ffffff",
                background: "rgba(0,0,0,0.5)",
                backdropFilter: "blur(8px)",
                padding: "0.75rem 1.25rem",
                borderRadius: "100px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
                border: "1px solid rgba(255,255,255,0.2)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              <ArrowLeft size={16} /> Back to Services
            </Link>
          </div>
        )}
      </div>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* CENTERED HEADING */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section
        style={{
          background: "linear-gradient(135deg, #e0e7ff 0%, #eef2ff 60%, #f8faff 100%)",
          padding: "5rem 1.5rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-30%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "400px",
            background:
              "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
            filter: "blur(60px)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "900px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.25)",
              padding: "0.5rem 1.25rem",
              borderRadius: "100px",
              marginBottom: "1.5rem",
            }}
          >
            <Battery size={16} color="var(--brand-600)" />
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 700,
                color: "var(--brand-600)",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Energy Storage
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "var(--ink-900)",
              marginBottom: "1.5rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Battery Energy Storage <br />
            <span
              style={{
                background: "linear-gradient(90deg, var(--brand-400), var(--brand-600))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              System (BESS)
            </span>
          </h1>

          <p
            style={{
              fontSize: "1.15rem",
              color: "var(--ink-500)",
              maxWidth: "700px",
              margin: "0 auto 2.5rem",
              lineHeight: 1.75,
              fontStyle: "italic",
              fontWeight: 500,
            }}
          >
            Intelligent Energy Storage. Reliable Power. Smarter Tomorrow.
          </p>

          {/* ── SMALLER CTA BUTTONS ── */}
          <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/contact"
              style={{
                padding: "0.7rem 1.5rem",
                background: "linear-gradient(135deg, var(--brand-500), var(--brand-600))",
                color: "white",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.9rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                boxShadow: "0 6px 18px rgba(99,102,241,0.3)",
                transition: "all 0.2s",
              }}
            >
              Request a Quote <ArrowRight size={15} />
            </Link>
            <a
              href="/BESS_Catalog.pdf"
              download
              style={{
                padding: "0.7rem 1.5rem",
                background: "#ffffff",
                color: "var(--brand-600)",
                border: "1.5px solid var(--brand-500)",
                borderRadius: "10px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "0.9rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              Download Catalog <Download size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* OVERVIEW + PRODUCT IMAGE */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section style={{ padding: "7rem 1.5rem", background: "var(--surface-canvas)", position: "relative", zIndex: 0 }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div
              style={{
                display: "inline-block",
                background: "var(--brand-50)",
                color: "var(--brand-600)",
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "0.35rem 1rem",
                borderRadius: "100px",
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                border: "1px solid var(--brand-100)",
              }}
            >
              Overview
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 3vw, 2.75rem)",
                fontWeight: 900,
                color: "var(--ink-900)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Intelligent. Efficient. Reliable.
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "5rem",
              alignItems: "center",
            }}
            className="responsive-grid"
          >
            <div
              style={{
                position: "relative",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow: "0 30px 60px rgba(11,18,32,0.1)",
                border: "1px solid var(--border-light)",
              }}
            >
              <Image
                src="/BESS_1.jpeg"
                alt="Saaphzone Portable BESS"
                width={800}
                height={600}
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
                priority
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(11,18,32,0.3), transparent)",
                }}
              />
            </div>

            <div>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--ink-500)",
                  lineHeight: 1.85,
                  marginBottom: "1.5rem",
                }}
              >
                Saaphzone Technologies presents its advanced{" "}
                <strong style={{ color: "var(--ink-900)" }}>
                  Battery Energy Storage System (BESS)
                </strong>
                , designed to deliver intelligent energy storage, efficient power management and
                reliable energy availability. Our BESS solutions store electrical energy and make
                it available whenever it is needed.
              </p>
              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--ink-500)",
                  lineHeight: 1.85,
                  marginBottom: "2rem",
                }}
              >
                With intelligent monitoring, efficient battery management and smart energy control,
                Saaphzone BESS enables seamless integration with renewable energy sources, supports
                backup power requirements and helps manage peak energy demand.
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "1rem",
                  marginBottom: "2rem",
                }}
              >
                {[
                  { label: "Capacity", value: "100Ah" },
                  { label: "Load Power", value: "2.4–4.2 kW" },
                  { label: "Solar Ready", value: "Compatible" },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      background: "#ffffff",
                      padding: "1.25rem",
                      borderRadius: "14px",
                      border: "1px solid var(--border-light)",
                      boxShadow: "0 4px 16px rgba(11,18,32,0.03)",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.65rem",
                        color: "var(--brand-500)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "0.35rem",
                        fontWeight: 700,
                      }}
                    >
                      {spec.label}
                    </div>
                    <div
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: 800,
                        color: "var(--ink-900)",
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                      }}
                    >
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  padding: "1rem 1.5rem",
                  background: "var(--brand-50)",
                  borderRadius: "12px",
                  borderLeft: "4px solid var(--brand-500)",
                }}
              >
                <p
                  style={{
                    fontSize: "0.95rem",
                    color: "var(--brand-700)",
                    fontWeight: 700,
                    margin: 0,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  Powering a Smarter, More Sustainable Energy Future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* KEY FEATURES (6 items) */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section style={{ padding: "7rem 1.5rem", background: "#ffffff", position: "relative", zIndex: 0 }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div
              style={{
                display: "inline-block",
                background: "var(--brand-50)",
                color: "var(--brand-600)",
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "0.35rem 1rem",
                borderRadius: "100px",
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                border: "1px solid var(--brand-100)",
              }}
            >
              Key Features
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 3vw, 2.75rem)",
                fontWeight: 900,
                color: "var(--ink-900)",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                letterSpacing: "-0.02em",
              }}
            >
              Engineered for Intelligent Energy Management
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {[
              {
                icon: Battery,
                title: "Intelligent Energy Storage",
                desc: "Designed to store electrical energy efficiently and make it available whenever required. Supports intelligent energy utilisation during charging and discharge periods.",
              },
              {
                icon: Cpu,
                title: "Advanced Battery Management System (BMS)",
                desc: "Continuously monitors voltage, current, temperature and state of charge to support battery protection, reliability and performance.",
              },
              {
                icon: Activity,
                title: "Real-Time System Monitoring",
                desc: "Track battery status, charging and discharging activity, voltage, current, power and other system data for better operational understanding and control.",
              },
              {
                icon: ShieldCheck,
                title: "Reliable Backup Power Support",
                desc: "Maintain power availability during grid interruptions and unexpected power outages when integrated with a suitable backup power configuration.",
              },
              {
                icon: Sun,
                title: "Renewable Energy Integration",
                desc: "Designed to support integration with renewable energy sources, particularly solar power systems. Excess energy can be stored and utilised later.",
              },
              {
                icon: Leaf,
                title: "Sustainable & Scalable",
                desc: "Built with sustainability in mind, delivering flexibility and scalability to match your evolving energy needs.",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="feature-card"
                style={{
                  background: "var(--surface-canvas)",
                  padding: "2.5rem 2rem",
                  borderRadius: "20px",
                  border: "1px solid var(--border-light)",
                  boxShadow: "0 4px 20px rgba(11,18,32,0.02)",
                  transition: "all 0.3s ease",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: "16px",
                    background: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "1.5rem",
                    color: "var(--brand-500)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                >
                  <f.icon size={28} />
                </div>
                <h3
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 800,
                    color: "var(--ink-900)",
                    marginBottom: "0.75rem",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ color: "var(--ink-500)", fontSize: "0.95rem", lineHeight: 1.7 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* PORTABLE PILLARS */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section
        style={{
          padding: "7rem 1.5rem",
          background:
            "linear-gradient(145deg, #020817 0%, #0c1a3a 45%, #0a2640 75%, #071428 100%)",
          position: "relative",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "900px",
            height: "500px",
            background: "radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 60%)",
            filter: "blur(70px)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <div
              style={{
                display: "inline-block",
                background: "rgba(99,102,241,0.1)",
                color: "#a5b4fc",
                fontSize: "0.75rem",
                fontWeight: 700,
                padding: "0.5rem 1.25rem",
                borderRadius: "100px",
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                marginBottom: "1rem",
                border: "1px solid rgba(99,102,241,0.3)",
              }}
            >
              Portable Series
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 3.5vw, 3rem)",
                fontWeight: 900,
                color: "#ffffff",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                marginBottom: "1rem",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
              }}
            >
              Power Wherever <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #818cf8, #6366f1, #a5b4fc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                You Need It
              </span>
            </h2>
            <p
              style={{
                fontSize: "1.05rem",
                color: "rgba(255,255,255,0.65)",
                maxWidth: "600px",
                margin: "0 auto",
                lineHeight: 1.7,
              }}
            >
              Clean, silent, grab-and-go power with trolley wheels, telescopic handle, and
              multi-port outputs.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
              alignItems: "center",
            }}
            className="responsive-grid"
          >
            <div
              style={{
                position: "relative",
                borderRadius: "32px",
                overflow: "hidden",
                boxShadow:
                  "0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,102,241,0.2)",
                border: "1px solid rgba(255,255,255,0.1)",
                background: "#000",
              }}
            >
              <InlineAspectVideo src="/BESS_Portable_Video.mp4" />

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(2,8,23,0.4), transparent 55%)",
                  pointerEvents: "none",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  bottom: "1rem",
                  left: "1rem",
                  background: "rgba(2,8,23,0.7)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  border: "1px solid rgba(99,102,241,0.35)",
                  padding: "0.5rem 0.875rem",
                  borderRadius: "10px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "#ffffff",
                  letterSpacing: "0.05em",
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  zIndex: 2,
                }}
              >
                PORTABLE POWER HUB
              </div>
            </div>

            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {[
                  {
                    icon: Battery,
                    title: "100Ah Capacity",
                    desc: "High-capacity lithium storage for extended backup and reliable power output.",
                  },
                  {
                    icon: Zap,
                    title: "2.4–4.2 kW Load Power",
                    desc: "Dynamic load capability to run critical appliances, tools, and equipment.",
                  },
                  {
                    icon: Home,
                    title: "Home & Commercial Backup",
                    desc: "Instant, noiseless power backup for workstations, office electronics, and essential household devices.",
                  },
                  {
                    icon: Sun,
                    title: "Solar Energy Storage",
                    desc: "Compatible with solar PV charging inputs for off-grid, clean, and sustainable energy capture.",
                  },
                  {
                    icon: Building2,
                    title: "Outdoor & Emergency Power",
                    desc: "Multi-port panel (AC Outlets, USB-A, USB-C, DC 12V, RJ45) with trolley wheels and telescopic handle.",
                  },
                ].map((item, i) => (
                  <div key={i} className="perf-checklist-item">
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        background: "linear-gradient(135deg, #6366f1, #4f46e5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        boxShadow: "0 4px 12px rgba(99,102,241,0.4)",
                        color: "#ffffff",
                      }}
                    >
                      <item.icon size={22} />
                    </div>
                    <div>
                      <h4
                        style={{
                          fontSize: "1rem",
                          fontWeight: 800,
                          color: "#ffffff",
                          marginBottom: "0.2rem",
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                      >
                        {item.title}
                      </h4>
                      <p
                        style={{
                          fontSize: "0.875rem",
                          color: "rgba(255,255,255,0.65)",
                          lineHeight: 1.5,
                          margin: 0,
                        }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <style
          dangerouslySetInnerHTML={{
            __html: `
          .perf-checklist-item { display: flex; align-items: center; gap: 1rem; background: rgba(255,255,255,0.04); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); padding: 1.1rem 1.25rem; border-radius: 14px; border: 1px solid rgba(99,102,241,0.2); transition: all 0.3s ease; }
          .perf-checklist-item:hover { border-color: rgba(99,102,241,0.5); background: rgba(99,102,241,0.08); transform: translateX(6px); }
        `,
          }}
        />
      </section>

      {/* ═══════════════════════════════════════════════════════════ */}
      {/* CTA BANNER */}
      {/* ═══════════════════════════════════════════════════════════ */}
      <section
        style={{
          padding: "6rem 1.5rem",
          background: "linear-gradient(135deg, #0b1220, #1e1b4b)",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "100%",
            height: "100%",
            backgroundImage:
              "radial-gradient(circle at center, rgba(99,102,241,0.2) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative", zIndex: 1 }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 900,
              color: "#ffffff",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              marginBottom: "1rem",
              letterSpacing: "-0.02em",
            }}
          >
            Power Your Future with Saaphzone BESS
          </h2>
          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(255,255,255,0.7)",
              marginBottom: "2.5rem",
              lineHeight: 1.6,
            }}
          >
            Get in touch with our energy experts to design a BESS solution for your home, business,
            or industrial needs.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "1rem 2.5rem",
                background: "#ffffff",
                color: "var(--brand-600)",
                borderRadius: "100px",
                textDecoration: "none",
                fontWeight: 800,
                fontSize: "1rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              Talk to an Expert <ArrowRight size={18} />
            </Link>
            <a
              href="/BESS_Catalog.pdf"
              download
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "1rem 2.5rem",
                background: "rgba(255,255,255,0.1)",
                color: "#ffffff",
                borderRadius: "100px",
                textDecoration: "none",
                fontWeight: 700,
                fontSize: "1rem",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              Download Catalog <Download size={18} />
            </a>
          </div>
        </div>
      </section>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media (max-width: 768px) { 
          .responsive-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } 
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(99,102,241,0.08) !important;
          border-color: var(--brand-300) !important;
        }
      `,
        }}
      />
    </div>
  );
}