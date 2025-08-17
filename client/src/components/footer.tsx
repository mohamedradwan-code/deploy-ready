import CrownLogo from "./crown-logo";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/30 nav-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CrownLogo size="small" className="crown-glow" />
            <div>
              <p className="metallic-text font-bold" data-testid="text-footer-title">KING METAL</p>
              <p className="text-gold text-sm" data-testid="text-footer-slogan">ملوك الألوميتال في مصر</p>
            </div>
          </div>
          <p className="text-zinc-400 text-sm" data-testid="text-footer-copyright">
            © 2024 KING METAL. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
