import React from "react";
import { useScrollReveal } from "./useScrollReveal";

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    name: "ელექტრო სისტემები",
    desc: "მონტაჟი, დიაგნოსტიკა, სარემონტო სამუშაოები",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
      </svg>
    ),
    name: "HVAC სისტემები",
    desc: "გათბობა, გაგრილება, ვენტილაციის სისტემები",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    name: "საინჟინრო ქსელები",
    desc: "წყლის, გაზის, კანალიზაციის სისტემები",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
        <path d="M9 6h6M9 10h6" />
      </svg>
    ),
    name: "ლიფტების მომსახურება",
    desc: "24/7 ტექნიკური მხარდაჭერა",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
    name: "სახანძრო სისტემები",
    desc: "მოვლა, ინსპექტირება, ექსპლუატაცია",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
    name: "ვიდეო-მონიტორინგი",
    desc: "კამერების მონტაჟი და ტექნიკური მხარდაჭერა",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <path d="M9 12l2 2 4-4" />
        <path d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
    name: "Preventive Maintenance",
    desc: "გეგმიური პრევენციული მომსახურება",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    name: "ავარიული რეაგირება",
    desc: "სწრაფი გამოძახება, დაუყოვნებელი პასუხი",
  },
];

export function Services() {
  const ref = useScrollReveal();

  return (
    <section
      id="services"
      className="bg-white"
      style={{ padding: "100px 0" }}
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="scroll-reveal inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
            style={{ background: "#EBF5F0", border: "1px solid rgba(45,106,79,0.2)" }}
          >
            <span className="geo-text text-[#2D6A4F]" style={{ fontSize: "13px", fontWeight: 600 }}>
              ჩვენი სერვისები
            </span>
          </div>
          <h2
            className="scroll-reveal geo-text text-[#1A1A1A] mb-4"
            style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em" }}
          >
            კომპლექსური საინჟინრო გადაწყვეტები
          </h2>
          <p
            className="scroll-reveal geo-text text-[#666666] mx-auto"
            style={{ fontSize: "17px", lineHeight: 1.7, maxWidth: "520px" }}
          >
            ერთი კომპანიისგან — ყველა ტიპის ობიექტისთვის
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <div
              key={i}
              className="scroll-reveal group relative bg-white rounded-2xl p-7 cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{
                border: "1px solid #E0E0DC",
                animationDelay: `${(i % 4) * 80}ms`,
              }}
            >
              {/* Green border on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ border: "1.5px solid #2D6A4F" }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 text-[#2D6A4F] group-hover:bg-[#2D6A4F] group-hover:text-white transition-all duration-300"
                style={{ background: "#EBF5F0" }}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3
                className="geo-text text-[#1A1A1A] mb-2"
                style={{ fontSize: "16px", fontWeight: 700, lineHeight: 1.35 }}
              >
                {service.name}
              </h3>
              <p
                className="geo-text text-[#777777]"
                style={{ fontSize: "13px", lineHeight: 1.65 }}
              >
                {service.desc}
              </p>

              {/* Arrow */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="#2D6A4F"
                  strokeWidth="2"
                  className="w-4 h-4"
                >
                  <path d="M2 8h12M8 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="scroll-reveal text-center mt-12">
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-8 py-4 text-[#2D6A4F] rounded-xl hover:bg-[#EBF5F0] transition-all duration-200 geo-text"
            style={{
              fontSize: "16px",
              fontWeight: 600,
              border: "2px solid #2D6A4F",
            }}
          >
            ყველა სერვისი
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
              <path d="M2 8h12M8 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}