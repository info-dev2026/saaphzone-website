"use client";

import { motion } from "framer-motion";

interface Props {
  badge?: string;
  title: string;
  subtitle?: string;
}

export default function AnimatedHeading({ badge, title, subtitle }: Props) {
  return (
    <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            style={{
              display: "inline-block",
              background: "var(--brand-50)",
              color: "var(--brand-600)",
              fontSize: "0.75rem",
              fontWeight: 700,
              padding: "0.35rem 0.9rem",
              borderRadius: "100px",
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              marginBottom: "0.875rem",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              border: "1px solid var(--brand-100)",
            }}
          >
            {badge}
          </span>
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          fontSize: "clamp(1.75rem, 4vw, 2.75rem)",
          fontWeight: 900,
          color: "var(--ink-900)",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          letterSpacing: "-0.025em",
          marginBottom: "0.875rem",
        }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: "1.0625rem",
            color: "var(--ink-500)",
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.7,
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}