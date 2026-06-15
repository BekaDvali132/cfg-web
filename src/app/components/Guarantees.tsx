import React from "react";
import { useScrollReveal } from "./useScrollReveal";

const metrics = [
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <circle cx="16" cy="16" r="13" />
        <polyline points="16 8 16 16 21 19" />
      </svg>
    ),
    value: "10:00–18:00",
    label: "სტანდარტული სამუშაო საათები",
    desc: "ყოველდღე, სამუშაო დღეებში",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M16 2L4 8v8c0 7.18 5.18 13.9 12 16 6.82-2.1 12-8.82 12-16V8L16 2z" />
        <path d="M12 16l3 3 6-6" />
      </svg>
    ),
    value: "24/7",
    label: "გადაუდებელი შემთხვევები",
    desc: "ნებისმიერ დროს, ნებისმიერ დღეს",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    value: "1 დღე",
    label: "დაზიანების აღმოფხვრის ვადა",
    desc: "სწრაფი და ეფექტური გადაწყვეტა",
  },
  {
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8">
        <rect x="6" y="4" width="20" height="24" rx="3" />
        <line x1="12" y1="26" x2="12.01" y2="26" strokeWidth="3" />
        <line x1="20" y1="26" x2="20.01" y2="26" strokeWidth="3" />
        <path d="M12 8h8M12 13h8M12 18h5" />
      </svg>
    ),
    value: "24/7",
    label: "ლიფტის ავარიული მომსახურება",
    desc: "მუდმივი ხელმისაწვდომობა",
  },
];

export function Guarantees() {
  const ref = useScrollReveal();

  return (
    <section
      id="guarantees"
      style={{ background: "#1A2E25", padding: "100px 0" }}
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="scroll-reveal inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
            }}
          >
            <div className="w-2 h-2 rounded-full bg-[#4CAF82] animate-pulse" />
            <span className="geo-text text-[#A8D5BC]" style={{ fontSize: "13px", fontWeight: 600 }}>
              SLA გარანტიები
            </span>
          </div>
          <h2
            className="scroll-reveal geo-text text-white mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em" }}
          >
            ჩვენი გარანტიები
          </h2>
          <p
            className="scroll-reveal geo-text"
            style={{ fontSize: "17px", lineHeight: 1.7, color: "rgba(255,255,255,0.6)", maxWidth: "480px", margin: "0 auto" }}
          >
            დროული რეაგირება — ჩვენი პროფესიული პასუხისმგებლობის საფუძველი
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className="scroll-reveal group rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                animationDelay: `${i * 100}ms`,
              }}
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-[#4CAF82] group-hover:bg-[#2D6A4F] transition-colors duration-300"
                style={{ background: "rgba(77,175,130,0.12)" }}
              >
                {metric.icon}
              </div>

              {/* Value */}
              <div
                className="text-white mb-1"
                style={{ fontSize: "32px", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}
              >
                {metric.value}
              </div>

              {/* Label */}
              <div
                className="geo-text text-white mb-2"
                style={{ fontSize: "14px", fontWeight: 600, lineHeight: 1.4, opacity: 0.9 }}
              >
                {metric.label}
              </div>

              {/* Desc */}
              <div
                className="geo-text"
                style={{ fontSize: "13px", lineHeight: 1.5, color: "rgba(255,255,255,0.5)" }}
              >
                {metric.desc}
              </div>

              {/* Bottom accent line */}
              <div
                className="mt-6 h-0.5 rounded-full group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "#2D6A4F", opacity: 0.3, width: "40%" }}
              />
            </div>
          ))}
        </div>

        {/* Statement */}
        <div
          className="scroll-reveal text-center py-12 px-6 rounded-2xl"
          style={{ background: "rgba(45,106,79,0.15)", border: "1px solid rgba(45,106,79,0.25)" }}
        >
          <p
            className="geo-text text-white mb-8"
            style={{
              fontSize: "clamp(18px, 2.5vw, 24px)",
              fontWeight: 600,
              lineHeight: 1.6,
              maxWidth: "720px",
              margin: "0 auto 32px",
              opacity: 0.95,
            }}
          >
            "ჩვენთვის დროული რეაგირება პროფესიული პასუხისმგებლობის საკითხია."
          </p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-8 py-4 text-white rounded-xl hover:bg-white hover:text-[#1A2E25] transition-all duration-200 geo-text"
            style={{
              fontSize: "16px",
              fontWeight: 600,
              border: "2px solid rgba(255,255,255,0.7)",
            }}
          >
            SLA-ს გაფორმება
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M2 8h12M8 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}