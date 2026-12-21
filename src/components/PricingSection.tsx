import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { copy, type Locale } from "@/i18n/translations";

export default function PricingSection({ locale }: { locale: Locale }) {
  const t = copy[locale].pricing;
  return (
    <section id="pricing" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <span className="text-xs font-bold text-[#5A0BFB] uppercase tracking-widest mb-2 block">{t.eyebrow}</span>
        <h2 className="font-['Cervino'] font-black text-4xl sm:text-5xl text-white mb-4 leading-tight">{t.title}</h2>
        <p className="text-[#8B8B9E] text-base sm:text-lg">{t.sub}</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {t.plans.map((plan, i) => (
          <Card key={plan.name} className={i === 1 ? "bg-[#13131A] border-[#5A0BFB]/60 shadow-[0_0_40px_rgba(90,11,251,0.2)]" : "bg-[#13131A] border-[#1E1E2E]"}>
            <CardContent className="p-8 text-center flex flex-col gap-3">
              <h3 className="font-['Cervino'] font-black text-2xl text-white">{plan.name}</h3>
              <p className="text-white">
                <span className="font-['Cervino'] font-black text-5xl">{plan.price.toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}</span>{" "}
                <span className="text-[#8B8B9E] text-sm">{t.perMonth}</span>
              </p>
              <p className="flex items-center justify-center gap-1.5 text-sm text-white/85">
                <CheckCircle2 className="w-4 h-4 text-[#5A0BFB]" /> {t.clients(plan.clients)}
              </p>
              <p className="text-sm font-semibold text-[#9D66FF]">{t.foundingYear(plan.foundingAnnual)}</p>
              <Button asChild size="lg" className="h-12 mt-3 font-bold bg-gradient-to-br from-[#5A0BFB] to-[#7B2FFF] hover:from-[#4908D4] hover:to-[#6A28E5] text-white border-none">
                <a href="#waitlist">{t.cta} <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" /></a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="text-center text-sm text-[#8B8B9E] max-w-2xl mx-auto mt-10">{t.note}</p>
    </section>
  );
}
