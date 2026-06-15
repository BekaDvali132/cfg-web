import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Wrench } from "lucide-react";

const navLinks = [
  { label: "მთავარი", to: "/" },
  { label: "სერვისები", to: "/services" },
  { label: "ჩვენს შესახებ", to: "/about" },
  { label: "კონტაქტი", to: "/contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    return location.pathname.startsWith(to);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#E0E0DC]"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between" style={{ height: "72px" }}>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-[#2D6A4F] rounded-lg flex items-center justify-center flex-shrink-0">
              <Wrench className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-[#1A1A1A] group-hover:text-[#2D6A4F] transition-colors duration-200"
                style={{ fontSize: "17px", fontWeight: 700, letterSpacing: "-0.01em" }}
              >
                City Fix Group
              </span>
              <span
                className="text-[#2D6A4F]"
                style={{ fontSize: "11px", fontWeight: 500, letterSpacing: "0.02em" }}
              >
                საინჟინრო სერვისები
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`transition-colors duration-200 geo-text relative ${
                  isActive(link.to) ? "text-[#2D6A4F]" : "text-[#1A1A1A] hover:text-[#2D6A4F]"
                }`}
                style={{ fontSize: "14px", fontWeight: 500 }}
              >
                {link.label}
                {isActive(link.to) && (
                  <span
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#2D6A4F] rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA Button + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-[#2D6A4F] text-white rounded-lg hover:bg-[#235840] transition-all duration-200 hover:shadow-md active:scale-95 geo-text"
              style={{ fontSize: "15px", fontWeight: 600 }}
            >
              გამოძახება
            </Link>
            <button
              className="lg:hidden p-2 text-[#1A1A1A] hover:text-[#2D6A4F] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ background: "rgba(255,255,255,0.98)", backdropFilter: "blur(12px)" }}
      >
        <div className="px-6 py-4 border-t border-[#E0E0DC] flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`py-3 border-b border-[#F5F5F3] last:border-0 transition-colors geo-text ${
                isActive(link.to) ? "text-[#2D6A4F]" : "text-[#1A1A1A] hover:text-[#2D6A4F]"
              }`}
              style={{ fontSize: "14px", fontWeight: 500 }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="mt-3 inline-flex items-center justify-center px-5 py-3 bg-[#2D6A4F] text-white rounded-lg hover:bg-[#235840] transition-all duration-200 geo-text"
            style={{ fontSize: "15px", fontWeight: 600 }}
          >
            გამოძახება
          </Link>
        </div>
      </div>
    </nav>
  );
}