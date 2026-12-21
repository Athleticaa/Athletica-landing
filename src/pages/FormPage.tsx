import Navbar from "@/components/Navbar";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";
import { localePath, type Locale } from "@/i18n/translations";

export default function FormPage({ locale }: { locale: Locale }) {
  const switchHref = `${localePath(locale === "ar" ? "en" : "ar")}/form`;
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col justify-between">
      <Navbar locale={locale} switchHref={switchHref} />
      <main className="pt-24 pb-12 flex-1">
        <LeadForm locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
