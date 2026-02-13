import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useHeaderScroll } from "@/hooks/useHeaderScroll";
import { SITE_CONFIG } from "@/lib/siteConfig";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/servizi", label: "Servizi" },
  { to: "/contatti", label: "Contatti" },
];

const Header = () => {
  const scrolled = useHeaderScroll();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
      style={{ height: "var(--header-height)" }}
    >
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6 lg:px-12">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg gradient-cta flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg" style={{ fontFamily: "Georgia, serif" }}>
              MT
            </span>
          </div>
          <div className="hidden sm:block">
            <span className="text-foreground font-semibold text-sm tracking-wide">
              {SITE_CONFIG.shortName}
            </span>
            <span className="block text-muted-foreground text-xs">
              {SITE_CONFIG.category}
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`link-underline text-sm font-medium transition-colors duration-200 ${
                location.pathname === link.to
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/contatti"
            className="gradient-cta text-primary-foreground text-sm font-medium px-5 py-2.5 rounded-lg transition-all duration-200 hover:opacity-90"
          >
            Contattaci
          </Link>
        </nav>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          <span
            className={`block w-5 h-0.5 bg-foreground transition-all duration-200 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-foreground transition-all duration-200 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-0.5 bg-foreground transition-all duration-200 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card border-b border-border shadow-lg">
          <nav className="flex flex-col px-6 py-4 gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`text-sm font-medium py-2 transition-colors ${
                  location.pathname === link.to
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contatti"
              onClick={() => setMobileOpen(false)}
              className="gradient-cta text-primary-foreground text-sm font-medium px-5 py-2.5 rounded-lg text-center mt-2"
            >
              Contattaci
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
