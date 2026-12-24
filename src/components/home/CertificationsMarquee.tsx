"use client";

import Image from "next/image";

// ─── Certification data ───────────────────────────────────────────────────────
const certifications = [
  {
    id: 1,
    name: "ARAI Certified",
    label: "Automotive Research Assoc. of India",
    src: "/certifications/1.jpeg",
    bg: "from-slate-100 to-blue-50",
  },
  {
    id: 2,
    name: "ISO 9001:2015",
    label: "Quality Management System",
    src: "/certifications/2.jpeg",
    bg: "from-blue-50 to-sky-50",
  },
  {
    id: 3,
    name: "CE Marking",
    label: "European Conformity",
    src: "/certifications/3.jpeg",
    bg: "from-gray-50 to-slate-100",
  },
  {
    id: 4,
    name: "RoHS Compliant",
    label: "Restriction of Hazardous Substances",
    src: "/certifications/4.jpeg",
    bg: "from-green-50 to-emerald-50",
  },
  {
    id: 5,
    name: "NABL Accredited",
    label: "National Accreditation Board",
    src: "/certifications/5.jpeg",
    bg: "from-indigo-50 to-blue-50",
  },
  {
    id: 6,
    name: "Make in India",
    label: "Govt. of India Initiative",
    src: "/certifications/6.jpeg",
    bg: "from-gray-900 to-gray-800",
    dark: true,
  },
  {
    id: 7,
    name: "TÜV Rheinland",
    label: "International Safety Certified",
    src: "/certifications/7.jpeg",
    bg: "from-sky-50 to-blue-50",
  },
  {
    id: 8,
    name: "GeM Registered",
    label: "Government e-Marketplace",
    src: "/certifications/8.jpeg",
    bg: "from-white to-blue-50",
  },
  {
    id: 9,
    name: "Startup India",
    label: "DPIIT Recognised Startup",
    src: "/certifications/9.jpeg",
    bg: "from-orange-50 to-green-50",
  },
  {
    id: 10,
    name: "Patented Technology",
    label: "Proprietary IP Protected",
    src: "/certifications/10.jpeg",
    bg: "from-blue-900 to-blue-800",
    dark: true,
  },
];

// Duplicate for seamless infinite loop
const doubled = [...certifications, ...certifications];

export default function CertificationsMarquee() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* ── Background ─────────────────────────────────────────────────── */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(150deg, #dbeafe 0%, #eff6ff 35%, #dcfce7 70%, #e0f2fe 100%)",
        }}
      />
      {/* Decorative blur blobs */}
      <div
        aria-hidden
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #93c5fd, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #6ee7b7, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #818cf8, transparent 70%)" }}
      />

      {/* ── Heading ───────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 mb-14 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm border border-blue-200/60 text-[#1D5D9B] font-semibold text-sm mb-5 shadow-sm">
          Recognised &amp; Accredited
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Our Certifications
        </h2>
        <p className="text-gray-500 text-base max-w-lg mx-auto leading-relaxed">
          Independently verified standards that back every product and service we deliver.
        </p>
      </div>

      {/* ── Edge fade masks ───────────────────────────────────────────── */}
      <div
        aria-hidden
        className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #e8f4fd 0%, transparent 100%)" }}
      />
      <div
        aria-hidden
        className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #e8f4fd 0%, transparent 100%)" }}
      />

      {/* ── Marquee strip ─────────────────────────────────────────────── */}
      <div className="overflow-hidden w-full">
        <div className="marquee-track gap-6 px-3">
          {doubled.map((cert, idx) => (
            <CertCard key={`${cert.id}-${idx}`} cert={cert} />
          ))}
        </div>
      </div>

      {/* ── Hover hint ────────────────────────────────────────────────── */}
      <p className="text-center text-xs text-gray-400 mt-10 tracking-widest uppercase">
        Hover to pause
      </p>
    </section>
  );
}

// ─── Individual card ──────────────────────────────────────────────────────────
function CertCard({ cert }: { cert: (typeof certifications)[number] }) {
  return (
    <div className="cert-card flex-shrink-0 w-56 h-68 flex flex-col items-center justify-between p-5 cursor-default select-none"
      style={{ height: "17rem" }}
    >
      {/* Image area */}
      <div
        className={`relative w-full flex-1 rounded-2xl overflow-hidden flex items-center justify-center bg-gradient-to-br ${cert.bg} mb-4`}
      >
        <Image
          src={cert.src}
          alt={cert.name}
          fill
          className="object-contain p-4"
          sizes="224px"
        />
      </div>

      {/* Text below */}
      <div className="text-center space-y-0.5 w-full">
        <p className="text-sm font-bold text-gray-800 leading-tight truncate">
          {cert.name}
        </p>
        <p className="text-[11px] text-gray-500 leading-snug line-clamp-2">
          {cert.label}
        </p>
      </div>
    </div>
  );
}
