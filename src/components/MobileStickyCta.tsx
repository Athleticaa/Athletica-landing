import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { copy, type Locale } from "@/i18n/translations";

/**
 * Thumb-reach Join CTA pinned to the bottom on phones (mobile-first:
 * most traffic opens this page from a phone). Hidden on md+ (header CTA
 * covers desktop) and while the waitlist form itself is on screen, so
 * it never covers the form it points to. Safe-area padded for notched
 * phones.
 */
export default function MobileStickyCta({ locale }: { locale: Locale }) {
  const t = copy[locale].stickyCta;
  const [formVisible, setFormVisible] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const form = document.getElementById("waitlist");
    if (!form || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setFormVisible(entries[0]?.isIntersecting ?? false),
      { threshold: 0.12 }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, []);

  const visible = pastHero && !formVisible;

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
      aria-hidden={!visible}
    >
      <div
        className="bg-[#0A0A0F]/92 backdrop-blur-md border-t border-[#1E1E2E] px-4 pt-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href="#waitlist"
          tabIndex={visible ? 0 : -1}
          className="flex items-center justify-center gap-2 w-full min-h-[52px] rounded-xl bg-[#5A0BFB] text-white font-bold text-base shadow-[0_0_25px_rgba(90,11,251,0.45)] active:scale-[0.99] transition-transform"
        >
          {t.join}
          <ArrowRight className="w-5 h-5 rtl:rotate-180" />
        </a>
        <p className="text-center text-[11px] text-[#8B8B9E] mt-1.5">{t.note}</p>
      </div>
    </div>
  );
}
