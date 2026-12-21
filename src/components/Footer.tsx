import { copy, type Locale } from "@/i18n/translations";

export default function Footer({ locale = "en", landingPageHref = "" }: { locale?: Locale; landingPageHref?: string }) {
  const t = copy[locale].footer;
  return (
    <footer className="border-t border-[#1E1E2E] bg-[#0A0A0F] pt-14 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand Info */}
          <div className="col-span-2 md:col-span-1">
            <a href={`${landingPageHref}#home`} className="flex items-center gap-2 mb-4">
              <img
                src="/images/athletica.svg"
                alt={t.logoAlt}
                className="h-6 w-auto filter drop-shadow-[0_0_10px_rgba(90,11,251,0.5)]"
              />
              <span className="font-['Cervino'] font-black text-lg tracking-[0.14em] text-white">
                ATHLETICA
              </span>
            </a>
            <p className="text-[#8B8B9E] text-xs leading-relaxed mb-4 max-w-[220px]">
              {t.tagline}
            </p>
            <a
              href="mailto:hello@athleticaapp.com"
              className="text-xs text-[#8B8B9E] hover:text-[#5A0BFB] transition-colors"
            >
              hello@athleticaapp.com
            </a>
          </div>

          {/* Col 2: Product */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">
              {t.product}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href={`${landingPageHref}#features`} className="text-[#8B8B9E] hover:text-white transition-colors">
                  {t.features}
                </a>
              </li>
              <li>
                <a href={`${landingPageHref}#solution`} className="text-[#8B8B9E] hover:text-white transition-colors">
                  {t.beforeAfter}
                </a>
              </li>
              <li>
                <a href={`${landingPageHref}#waitlist`} className="text-[#8B8B9E] hover:text-white transition-colors">
                  {t.pilotProgram}
                </a>
              </li>
              <li>
                <a href={`${landingPageHref}#pricing`} className="text-[#8B8B9E] hover:text-white transition-colors">
                  {t.faq === "FAQ" ? "Pricing" : "الأسعار"}
                </a>
              </li>
              <li>
                <a href={`${landingPageHref}#faq`} className="text-[#8B8B9E] hover:text-white transition-colors">
                  {t.faq}
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="text-[#8B8B9E] hover:text-white transition-colors">
                  {t.privacyPolicy}
                </a>
              </li>
              <li>
                <a href="/delete-account" className="text-[#8B8B9E] hover:text-white transition-colors">
                  {t.deleteAccount}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">
              {t.regions}
            </h4>
            <ul className="space-y-2 text-xs text-[#8B8B9E]">
              {t.regionList.map((region) => (
                <li key={region}>{region}</li>
              ))}
            </ul>
          </div>

          {/* Col 4: Social */}
          <div>
            <h4 className="font-bold text-white text-xs uppercase tracking-wider mb-4">
              {t.connect}
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://www.instagram.com/athleticaapp_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B8B9E] hover:text-[#5A0BFB] transition-colors"
                >
                  Instagram @athleticaapp_
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@athleticaapp_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B8B9E] hover:text-[#5A0BFB] transition-colors"
                >
                  TikTok @athleticaapp_
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201203546101"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8B8B9E] hover:text-[#5A0BFB] transition-colors"
                >
                  {t.whatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1E1E2E] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8B8B9E] text-xs">
            {t.rights(new Date().getFullYear())}
          </p>
          <a
            href="https://www.athleticaapp.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#8B8B9E] hover:text-[#5A0BFB] transition-colors"
          >
            athleticaapp.com
          </a>
        </div>
      </div>
    </footer>
  );
}
