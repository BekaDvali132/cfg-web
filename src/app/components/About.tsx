import React from "react";
import { useScrollReveal } from "./useScrollReveal";

const values = [
  {
    label: "პროფესიონალიზმი",
    desc: "მაღალი ტექნიკური სტანდარტები და პროფესიული განვითარება",
  },
  {
    label: "პასუხისმგებლობა",
    desc: "ყველა სამუშაოზე სრული პასუხისმგებლობა",
  },
  {
    label: "ხარისხი",
    desc: "მაქსიმალური სიზუსტე თითოეულ პროექტში",
  },
  {
    label: "სანდოობა",
    desc: "ნდობა და გრძელვადიანი თანამშრომლობა",
  },
  {
    label: "ეფექტურობა",
    desc: "სწრაფი, ოპტიმალური, ეფექტური გადაწყვეტები",
  },
];

function AboutIllustration() {
  return (
    <svg viewBox="0 0 400 320" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Background shapes */}
      <rect x="20" y="20" width="360" height="280" rx="16" fill="#EBF5F0" />

      {/* Main circle */}
      <circle cx="200" cy="155" r="90" fill="white" stroke="#2D6A4F" strokeWidth="1.5" strokeOpacity="0.3" />
      <circle cx="200" cy="155" r="70" fill="#EBF5F0" stroke="#2D6A4F" strokeWidth="1" strokeOpacity="0.2" />

      {/* Building icon in center */}
      <rect x="175" y="125" width="50" height="60" rx="3" fill="white" stroke="#2D6A4F" strokeWidth="2" />
      <rect x="183" y="133" width="10" height="12" rx="1" fill="#2D6A4F" fillOpacity="0.3" />
      <rect x="197" y="133" width="10" height="12" rx="1" fill="#2D6A4F" fillOpacity="0.3" />
      <rect x="183" y="151" width="10" height="12" rx="1" fill="#2D6A4F" fillOpacity="0.3" />
      <rect x="197" y="151" width="10" height="12" rx="1" fill="#2D6A4F" fillOpacity="0.5" />
      <rect x="189" y="168" width="22" height="17" rx="1" fill="#2D6A4F" fillOpacity="0.35" />
      <path d="M168 125L200 100L232 125" stroke="#2D6A4F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Orbit dots */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 200 + 90 * Math.cos(rad);
        const y = 155 + 90 * Math.sin(rad);
        return (
          <circle key={i} cx={x} cy={y} r="5" fill="#2D6A4F" fillOpacity={i % 2 === 0 ? 0.5 : 0.25} />
        );
      })}

      {/* Service badges */}
      {/* Top badge */}
      <rect x="150" y="32" width="100" height="34" rx="8" fill="white" stroke="#E0E0DC" strokeWidth="1.5" />
      <circle cx="170" cy="49" r="9" fill="#EBF5F0" />
      <path d="M167,46 L173,46 L170,52 L175,52 L167,59 L170,53 L165,53 Z" fill="#2D6A4F" transform="scale(0.7) translate(72, 24)" />
      <text x="183" y="45" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="700" fill="#1A1A1A">ელექტრო</text>
      <text x="183" y="57" fontFamily="Inter,sans-serif" fontSize="8" fill="#666">სისტემები</text>

      {/* Right badge */}
      <rect x="298" y="110" width="90" height="34" rx="8" fill="white" stroke="#E0E0DC" strokeWidth="1.5" />
      <circle cx="316" cy="127" r="9" fill="#EBF5F0" />
      <text x="330" y="122" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="700" fill="#1A1A1A">HVAC</text>
      <text x="330" y="135" fontFamily="Inter,sans-serif" fontSize="8" fill="#666">სისტემები</text>

      {/* Left badge */}
      <rect x="12" y="110" width="90" height="34" rx="8" fill="white" stroke="#E0E0DC" strokeWidth="1.5" />
      <circle cx="30" cy="127" r="9" fill="#EBF5F0" />
      <text x="44" y="122" fontFamily="Inter,sans-serif" fontSize="8" fontWeight="700" fill="#1A1A1A">ლიფტების</text>
      <text x="44" y="135" fontFamily="Inter,sans-serif" fontSize="8" fill="#666">სერვისი</text>

      {/* Bottom badge */}
      <rect x="150" y="245" width="100" height="34" rx="8" fill="#2D6A4F" />
      <text x="200" y="261" fontFamily="Inter,sans-serif" fontSize="9" fontWeight="700" fill="white" textAnchor="middle">24/7 სერვისი</text>
      <text x="200" y="273" fontFamily="Inter,sans-serif" fontSize="8" fill="rgba(255,255,255,0.8)" textAnchor="middle">გარანტირებული</text>

      {/* Connector lines */}
      <line x1="200" y1="66" x2="200" y2="100" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="3 2" strokeOpacity="0.4" />
      <line x1="288" y1="127" x2="290" y2="127" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="3 2" strokeOpacity="0.4" />
      <line x1="102" y1="127" x2="110" y2="127" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="3 2" strokeOpacity="0.4" />
      <line x1="200" y1="210" x2="200" y2="245" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="3 2" strokeOpacity="0.4" />
    </svg>
  );
}

