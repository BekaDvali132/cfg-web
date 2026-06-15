import { Wrench } from "lucide-react";
import { Link } from "react-router";

const navLinks = [
  { label: "მთავარი", to: "/" },
  { label: "სერვისები", to: "/services" },
  { label: "ჩვენს შესახებ", to: "/about" },
  { label: "კონტაქტი", to: "/contact" },
];

const services = [
  "ელექტრო სისტემები",
  "HVAC სისტემები",
  "საინჟინრო ქსელები",
  "ლიფტების მომსახურება",
  "სახანძრო სისტემები",
  "ვიდეო-მონიტორინგი",
];

function SocialIcon({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-lg flex items-center justify-center text-[rgba(255,255,255,0.5)] hover:text-white hover:bg-[rgba(255,255,255,0.1)] transition-all duration-200"
    >
      {children}
    </a>
  );
}

export function Footer() {
  return (
    <footer style={{ background: "#1A2E25" }}>
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-[#2D6A4F] rounded-lg flex items-center justify-center">
                <Wrench className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <span
                className="text-white"
                style={{ fontSize: "17px", fontWeight: 700, letterSpacing: "-0.01em" }}
              >
                City Fix Group
              </span>
            </div>

            {/* Tagline */}
            <p
              className="geo-text mb-6"
              style={{ fontSize: "14px", lineHeight: 1.7, color: "rgba(255,255,255,0.55)", maxWidth: "220px" }}
            >
              საიმედო ინფრასტრუქტურა — ყველა ობიექტისთვის
            </p>

            {/* Social */}
            <div className="flex gap-2">
              <SocialIcon href="#">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="#">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.26 8.26 0 0 0 4.83 1.55V6.79a4.85 4.85 0 0 1-1.06-.1z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <div
              className="geo-text text-white mb-5"
              style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              ნავიგაცია
            </div>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="geo-text hover:text-white transition-colors duration-200"
                    style={{ fontSize: "15px", color: "rgba(255,255,255,0.55)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div
              className="geo-text text-white mb-5"
              style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              სერვისები
            </div>
            <ul className="flex flex-col gap-3">
              {services.map((service) => (
                <li key={service}>
                  <span
                    className="geo-text"
                    style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}
                  >
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div
              className="geo-text text-white mb-5"
              style={{ fontSize: "13px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}
            >
              კონტაქტი
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <svg viewBox="0 0 20 20" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" className="w-4 h-4 mt-0.5 flex-shrink-0">
                  <path d="M2 4a1 1 0 0 1 1-1h2.5a1 1 0 0 1 1 .84l.5 3a1 1 0 0 1-.5 1.07L5 8.5a11.05 11.05 0 0 0 6.5 6.5l1.59-1.5a1 1 0 0 1 1.07-.5l3 .5A1 1 0 0 1 18 15.5V18a1 1 0 0 1-1 1h-2C7.16 19 1 12.84 1 5V3a1 1 0 0 1 1-1h.01" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="geo-text" style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)" }}>+995 557 501 211</span>
              </div>
              <div className="flex items-start gap-3">
                <svg viewBox="0 0 20 20" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" className="w-4 h-4 mt-0.5 flex-shrink-0">
                  <path d="M2 4h16v12H2z" rx="1" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 4l8 7 8-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="geo-text" style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)" }}>info@cityfixgroup.ge</span>
              </div>
              <div className="flex items-start gap-3">
                <svg viewBox="0 0 20 20" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" className="w-4 h-4 mt-0.5 flex-shrink-0">
                  <circle cx="10" cy="10" r="8" />
                  <path d="M10 6v4l2 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="geo-text" style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>10:00–18:00 (სამუშაო)<br />გადაუდებელი: 24/7</span>
              </div>
              <div className="flex items-start gap-3">
                <svg viewBox="0 0 20 20" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" className="w-4 h-4 mt-0.5 flex-shrink-0">
                  <path d="M10 2a6 6 0 0 0-6 6c0 4 6 10 6 10s6-6 6-10a6 6 0 0 0-6-6z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="10" cy="8" r="2" />
                </svg>
                <span className="geo-text" style={{ fontSize: "14px", color: "rgba(255,255,255,0.55)" }}>თბილისი, საქართველო</span>
              </div>
            </div>

            {/* Emergency CTA */}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-6 px-5 py-3 bg-[#2D6A4F] text-white rounded-xl hover:bg-[#3A7D5C] transition-all duration-200 geo-text"
              style={{ fontSize: "14px", fontWeight: 600 }}
            >
              გამოძახება
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
                <path d="M2 8h12M8 2l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="geo-text"
            style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)" }}
          >
            © 2026 City Fix Group. ყველა უფლება დაცულია.
          </p>
          <div className="flex items-center gap-6">
            <span
              className="geo-text"
              style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", cursor: "pointer" }}
            >
              კონფიდენციალობის პოლიტიკა
            </span>
            <span
              className="geo-text"
              style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", cursor: "pointer" }}
            >
              სერვისის პირობები
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}