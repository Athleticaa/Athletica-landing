import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { copy, type Locale } from "@/i18n/translations";

export default function FAQSection({ locale }: { locale: Locale }) {
  const t = copy[locale].faq;
  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-20">
      <div className="text-center mb-12">
        <span className="text-xs font-bold text-[#5A0BFB] uppercase tracking-widest mb-2 block">
          {t.eyebrow}
        </span>
        <h2 className="font-['Cervino'] font-black text-3xl sm:text-5xl text-white mb-4 leading-tight">
          {t.title}
        </h2>
        <p className="text-[#8B8B9E] text-base max-w-xl mx-auto">{t.sub}</p>
      </div>

      <div className="glass-strong rounded-2xl p-6 sm:p-8">
        <Accordion type="single" collapsible className="w-full">
          {t.items.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-base sm:text-lg text-start">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
