"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export default function AdVideoBlock() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPlaying(true);
    } else {
      videoRef.current.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setMuted(videoRef.current.muted);
  };

  return (
    <section
      aria-label="Saaphzone introduction video"
      style={{
        background: "linear-gradient(180deg, #020817 0%, #0b1220 100%)",
        padding: "clamp(4rem, 8vw, 6rem) 1.25rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient indigo glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "80%",
          maxWidth: "900px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "2.5rem" }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.28)",
              padding: "0.5rem 1.25rem",
              borderRadius: "100px",
              fontSize: "0.95rem",
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: "var(--brand-400)",
              textTransform: "uppercase",
              marginBottom: "1.25rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--brand-400)",
                display: "inline-block",
                boxShadow: "0 0 10px rgba(99,102,241,0.6)",
              }}
            />
            Powering the EV Revolution
          </span>
          <h2
            style={{
              fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: "#fff",
              lineHeight: 1.15,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            Next-Gen Energy Storage &{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, var(--brand-400), var(--brand-500))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              EV Charging Solutions
            </span>
          </h2>
        </motion.div>

        {/* Video container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            position: "relative",
            borderRadius: "20px",
            overflow: "hidden",
            border: "1px solid rgba(99,102,241,0.25)",
            boxShadow:
              "0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(99,102,241,0.2)",
            background: "#000",
          }}
        >
          <video
            ref={videoRef}
            src="/saaphzone_ad.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              aspectRatio: "16 / 9",
              objectFit: "cover",
            }}
          />

          {/* Controls overlay */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "1rem 1.25rem",
              background:
                "linear-gradient(to top, rgba(2,8,23,0.85) 0%, rgba(2,8,23,0) 100%)",
              display: "flex",
              justifyContent: "flex-end",
              gap: "0.5rem",
            }}
          >
            <button
              onClick={toggleMute}
              aria-label={muted ? "Unmute video" : "Mute video"}
              style={buttonStyle}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.1)";
              }}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button
              onClick={togglePlay}
              aria-label={playing ? "Pause video" : "Play video"}
              style={buttonStyle}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.1)";
              }}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const buttonStyle: React.CSSProperties = {
  width: "40px",
  height: "40px",
  borderRadius: "10px",
  background: "rgba(255,255,255,0.1)",
  border: "1px solid rgba(255,255,255,0.2)",
  color: "#fff",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  transition: "background 0.2s ease",
};