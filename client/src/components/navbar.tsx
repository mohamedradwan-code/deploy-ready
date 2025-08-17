import { useState } from "react";
import CrownLogo from "./crown-logo";

const navigationLinks = [
  { href: "#products", label: "المنتجات" },
  { href: "#services", label: "الخدمات" },
  { href: "#gallery", label: "أعمالنا" },
  { href: "#about", label: "عنّا" },
  { href: "#contact", label: "تواصل" }
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 nav-blur bg-black/30 border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CrownLogo size="small" className="crown-glow" />
          <span className="metallic-text text-xl font-bold tracking-wide" data-testid="text-navbar-title">KING METAL</span>
        </div>
        
        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-semibold">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <a 
                href={link.href} 
                className="hover:text-gold transition-colors" 
                onClick={(e) => handleLinkClick(e, link.href)}
                data-testid={`link-nav-${link.href.slice(1)}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden px-4 py-2 border border-white/20 rounded-lg bg-black/30 hover:bg-black/50 transition-colors" 
          onClick={toggleMobileMenu}
          data-testid="button-mobile-menu"
        >
          قائمة
        </button>
      </nav>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/50 nav-blur">
          <ul className="flex flex-col gap-4 p-4">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a 
                  href={link.href} 
                  className="block py-2 hover:text-gold transition-colors" 
                  onClick={(e) => handleLinkClick(e, link.href)}
                  data-testid={`link-mobile-${link.href.slice(1)}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
