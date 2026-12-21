import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy, localePath, type Locale } from "@/i18n/translations";

export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = copy[locale].notFound;
  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col items-center justify-center p-4 text-center">
      <h1 className="font-['Cervino'] font-black text-6xl sm:text-8xl text-[#5A0BFB] mb-4">
        404
      </h1>
      <h2 className="text-2xl font-bold mb-2">{t.title}</h2>
      <p className="text-[#8B8B9E] text-sm max-w-sm mb-6">
        {t.body}
      </p>
      <Button asChild variant="secondary">
        <a href={localePath(locale)}>
          <ArrowLeft className="me-2 w-4 h-4 rtl:rotate-180" /> {t.home}
        </a>
      </Button>
    </div>
  );
}
