import { Link } from "react-router-dom";
import { SITE_CONFIG } from "@/lib/siteConfig";

const Footer = () => {
  return (
    <footer className="bg-foreground section-padding-sm">
      <div className="max-w-2xl mx-auto">
        <div className="bg-card rounded-2xl p-8 md:p-10 text-center shadow-lg">
          <div className="w-12 h-12 rounded-lg gradient-cta flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-xl" style={{ fontFamily: "Georgia, serif" }}>
              MT
            </span>
          </div>

          <h3 className="text-foreground font-semibold text-lg mb-1" style={{ fontFamily: "Georgia, serif" }}>
            {SITE_CONFIG.name}
          </h3>

          <p className="text-muted-foreground text-sm mb-6">{SITE_CONFIG.address}</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 text-sm">
            <a href={`tel:${SITE_CONFIG.phone}`} className="text-primary hover:underline">
              {SITE_CONFIG.phoneDisplay}
            </a>
            <span className="hidden sm:inline text-border">|</span>
            <a href={`mailto:${SITE_CONFIG.email}`} className="text-primary hover:underline">
              {SITE_CONFIG.email}
            </a>
          </div>

          <p className="text-muted-foreground text-xs mb-4">
            P.IVA: {SITE_CONFIG.piva}
          </p>

          <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/cookie" className="hover:text-primary transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>

        <p className="text-center text-muted-foreground/50 text-xs mt-6">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
