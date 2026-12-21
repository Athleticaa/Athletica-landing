import {
  CheckCircle2,
  MessageCircle,
  FileSpreadsheet,
  LayoutDashboard,
  Users,
  Dumbbell,
  LineChart,
  Calendar,
  MessageSquare,
  BarChart3,
  ArrowRight,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import LeadForm from "@/components/LeadForm";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import { HeroCounter, ClosingSection } from "@/components/WaitlistCounter";
import MobileStickyCta from "@/components/MobileStickyCta";
import PricingSection from "@/components/PricingSection";
import { copy, localePath, type Locale } from "@/i18n/translations";

export default function LandingPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const switchHref = localePath(locale === "ar" ? "en" : "ar");
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white font-sans overflow-x-hidden relative">
      {/* Background glow Orbs */}
      <div className="hidden md:block fixed top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#5A0BFB] blur-[180px] opacity-[0.09] pointer-events-none z-0" />
      <div className="hidden md:block fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#7B3FFF] blur-[160px] opacity-[0.07] pointer-events-none z-0" />

      {/* Navigation */}
      <Navbar locale={locale} switchHref={switchHref} />

      <main className="relative z-10 pt-16">
        {/* ── 1. HERO SECTION ── */}
        <section id="home" className="relative pt-16 pb-20 lg:pt-28 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="flex flex-col gap-6 text-start">
              {/* Pilot Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5A0BFB]/10 border border-[#5A0BFB]/30 text-[#5A0BFB] text-xs font-semibold uppercase tracking-wider w-fit">
                <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
                {t.hero.badge}
              </div>

              {/* Main Headline */}
              <h1 className="font-['Cervino'] font-black text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight">
                {t.hero.h1Lead}{" "}
                <span className="statement-accent text-transparent bg-clip-text bg-gradient-to-r from-[#9D66FF] via-[#7B3FFF] to-[#5A0BFB]">
                  {t.hero.h1Accent}
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg text-[#8B8B9E] leading-relaxed max-w-xl">
                {t.hero.sub}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="h-14 px-8 text-base bg-gradient-to-br from-[#5A0BFB] to-[#7B2FFF] hover:from-[#4908D4] hover:to-[#6A28E5] text-white border-none shadow-[0_0_30px_rgba(90,11,251,0.4)] transition-all hover:scale-[1.02]"
                >
                  <a href="#waitlist">
                    {t.hero.ctaJoin} <ArrowRight className="ms-2 w-5 h-5 rtl:rotate-180" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="h-14 px-8 text-base"
                >
                  <a href="#solution">{t.hero.ctaHow}</a>
                </Button>
              </div>

              <HeroCounter locale={locale} />

              {/* Microcopy & Trust */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#8B8B9E] pt-1">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5A0BFB]" /> {t.hero.microFree}
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#5A0BFB]" /> {t.hero.microCard}
                </span>
              </div>
            </div>

            {/* Real app screens (owner-supplied 11 Dec 2026) */}
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none" dir="ltr">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#5A0BFB]/30 to-transparent rounded-3xl blur-3xl" />
              <div className="relative flex items-end justify-center gap-3 sm:gap-4">
                <img src="/images/app-exercises.webp" alt="Athletica exercise library" loading="lazy" className="w-[31%] rounded-[1.4rem] border border-white/10 shadow-2xl translate-y-4 rotate-[-2deg]" />
                <img src="/images/app-plan.webp" alt="Athletica workout plan" className="w-[34%] rounded-[1.6rem] border border-white/15 shadow-2xl z-10" />
                <img src="/images/app-nutrition.webp" alt="Athletica nutrition plan" loading="lazy" className="w-[31%] rounded-[1.4rem] border border-white/10 shadow-2xl translate-y-4 rotate-[2deg]" />
              </div>
            </div>
          </div>
        </section>

        {/* ── STATS STRIP ── */}
        <section className="border-y border-[#1E1E2E] bg-[#0A0A0F]/60 backdrop-blur-md py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
              {t.stats.map((stat, i) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className={`font-['Cervino'] font-black text-3xl sm:text-4xl ${i === 0 ? "text-[#5A0BFB]" : "text-white"}`}>
                    {stat.value}
                  </span>
                  <span className="text-xs text-[#8B8B9E]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 2. PROBLEM SECTION ── */}
        <section id="problem" className="bg-[#13131A] scroll-mt-20"><div className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2 block">
              {t.problem.eyebrow}
            </span>
            <h2 className="font-['Cervino'] font-black text-4xl sm:text-5xl text-white mb-6 leading-tight">
              {t.problem.title}
            </h2>
            <p className="text-[#8B8B9E] text-base sm:text-lg">
              {t.problem.sub}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: MessageCircle, iconCls: "text-red-400", bgCls: "bg-red-500/10 border-red-500/20" },
              { icon: FileSpreadsheet, iconCls: "text-amber-400", bgCls: "bg-amber-500/10 border-amber-500/20" },
              { icon: LayoutDashboard, iconCls: "text-orange-400", bgCls: "bg-orange-500/10 border-orange-500/20" },
            ].map((p, i) => (
              <Card
                key={t.problem.cards[i].title}
                className="bg-[#13131A] border-[#1E1E2E] hover:border-[#5A0BFB]/40 transition-all duration-300 group"
              >
                <CardContent className="p-8">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border ${p.bgCls}`}
                  >
                    <p.icon className={`w-6 h-6 ${p.iconCls}`} />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-[#5A0BFB] transition-colors">
                    {t.problem.cards[i].title}
                  </h3>
                  <p className="text-[#8B8B9E] text-sm leading-relaxed">{t.problem.cards[i].desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-base sm:text-lg text-[#8B8B9E] max-w-xl mx-auto">
            {t.problem.closingLead}{" "}
            <span className="statement-accent text-white">{t.problem.closingAccent}</span>
          </p>
        </div></section>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#5A0BFB]/30 to-transparent" />

        {/* ── 3. SOLUTION SECTION (BEFORE / AFTER) ── */}
        <section id="solution" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-[#5A0BFB] uppercase tracking-widest mb-2 block">
              {t.solution.eyebrow}
            </span>
            <h2 className="font-['Cervino'] font-black text-4xl sm:text-5xl text-white mb-4 leading-tight">
              {t.solution.title}
            </h2>
            <p className="text-[#8B8B9E] text-base sm:text-lg">
              {t.solution.sub}
            </p>
          </div>

          {/* Grid Before vs After */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Before Card */}
            <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-8">
              <div className="text-xs font-bold tracking-widest uppercase text-red-400 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                {t.solution.beforeTitle}
              </div>
              <div className="flex flex-col gap-4">
                {["💬", "📊", "📄", "📆"].map((icon, i) => {
                  const row = t.solution.before[i];
                  return (
                  <div
                    key={row.label}
                    className="flex items-center gap-3 p-3.5 bg-[#0A0A0F]/60 rounded-xl border border-[#1E1E2E] opacity-75"
                  >
                    <span className="text-xl">{icon}</span>
                    <div>
                      <div className="text-sm font-medium text-white/80 line-through decoration-red-400">
                        {row.label}
                      </div>
                      <div className="text-xs text-[#8B8B9E]">{row.sub}</div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* After Card */}
            <div className="glass-strong border border-[#5A0BFB]/40 rounded-2xl p-8 shadow-[0_0_40px_rgba(90,11,251,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#5A0BFB]/10 rounded-full blur-2xl pointer-events-none" />
              <div className="text-xs font-bold tracking-widest uppercase text-[#5A0BFB] mb-6 flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#5A0BFB]" />
                {t.solution.afterTitle}
              </div>
              <div className="flex flex-col gap-4">
                {[Users, Dumbbell, LineChart, Calendar].map((Icon, i) => {
                  const row = t.solution.after[i];
                  return (
                  <div
                    key={row.label}
                    className="flex items-center gap-3 p-3.5 bg-[#5A0BFB]/10 rounded-xl border border-[#5A0BFB]/25"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#5A0BFB]/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#9D66FF]" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-white">{row.label}</div>
                      <div className="text-xs text-[#8B8B9E]">{row.sub}</div>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-[#5A0BFB] shrink-0" />
                  </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. FEATURES GRID ── */}
        <section id="features" className="bg-[#13131A] scroll-mt-20"><div className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-[#5A0BFB] uppercase tracking-widest mb-2 block">
              {t.features.eyebrow}
            </span>
            <h2 className="font-['Cervino'] font-black text-4xl sm:text-5xl text-white mb-4 leading-tight">
              {t.features.title}
            </h2>
            <p className="text-[#8B8B9E] text-base sm:text-lg">
              {t.features.sub}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[Users, Dumbbell, LineChart, Calendar, MessageSquare, BarChart3].map((Icon, i) => {
              const f = t.features.cards[i];
              return (
              <Card
                key={f.title}
                className="bg-[#13131A] border-[#1E1E2E] hover:border-[#5A0BFB]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(90,11,251,0.15)] group"
              >
                <CardContent className="p-7">
                  <div className="w-12 h-12 rounded-xl bg-[#5A0BFB]/10 border border-[#5A0BFB]/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#5A0BFB]/20 transition-all">
                    <Icon className="w-6 h-6 text-[#5A0BFB]" />
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-white group-hover:text-[#5A0BFB] transition-colors">
                    {f.title}
                  </h3>
                  <p className="text-[#8B8B9E] text-sm leading-relaxed">{f.desc}</p>
                </CardContent>
              </Card>
              );
            })}
          </div>
        </div></section>

        {/* ── 5. PILOT PROGRAM BANNER ── */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden glass-strong border border-[#5A0BFB]/40 p-8 sm:p-14 text-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#5A0BFB] rounded-full blur-[180px] opacity-[0.16] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#5A0BFB]/20 border border-[#5A0BFB]/40 text-[#9D66FF] text-xs font-semibold uppercase tracking-wider mb-6">
                {t.pilot.badge}
              </span>

              <h2 className="font-['Cervino'] font-black text-4xl sm:text-5xl text-white mb-4 leading-tight">
                {t.pilot.title}
              </h2>
              <p className="text-base sm:text-lg text-white/80 mb-8 max-w-xl mx-auto">
                {t.pilot.sub}
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                {t.pilot.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5 text-start bg-white/5 border border-white/10 rounded-xl px-4 py-3 sm:max-w-[220px]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#5A0BFB] mt-0.5 shrink-0" />
                    <span className="text-xs text-white/90 leading-tight">{point}</span>
                  </div>
                ))}
              </div>

              <Button
                asChild
                size="lg"
                className="h-14 px-10 text-base bg-white text-[#0A0A0F] hover:bg-gray-100 font-bold border-none shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all hover:scale-105"
              >
                <a href="#waitlist">
                  {t.pilot.cta} <ArrowRight className="ms-2 w-5 h-5 rtl:rotate-180" />
                </a>
              </Button>
            </div>
          </div>
        </section>


        <PricingSection locale={locale} />

        {/* ── 5b. ABOUT / DEFINITIONAL (SEO + AI answer engines) ── */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-[#5A0BFB] uppercase tracking-widest mb-2 block">
              {t.about.eyebrow}
            </span>
            <h2 className="font-['Cervino'] font-black text-4xl sm:text-5xl text-white leading-tight">
              {t.about.title}
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            {t.about.blocks.map((block) => (
              <article
                key={block.heading}
                className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-7"
              >
                <h3 className="text-lg font-bold text-white mb-2">{block.heading}</h3>
                <p className="text-[#8B8B9E] text-sm sm:text-base leading-relaxed">{block.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── 6. WAITLIST FORM SECTION ── */}
        <LeadForm locale={locale} />

        {/* ── 7. FAQ SECTION ── */}
        <FAQSection locale={locale} />


        {/* Real app screens strip */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x" dir="ltr">
            {[
              { src: "/images/app-home.webp", alt: "Athletica coach dashboard" },
              { src: "/images/app-myplans.webp", alt: "Athletica plans" },
              { src: "/images/app-food-search.webp", alt: "Athletica Arabic food database" },
              { src: "/images/app-exercises.webp", alt: "Athletica exercise library" },
              { src: "/images/app-nutrition.webp", alt: "Athletica nutrition plan" },
            ].map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" className="w-44 sm:w-52 shrink-0 snap-center rounded-[1.4rem] border border-white/10 shadow-xl" />
            ))}
          </div>
        </section>

        {/* ── 8. CLOSING: giant live waitlist number ── */}
        <ClosingSection locale={locale} />
      </main>

      {/* Footer (extra bottom room so the mobile sticky CTA never covers it) */}
      <div className="pb-24 md:pb-0">
        <Footer locale={locale} />
      </div>

      <MobileStickyCta locale={locale} />
    </div>
  );
}
