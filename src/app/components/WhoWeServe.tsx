import React from "react";
import { useScrollReveal } from "./useScrollReveal";

const segments = [
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
        <rect x="12" y="28" width="40" height="30" rx="2" stroke="#2D6A4F" strokeWidth="2" fill="#EBF5F0" />
        <path d="M8 32L32 12L56 32" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="24" y="42" width="16" height="16" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="16" y="36" width="8" height="8" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="40" y="36" width="8" height="8" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <line x1="32" y1="42" x2="32" y2="58" stroke="#2D6A4F" strokeWidth="1.5" />
      </svg>
    ),
    title: "კერძო სექტორი",
    desc: "ბინები, კერძო სახლები და ახალი შენობები — სრული ტექნიკური მომსახურება",
    features: ["ახალი შენობები", "კერძო სახლები", "საცხოვრებელი კომპლექსები"],
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
        <rect x="8" y="20" width="48" height="38" rx="2" stroke="#2D6A4F" strokeWidth="2" fill="#EBF5F0" />
        <path d="M8 28h48" stroke="#2D6A4F" strokeWidth="1.5" />
        <rect x="16" y="34" width="8" height="10" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="28" y="34" width="8" height="10" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="40" y="34" width="8" height="10" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="22" y="48" width="20" height="10" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="8" y="8" width="20" height="14" rx="2" stroke="#2D6A4F" strokeWidth="1.5" fill="#D8EDE5" />
        <line x1="13" y1="14" x2="23" y2="14" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="13" y1="18" x2="20" y2="18" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: "კომერციული ობიექტები",
    desc: "ოფისები, მაღაზიები, სავაჭრო ც��ნტრები, კინოთეატრები — ბიზნეს ინფრასტრუქტურა",
    features: ["ოფისური ცენტრები", "სავაჭრო კომპლექსები", "გასართობი ობიექტები"],
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16">
        <rect x="6" y="24" width="52" height="34" rx="2" stroke="#2D6A4F" strokeWidth="2" fill="#EBF5F0" />
        <path d="M6 32h52" stroke="#2D6A4F" strokeWidth="1.5" />
        <rect x="14" y="38" width="10" height="20" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="27" y="38" width="10" height="20" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="40" y="38" width="10" height="20" rx="1" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <rect x="14" y="6" width="36" height="20" rx="2" stroke="#2D6A4F" strokeWidth="1.5" fill="#D8EDE5" />
        <path d="M24 16h16M24 21h10" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="12" r="3" stroke="#2D6A4F" strokeWidth="1.5" fill="white" />
        <path d="M58 24V14" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" />
        <path d="M54 18l4-4 4 4" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "ინდუსტრიული ობიექტები",
    desc: "საწარმოები, საწყობები და სპეციალური ობიექტები — მძიმე ტექნიკური გადაწყვეტები",
    features: ["საწარმოო ფართები", "სასაწყობე კომპლექსები", "სპეციალური ობიექტები"],
  },
];

export function WhoWeServe() {
  const ref = useScrollReveal();

  return (
    <section
      style={{ background: "#EBF5F0", padding: "100px 0" }}
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="scroll-reveal inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: "rgba(45,106,79,0.1)", border: "1px solid rgba(45,106,79,0.25)" }}
          >
            <span className="geo-text text-[#2D6A4F]" style={{ fontSize: "13px", fontWeight: 600 }}>
              სამიზნე სეგმენტები
            </span>
          </div>
          <h2
            className="scroll-reveal geo-text text-[#1A1A1A] mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em" }}
          >
            ვის ვემსახურებით
          </h2>
          <p
            className="scroll-reveal geo-text text-[#555555]"
            style={{ fontSize: "17px", lineHeight: 1.7, maxWidth: "460px", margin: "0 auto" }}
          >
            კომპლექსური მომსახურება — ყველა ტიპის ობიექტისთვის
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {segments.map((segment, i) => (
            <div
              key={i}
              className="scroll-reveal group bg-white rounded-2xl p-10 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              style={{
                border: "1px solid rgba(45,106,79,0.15)",
                animationDelay: `${i * 120}ms`,
              }}
            >
              {/* Icon */}
              <div className="mb-7">{segment.icon}</div>

              {/* Title */}
              <h3
                className="geo-text text-[#1A1A1A] mb-3"
                style={{ fontSize: "22px", fontWeight: 700, lineHeight: 1.3 }}
              >
                {segment.title}
              </h3>

              {/* Description */}
              <p
                className="geo-text text-[#555555] mb-6"
                style={{ fontSize: "15px", lineHeight: 1.7 }}
              >
                {segment.desc}
              </p>

              {/* Feature list */}
              <ul className="flex flex-col gap-2">
                {segment.features.map((feature, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: "#EBF5F0" }}
                    >
                      <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3">
                        <path d="M2 6l3 3 5-5" stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="geo-text text-[#555555]" style={{ fontSize: "14px" }}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}