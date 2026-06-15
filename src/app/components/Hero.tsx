import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, ChevronRight } from "lucide-react";

function IsometricIllustration() {
  return (
    <svg
      viewBox="0 0 520 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
    >
      {/* Background geometric accent */}
      <ellipse cx="260" cy="380" rx="200" ry="30" fill="#2D6A4F" fillOpacity="0.06" />

      {/* Main building - isometric */}
      {/* Front face */}
      <polygon points="200,200 320,130 320,310 200,380" fill="#ffffff" stroke="#2D6A4F" strokeWidth="1.5" />
      {/* Top face */}
      <polygon points="80,130 200,60 320,130 200,200" fill="#EBF5F0" stroke="#2D6A4F" strokeWidth="1.5" />
      {/* Right face */}
      <polygon points="320,130 440,200 440,380 320,310" fill="#D8EDE5" stroke="#2D6A4F" strokeWidth="1.5" />

      {/* Windows - front face */}
      <rect x="215" y="220" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.2" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="255" y="220" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.2" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="215" y="270" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.15" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="255" y="270" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.3" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="215" y="320" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.1" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="255" y="320" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.2" stroke="#2D6A4F" strokeWidth="1" />

      {/* Windows - right face */}
      <rect x="335" y="220" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.15" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="375" y="240" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.1" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="335" y="270" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.2" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="375" y="290" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.25" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="335" y="320" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.1" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="375" y="340" width="28" height="36" rx="2" fill="#2D6A4F" fillOpacity="0.15" stroke="#2D6A4F" strokeWidth="1" />

      {/* Door */}
      <rect x="232" y="338" width="36" height="42" rx="2" fill="#2D6A4F" fillOpacity="0.35" stroke="#2D6A4F" strokeWidth="1.5" />

      {/* Rooftop elements - HVAC */}
      <rect x="220" y="118" width="50" height="22" rx="3" fill="#3A7D5C" fillOpacity="0.5" stroke="#2D6A4F" strokeWidth="1" />
      <rect x="280" y="112" width="30" height="28" rx="3" fill="#3A7D5C" fillOpacity="0.4" stroke="#2D6A4F" strokeWidth="1" />

      {/* Antenna/signal tower */}
      <line x1="310" y1="112" x2="310" y2="75" stroke="#2D6A4F" strokeWidth="2" />
      <circle cx="310" cy="72" r="4" fill="#2D6A4F" />
      <line x1="302" y1="82" x2="310" y2="72" stroke="#2D6A4F" strokeWidth="1.5" />
      <line x1="318" y1="82" x2="310" y2="72" stroke="#2D6A4F" strokeWidth="1.5" />

      {/* Small floating cards - metrics */}
      {/* Card 1: Electric */}
      <rect x="30" y="100" width="110" height="60" rx="8" fill="white" stroke="#E0E0DC" strokeWidth="1.5" />
      <rect x="30" y="100" width="110" height="60" rx="8" fill="white" filter="drop-shadow(0 4px 12px rgba(45,106,79,0.1))" />
      <circle cx="56" cy="122" r="12" fill="#EBF5F0" />
      {/* Lightning bolt icon */}
      <path d="M53,118 L59,118 L56,124 L61,124 L53,132 L57,126 L52,126 Z" fill="#2D6A4F" />
      <text x="74" y="118" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="600" fill="#1A1A1A">ელექტრო</text>
      <text x="74" y="132" fontFamily="Inter,sans-serif" fontSize="10" fill="#666">სისტემები</text>
      <text x="42" y="152" fontFamily="Inter,sans-serif" fontSize="9" fill="#2D6A4F" fontWeight="500">✓ გამართული</text>

      {/* Card 2: HVAC */}
      <rect x="380" y="80" width="110" height="60" rx="8" fill="white" stroke="#E0E0DC" strokeWidth="1.5" />
      <rect x="380" y="80" width="110" height="60" rx="8" fill="white" filter="drop-shadow(0 4px 12px rgba(45,106,79,0.1))" />
      <circle cx="406" cy="102" r="12" fill="#EBF5F0" />
      {/* Wind icon */}
      <path d="M400,98 Q404,96 408,98 Q412,100 416,98" stroke="#2D6A4F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M400,102 Q404,100 408,102 Q412,104 416,102" stroke="#2D6A4F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M400,106 Q404,104 408,106" stroke="#2D6A4F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <text x="424" y="99" fontFamily="Inter,sans-serif" fontSize="11" fontWeight="600" fill="#1A1A1A">HVAC</text>
      <text x="424" y="113" fontFamily="Inter,sans-serif" fontSize="10" fill="#666">კლიმატი</text>
      <text x="392" y="133" fontFamily="Inter,sans-serif" fontSize="9" fill="#2D6A4F" fontWeight="500">✓ ოპტიმალური</text>

      {/* Card 3: 24/7 */}
      <rect x="60" y="320" width="100" height="60" rx="8" fill="#2D6A4F" stroke="none" />
      <text x="110" y="345" fontFamily="Inter,sans-serif" fontSize="18" fontWeight="700" fill="white" textAnchor="middle">24/7</text>
      <text x="110" y="362" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,0.8)" textAnchor="middle">გადაუდებელი</text>
      <text x="110" y="373" fontFamily="Inter,sans-serif" fontSize="9" fill="rgba(255,255,255,0.8)" textAnchor="middle">რეაგირება</text>

      {/* Connecting dotted lines */}
      <line x1="140" y1="130" x2="185" y2="160" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="4 3" strokeOpacity="0.4" />
      <line x1="380" y1="110" x2="340" y2="155" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="4 3" strokeOpacity="0.4" />
      <line x1="110" y1="320" x2="185" y2="310" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="4 3" strokeOpacity="0.4" />

      {/* Ground lines */}
      <line x1="200" y1="380" x2="80" y2="310" stroke="#2D6A4F" strokeWidth="1.5" strokeOpacity="0.3" />
      <line x1="440" y1="380" x2="320" y2="310" stroke="#2D6A4F" strokeWidth="1.5" strokeOpacity="0.3" />
      <line x1="80" y1="310" x2="440" y2="310" stroke="#2D6A4F" strokeWidth="1" strokeOpacity="0.15" strokeDasharray="6 4" />

      {/* Pipe network */}
      <polyline points="200,380 140,415 80,415" stroke="#2D6A4F" strokeWidth="2" strokeOpacity="0.25" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points="320,380 380,415 440,415" stroke="#2D6A4F" strokeWidth="2" strokeOpacity="0.25" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="80" cy="415" r="5" fill="#2D6A4F" fillOpacity="0.2" stroke="#2D6A4F" strokeWidth="1.5" strokeOpacity="0.4" />
      <circle cx="440" cy="415" r="5" fill="#2D6A4F" fillOpacity="0.2" stroke="#2D6A4F" strokeWidth="1.5" strokeOpacity="0.4" />

      {/* Decorative dots grid */}
      {[0,1,2,3,4].map(i =>
        [0,1,2].map(j => (
          <circle
            key={`dot-${i}-${j}`}
            cx={30 + i * 18}
            cy={195 + j * 18}
            r="1.5"
            fill="#2D6A4F"
            fillOpacity="0.15"
          />
        ))
      )}
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll(".anim-item");
    items.forEach((item, i) => {
      setTimeout(() => {
        (item as HTMLElement).style.opacity = "1";
        (item as HTMLElement).style.transform = "translateY(0)";
      }, i * 120);
    });
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#F5F5F3", paddingTop: "72px" }}
      ref={ref}
    >
      {/* Background geometric shapes */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 80% 40%, rgba(45,106,79,0.08) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(45,106,79,0.12) 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(rgba(45,106,79,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(45,106,79,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            {/* Badge */}
            <div
              className="anim-item inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{
                background: "#EBF5F0",
                border: "1px solid rgba(45,106,79,0.2)",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              <div className="w-2 h-2 rounded-full bg-[#2D6A4F] animate-pulse" />
              <span className="text-[#2D6A4F] geo-text" style={{ fontSize: "13px", fontWeight: 600 }}>
                საქართველო — თბილისი
              </span>
            </div>

            {/* H1 */}
            <h1
              className="anim-item geo-text text-[#1A1A1A] mb-6 text-[26px] min-[650px]:text-[36px] min-[1024px]:text-[48px]"
              style={{
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: "-0.02em",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              საიმედო ტექნიკური{" "}
              <span style={{ color: "#2D6A4F" }}>მომსახურება</span> —{" "}
              ყველა ობიექტისთვის
            </h1>

            {/* Subtext */}
            <p
              className="anim-item geo-text text-[#444444] mb-10"
              style={{
                fontSize: "17px",
                lineHeight: 1.75,
                maxWidth: "520px",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              City Fix Group უზრუნველყოფს ელექტრო სისტემების, HVAC-ის და
              საინჟინრ ქსელების მონტაჟს, დიაგნოსტიკასა და სერვისს.
            </p>

            {/* CTAs */}
            <div
              className="anim-item flex flex-wrap gap-4"
              style={{
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              <button
                onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#2D6A4F] text-white rounded-xl hover:bg-[#235840] transition-all duration-200 hover:shadow-lg active:scale-95 geo-text"
                style={{ fontSize: "16px", fontWeight: 600 }}
              >
                გამოძახება
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 px-7 py-4 text-[#2D6A4F] rounded-xl hover:bg-[#EBF5F0] transition-all duration-200 active:scale-95 geo-text"
                style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  border: "2px solid #2D6A4F",
                }}
              >
                კომერციული შეთავაზება
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Mini stats */}
            <div
              className="anim-item flex flex-wrap gap-8 mt-12 pt-8"
              style={{
                borderTop: "1px solid #E0E0DC",
                opacity: 0,
                transform: "translateY(20px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
              }}
            >
              {[
                { num: "2", label: "წლის გამოცდილება" },
                { num: "500+", label: "შესრულებული პროექტი" },
                { num: "24/7", label: "ავარიული სერვისი" },
              ].map((stat) => (
                <div key={stat.num}>
                  <div
                    className="text-[#2D6A4F]"
                    style={{ fontSize: "28px", fontWeight: 700, lineHeight: 1.2 }}
                  >
                    {stat.num}
                  </div>
                  <div
                    className="geo-text text-[#666666]"
                    style={{ fontSize: "13px", fontWeight: 500, marginTop: "4px" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Illustration */}
          <div
            className="anim-item hidden lg:flex items-center justify-center"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <div className="relative w-full" style={{ maxWidth: "520px" }}>
              <IsometricIllustration />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div
          className="animate-pulse"
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, transparent, #2D6A4F)",
          }}
        />
      </div>
    </section>
  );
}