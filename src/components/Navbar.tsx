import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy, type Locale } from "@/i18n/translations";

export default function Navbar({
  locale = "en",
  switchHref = "/ar",
  landingPageHref = "",
}: {
  locale?: Locale;
  switchHref?: string;
  landingPageHref?: string;
}) {
  const t = copy[locale].nav;
  const other: Locale = locale === "ar" ? "en" : "ar";
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [section, setSection] = useState("");

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Live section breadcrumb (human-md device, adapted): the sticky
  // header names where you are on this long mobile page.
  useEffect(() => {
    const labels: Record<string, string> = {
      home: t.home,
      problem: t.why,
      solution: t.platform,
      features: t.features,
      about: t.platform,
      waitlist: t.joinWaitlist,
      faq: t.faq,
    };
    const sections = Object.keys(labels)
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setSection(labels[entry.target.id] ?? "");
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [t]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0F]/90 backdrop-blur-md border-b border-[#1E1E2E] py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href={`${landingPageHref}#home`} className="flex items-center gap-2.5 group">
          <img
            src="/images/athletica.svg"
            alt={t.logoAlt}
            className="h-8 w-auto filter drop-shadow-[0_0_10px_rgba(90,11,251,0.5)] transition-transform group-hover:scale-105"
          />
          <span className="font-['Cervino'] font-black text-xl tracking-[0.14em] text-white">
            ATHLETICA
          </span>
        </a>

        {/* Scroll-progress pill + live section name */}
        <div className="flex items-center gap-2 min-w-0">
          {section && (
            <span className="hidden sm:block text-xs font-semibold text-[#8B8B9E] truncate max-w-[140px]">
              {section}
            </span>
          )}
          <span
            className="inline-flex items-center px-2.5 py-1 rounded-full border border-[#1E1E2E] bg-[#13131A]/80 text-[11px] font-bold text-[#9D66FF] tabular-nums"
            aria-hidden="true"
          >
            {progress}%
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#8B8B9E]">
          <a href={`${landingPageHref}#home`} className="hover:text-white transition-colors">
            {t.home}
          </a>
          <a href={`${landingPageHref}#problem`} className="hover:text-white transition-colors">
            {t.why}
          </a>
          <a href={`${landingPageHref}#solution`} className="hover:text-white transition-colors">
            {t.platform}
          </a>
          <a href={`${landingPageHref}#features`} className="hover:text-white transition-colors">
            {t.features}
          </a>
          <a href={`${landingPageHref}#pricing`} className="hover:text-white transition-colors">
            {t.pricing}
          </a>
          <a href={`${landingPageHref}#faq`} className="hover:text-white transition-colors">
            {t.faq}
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={switchHref}
            hrefLang={other}
            lang={other}
            aria-label={t.switchAria}
            onClick={() => localStorage.setItem("athletica-lang", other)}
            className="text-sm font-semibold text-[#8B8B9E] hover:text-white transition-colors px-2 min-h-[44px] inline-flex items-center"
          >
            {t.switchLabel}
          </a>
          <Button
            asChild
            size="sm"
            className="bg-gradient-to-br from-[#5A0BFB] to-[#7B2FFF] hover:from-[#4908D4] hover:to-[#6A28E5] text-white font-semibold shadow-[0_0_20px_rgba(90,11,251,0.3)] border-none"
          >
            <a href={`${landingPageHref}#waitlist`}>
              {t.joinWaitlist} <ArrowRight className="ms-1.5 w-4 h-4 rtl:rotate-180" />
            </a>
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center gap-1">
          <a
            href={switchHref}
            hrefLang={other}
            lang={other}
            aria-label={t.switchAria}
            onClick={() => localStorage.setItem("athletica-lang", other)}
            className="text-sm font-semibold text-[#8B8B9E] hover:text-white transition-colors px-3 min-h-[44px] inline-flex items-center"
          >
            {t.switchLabel}
          </a>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={t.toggleMenu}
          className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center text-[#8B8B9E] hover:text-white focus:outline-none"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0F]/95 backdrop-blur-xl border-b border-[#1E1E2E] px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <a
            href={`${landingPageHref}#home`}
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-white/90 hover:text-[#5A0BFB] py-3 min-h-[44px] flex items-center border-b border-white/5"
          >
            {t.home}
          </a>
          <a
            href={`${landingPageHref}#problem`}
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-white/90 hover:text-[#5A0BFB] py-3 min-h-[44px] flex items-center border-b border-white/5"
          >
            {t.why}
          </a>
          <a
            href={`${landingPageHref}#solution`}
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-white/90 hover:text-[#5A0BFB] py-3 min-h-[44px] flex items-center border-b border-white/5"
          >
            {t.platform}
          </a>
          <a
            href={`${landingPageHref}#features`}
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-white/90 hover:text-[#5A0BFB] py-3 min-h-[44px] flex items-center border-b border-white/5"
          >
            {t.features}
          </a>
          <a
            href={`${landingPageHref}#faq`}
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-white/90 hover:text-[#5A0BFB] py-3 min-h-[44px] flex items-center border-b border-white/5"
          >
            {t.faq}
          </a>

          <Button
            asChild
            className="w-full h-12 mt-2 bg-gradient-to-br from-[#5A0BFB] to-[#7B2FFF] text-white font-bold"
          >
            <a href={`${landingPageHref}#waitlist`} onClick={() => setMobileMenuOpen(false)}>
              {t.joinPilot} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
            </a>
          </Button>
        </div>
      )}
    </header>
  );
}
