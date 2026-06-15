import React from "react";
import { useScrollReveal } from "./useScrollReveal";

function MapPlaceholder() {
  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden"
      style={{
        height: "360px",
        background: "#E8EDE8",
        border: "1px solid #D0D8D0",
      }}
    >
      {/* Stylized map */}
      <svg viewBox="0 0 800 360" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
        {/* Map background */}
        <rect width="800" height="360" fill="#EBF0EB" />
        {/* Roads */}
        <line x1="0" y1="180" x2="800" y2="180" stroke="white" strokeWidth="8" />
        <line x1="400" y1="0" x2="400" y2="360" stroke="white" strokeWidth="8" />
        <line x1="0" y1="100" x2="800" y2="100" stroke="white" strokeWidth="4" />
        <line x1="0" y1="260" x2="800" y2="260" stroke="white" strokeWidth="4" />
        <line x1="200" y1="0" x2="200" y2="360" stroke="white" strokeWidth="4" />
        <line x1="600" y1="0" x2="600" y2="360" stroke="white" strokeWidth="4" />
        {/* Blocks - scaling positions for 800x360 map approximately */}
        <rect x="20" y="20" width="160" height="60" rx="4" fill="#D5DDD5" />
        <rect x="220" y="20" width="160" height="60" rx="4" fill="#D5DDD5" />
        <rect x="420" y="20" width="160" height="60" rx="4" fill="#D5DDD5" />
        <rect x="620" y="20" width="160" height="60" rx="4" fill="#D5DDD5" />
        
        <rect x="20" y="120" width="160" height="40" rx="4" fill="#C8D5C8" />
        <rect x="220" y="120" width="160" height="40" rx="4" fill="#C8D5C8" />
        <rect x="420" y="120" width="160" height="40" rx="4" fill="#C8D5C8" />
        <rect x="620" y="120" width="160" height="40" rx="4" fill="#C8D5C8" />

        <rect x="20" y="200" width="160" height="40" rx="4" fill="#D5DDD5" />
        <rect x="220" y="200" width="160" height="40" rx="4" fill="#C8D5C8" />
        <rect x="420" y="200" width="160" height="40" rx="4" fill="#D5DDD5" />
        <rect x="620" y="200" width="160" height="40" rx="4" fill="#C8D5C8" />

        <rect x="20" y="280" width="160" height="60" rx="4" fill="#C8D5C8" />
        <rect x="220" y="280" width="160" height="60" rx="4" fill="#D5DDD5" />
        <rect x="420" y="280" width="160" height="60" rx="4" fill="#C8D5C8" />
        <rect x="620" y="280" width="160" height="60" rx="4" fill="#D5DDD5" />

        {/* Pin */}
        <circle cx="400" cy="180" r="24" fill="white" filter="drop-shadow(0 2px 8px rgba(0,0,0,0.2))" />
        <circle cx="400" cy="180" r="14" fill="#2D6A4F" />
        <circle cx="400" cy="180" r="6" fill="white" />
        
        {/* Pulse ring */}
        <circle cx="400" cy="180" r="32" stroke="#2D6A4F" strokeWidth="2" strokeOpacity="0.3" />
        <circle cx="400" cy="180" r="42" stroke="#2D6A4F" strokeWidth="1" strokeOpacity="0.15" />
        
        {/* City label */}
        <rect x="348" y="215" width="104" height="26" rx="6" fill="white" opacity="0.9" />
        <text x="400" y="232" fontFamily="Inter,sans-serif" fontSize="12" fontWeight="600" fill="#1A2E25" textAnchor="middle">თბილისი, საქართველო</text>
      </svg>
    </div>
  );
}

export function Contact() {
  const ref = useScrollReveal();

  return (
    <section
      id="contact"
      className="bg-white"
      style={{ padding: "100px 0" }}
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="scroll-reveal inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: "#EBF5F0", border: "1px solid rgba(45,106,79,0.2)" }}
          >
            <span className="geo-text text-[#2D6A4F]" style={{ fontSize: "13px", fontWeight: 600 }}>
              კონტაქტი
            </span>
          </div>
          <h2
            className="scroll-reveal geo-text text-[#1A1A1A] mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em" }}
          >
            დაგვიკავშირდით
          </h2>
          <p
            className="scroll-reveal geo-text text-[#666666]"
            style={{ fontSize: "17px", lineHeight: 1.7, maxWidth: "460px", margin: "0 auto" }}
          >
            ჩვენი გუნდი მზადაა გაგიწიოთ სრული კონსულტაცია და დახმარება
          </p>
        </div>

        <div className="flex flex-col gap-12 items-center">
          {/* Contact Info */}
          <div className="scroll-reveal w-full" style={{ animationDelay: "150ms" }}>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {/* Phone */}
              <div className="flex flex-col items-center text-center gap-4 p-8 rounded-2xl bg-[#F5F5F3]" style={{ border: "1px solid #E0E0DC" }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#EBF5F0" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.08 6.08l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <div className="geo-text text-[#888888] mb-2" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>ტელეფონი</div>
                  <div className="geo-text text-[#1A1A1A]" style={{ fontSize: "18px", fontWeight: 600 }}>+995 557 501 211</div>
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col items-center text-center gap-4 p-8 rounded-2xl bg-[#F5F5F3]" style={{ border: "1px solid #E0E0DC" }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#EBF5F0" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <div className="geo-text text-[#888888] mb-2" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>ელ.ფოსტა</div>
                  <div className="geo-text text-[#1A1A1A]" style={{ fontSize: "18px", fontWeight: 600 }}>info@cityfixgroup.ge</div>
                </div>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-center text-center gap-4 p-8 rounded-2xl bg-[#F5F5F3]" style={{ border: "1px solid #E0E0DC" }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "#EBF5F0" }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <div className="geo-text text-[#888888] mb-2" style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>სამუშაო საათები</div>
                  <div className="geo-text text-[#1A1A1A]" style={{ fontSize: "18px", fontWeight: 600 }}>10:00–18:00</div>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <div className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" />
                    <span className="geo-text text-[#2D6A4F]" style={{ fontSize: "14px", fontWeight: 600 }}>გადაუდებელი: 24/7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="w-full bg-[#F5F5F3] p-4 lg:p-6 rounded-3xl" style={{ border: "1px solid #E0E0DC" }}>
              <div className="geo-text text-[#1A1A1A] mb-5 text-center" style={{ fontSize: "18px", fontWeight: 700 }}>
                ჩვენი მდებარეობა
              </div>
              <MapPlaceholder />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
