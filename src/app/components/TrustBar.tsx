import React from "react";
import { useScrollReveal } from "./useScrollReveal";

const metrics = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    label: "24/7 გადაუდებელი",
    desc: "რეაგირება",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    label: "1 სამუშაო დღე",
    desc: "დაზიანების აღმოფხვრა",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    label: "კერძო · კომერციული",
    desc: "ინდუსტრიული ობიექტები",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    label: "SLA გარანტია",
    desc: "ყველა ობიექტზე",
  },
];

export function TrustBar() {
  const ref = useScrollReveal();

  return (
    <section
      className="bg-white"
      style={{ borderBottom: "1px solid #E0E0DC", borderTop: "1px solid #E0E0DC" }}
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E0E0DC]">
          {metrics.map((metric, i) => (
            <div
              key={i}
              className="scroll-reveal flex items-center gap-4 px-6 py-8"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div
                className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                style={{ background: "#EBF5F0" }}
              >
                {metric.icon}
              </div>
              <div>
                <div
                  className="geo-text text-[#1A1A1A]"
                  style={{ fontSize: "15px", fontWeight: 700, lineHeight: 1.3 }}
                >
                  {metric.label}
                </div>
                <div
                  className="geo-text text-[#666666]"
                  style={{ fontSize: "13px", marginTop: "2px", lineHeight: 1.4 }}
                >
                  {metric.desc}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}