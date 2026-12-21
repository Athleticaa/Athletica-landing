import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy, type Locale } from "@/i18n/translations";

/**
 * Counters from GET /api/stats (aggregates only, no PII), owner
 * decisions 21 Dec 2026: founding seats remaining = 60 minus founding
 * registrations on the landing (founding offer: landing registrants
 * only); interested total = landing registrants + Ahmed's
 * interested/converted coaches (27), with the method written under the
 * counter. On any failure the numbers hide; countdown is date-based.
 */
export interface RegistrationStats {
  foundingTotal: number;
  foundingTaken: number;
  foundingRemaining: number;
  waitlistCount: number;
  landingCount: number;
  ahmedInterestedConverted: number;
  interestedTotal: number;
  totalCount: number;
}

let cached: RegistrationStats | null | undefined;
let inflight: Promise<RegistrationStats | null> | null = null;

function fetchStats(): Promise<RegistrationStats | null> {
  if (cached !== undefined) return Promise.resolve(cached);
  if (!inflight) {
    inflight = fetch("/api/stats", { headers: { Accept: "application/json" } })
      .then(async (res) => {
        if (!res.ok) return null;
        const d = await res.json().catch(() => null);
        if (!d || typeof d.foundingRemaining !== "number") return null;
        return d as RegistrationStats;
      })
      .catch(() => null)
      .then((stats) => {
        cached = stats;
        return stats;
      });
  }
  return inflight;
}

export function useRegistrationStats(): RegistrationStats | null {
  const [stats, setStats] = useState<RegistrationStats | null>(cached ?? null);
  useEffect(() => {
    let alive = true;
    fetchStats().then((s) => {
      if (alive) setStats(s);
    });
    return () => {
      alive = false;
    };
  }, []);
  return stats;
}

/** Founding doors close 14 Jan 2027 midnight Cairo (UTC+2, no DST).
 * Announce 7 Jan, founding starts 10 Jan 2027 (owner, 21 Dec 2026). */
export const FOUNDING_CLOSE_UTC = Date.UTC(2027, 0, 14, 22, 0, 0);

export function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, FOUNDING_CLOSE_UTC - now);
  return {
    closed: diff === 0,
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

export function LivePill({ locale }: { locale: Locale }) {
  const t = copy[locale].counter;
  return (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-300 text-xs font-bold">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
      </span>
      {t.live}
    </span>
  );
}

export function HeroCounter({ locale }: { locale: Locale }) {
  const t = copy[locale].founding;
  const stats = useRegistrationStats();
  const cd = useCountdown();
  return (
    <div className="flex flex-col gap-2 pt-1" aria-live="polite">
      <div className="flex flex-wrap items-center gap-3">
        <LivePill locale={locale} />
        {stats && (
          <span className="text-sm font-semibold text-white/90">
            {stats.foundingRemaining > 0 ? t.seatsLeft(stats.foundingRemaining) : t.seatsGone}
            {stats.interestedTotal > 0 && ` · ${t.waitlistCount(stats.interestedTotal)}`}
          </span>
        )}
      </div>
      {stats && (
        <p className="text-[11px] leading-relaxed text-[#8B8B9E] max-w-md">
          {t.counterMethod(stats.landingCount, stats.ahmedInterestedConverted)}
        </p>
      )}
      <p className="text-xs text-[#8B8B9E]">
        {cd.closed
          ? t.closed
          : `${t.closesIn}: ${cd.days} ${t.days} · ${cd.hours} ${t.hours} · ${cd.minutes} ${t.minutes} · ${cd.seconds} ${t.seconds}`}
      </p>
    </div>
  );
}

function DitherBand({ className = "" }: { className?: string }) {
  const cols = 72;
  const rows = 14;
  const dots: { cx: number; cy: number; r: number; o: number }[] = [];
  let seed = 42;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const peak =
        0.55 +
        0.45 * Math.sin((x / cols) * Math.PI * 3.1 + 0.6) *
          Math.sin((x / cols) * Math.PI * 1.3);
      const density = (y / rows) * peak;
      if (rand() < density) {
        dots.push({
          cx: (x + 0.5) * (720 / cols),
          cy: (y + 0.5) * (140 / rows),
          r: 1.1 + (y / rows) * 2.4,
          o: 0.25 + (y / rows) * 0.75,
        });
      }
    }
  }
  return (
    <svg className={className} viewBox="0 0 720 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} fill="#9D66FF" opacity={d.o} />
      ))}
    </svg>
  );
}

export function ClosingSection({ locale }: { locale: Locale }) {
  const t = copy[locale].counter;
  const f = copy[locale].founding;
  const stats = useRegistrationStats();
  const cd = useCountdown();
  return (
    <section id="closing" className="relative overflow-hidden bg-[#5A0BFB] text-white scroll-mt-20">
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-10 max-w-7xl mx-auto text-center">
        {stats ? (
          <>
            <div className="flex justify-center mb-6"><LivePill locale={locale} /></div>
            <p className="text-sm sm:text-base font-bold text-white/70 mb-2">
              {stats.foundingRemaining > 0 ? f.seatsLeft(stats.foundingRemaining) : f.seatsGone}
            </p>
            <p dir="ltr" className="font-['Cervino'] font-black leading-[0.9] tracking-tight text-[clamp(6rem,32vw,20rem)]">
              {stats.foundingRemaining.toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}
            </p>
            {stats.interestedTotal > 0 && (
              <p className="text-sm font-semibold text-white/85 mt-2">{f.waitlistCount(stats.interestedTotal)}</p>
            )}
            <p className="text-xs leading-relaxed text-white/70 mt-2 max-w-xl mx-auto">
              {f.counterMethod(stats.landingCount, stats.ahmedInterestedConverted)}
            </p>
          </>
        ) : (
          <>
            <h2 className="font-['Cervino'] font-black text-4xl sm:text-6xl leading-[1.05] max-w-3xl mx-auto mb-5">{t.foundingTitle}</h2>
            <p className="text-base sm:text-lg text-white/85 max-w-xl mx-auto mb-2">{t.foundingBody}</p>
          </>
        )}
        <p className="text-sm font-bold text-white/80 mt-6">
          {cd.closed ? f.closed : `${f.closesIn}: ${cd.days} ${f.days} · ${cd.hours} ${f.hours} · ${cd.minutes} ${f.minutes} · ${cd.seconds} ${f.seconds}`}
        </p>
        <p className="font-['Cervino'] font-black text-2xl sm:text-4xl leading-tight mt-8 mb-8">
          {t.closingLineLead} <span className="statement-accent">{t.closingLineAccent}</span>
        </p>
        <Button asChild size="lg" className="h-14 px-10 text-base bg-white text-[#0A0A0F] hover:bg-gray-100 font-bold border-none shadow-[0_0_30px_rgba(255,255,255,0.25)] transition-transform hover:scale-[1.03]">
          <a href="#waitlist">{t.cta} <ArrowRight className="ms-2 w-5 h-5 rtl:rotate-180" /></a>
        </Button>
      </div>
      <div className="relative">
        <DitherBand className="block w-full h-24 sm:h-36" />
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-b from-transparent to-[#0A0A0F]" />
      </div>
    </section>
  );
}