export function About() {
  const ref = useScrollReveal();

  return (
    <section
      id="about"
      className="bg-white"
      style={{ padding: "100px 0" }}
      ref={ref as React.RefObject<HTMLElement>}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Left content — 60% */}
          <div className="lg:col-span-3">
            <div
              className="scroll-reveal inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: "#EBF5F0", border: "1px solid rgba(45,106,79,0.2)" }}
            >
              <span className="geo-text text-[#2D6A4F]" style={{ fontSize: "13px", fontWeight: 600 }}>
                ჩვენს შესახებ
              </span>
            </div>

            <h2
              className="scroll-reveal geo-text text-[#1A1A1A] mb-6"
              style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em" }}
            >
              City Fix Group — <br />
              <span style={{ color: "#2D6A4F" }}>საიმედო პარტნიორი</span>
            </h2>

            <p
              className="scroll-reveal geo-text text-[#555555] mb-8"
              style={{ fontSize: "16px", lineHeight: 1.8, maxWidth: "560px" }}
            >
              City Fix Group არის საინჟინრო და ტექნიკური მომსახურების კომპანია,
              რომელიც უზრუნველყოფს ობიექტების ინფრასტრუქტურის გამართულ
              ფუნქციონირებას. ჩვენი საქმიანობა ეფუძნება პასუხისმგებლობას,
              პროფესიონალიზმს და კლიენტთან გრძელვადიანი პარტნიორობის შექმნას.
            </p>

            {/* Values */}
            <div className="flex flex-col gap-4 mb-8">
              {values.map((value, i) => (
                <div
                  key={i}
                  className="scroll-reveal flex items-start gap-4 p-4 rounded-xl transition-colors duration-200 hover:bg-[#F5F5F3]"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mt-0.5"
                    style={{ background: "#EBF5F0" }}
                  >
                    <svg viewBox="0 0 12 12" fill="none" className="w-3.5 h-3.5">
                      <path d="M2 6l3 3 5-5" stroke="#2D6A4F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <span
                      className="geo-text text-[#1A1A1A]"
                      style={{ fontSize: "15px", fontWeight: 700 }}
                    >
                      {value.label}
                    </span>
                    <span
                      className="geo-text text-[#777777]"
                      style={{ fontSize: "14px" }}
                    >
                      {" "}— {value.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="scroll-reveal">
              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#2D6A4F] text-white rounded-xl hover:bg-[#235840] transition-all duration-200 hover:shadow-lg active:scale-95 geo-text"
                style={{ fontSize: "15px", fontWeight: 600 }}
              >
                გაიგეთ მეტი
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M2 8h12M8 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right illustration — 40% */}
          <div className="scroll-reveal lg:col-span-2 hidden lg:block" style={{ animationDelay: "200ms" }}>
            <AboutIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}