import { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import LandingPage from "@/pages/LandingPage";
import FormPage from "@/pages/FormPage";
import NotFoundPage from "@/pages/NotFoundPage";
import DeleteAccountPage from "@/pages/DeleteAccountPage";
import { Analytics } from "@vercel/analytics/react";
import { useLocaleSeo } from "@/i18n/seo";
import type { Locale } from "@/i18n/translations";

// Routing / locale decision (11 Dec 2026):
// - /ar = Arabic (RTL), /en = English (LTR), both fully indexable with
//   canonical + hreflang (ar / en / x-default -> /ar).
// - / renders the Arabic experience (Egypt/MENA is the primary market)
//   with canonical pointing at /ar, so / and /ar do not compete.
// - A stored language choice is honoured on / only: a returning visitor
//   who picked English is sent to /en. Crawlers have no stored choice
//   and always see the Arabic default. /ar and /en never redirect.
// - /form kept for old links (Arabic), plus /ar/form and /en/form.

function LocaleLanding({ locale }: { locale: Locale }) {
  useLocaleSeo(locale, "");
  return <LandingPage locale={locale} />;
}

function LocaleForm({ locale }: { locale: Locale }) {
  useLocaleSeo(locale, "/form");
  return <FormPage locale={locale} />;
}

function RootLanding() {
  const [, navigate] = useLocation();
  useEffect(() => {
    if (localStorage.getItem("athletica-lang") === "en") {
      navigate("/en", { replace: true });
    }
  }, [navigate]);
  return <LocaleLanding locale="ar" />;
}

export default function App() {
  const [location] = useLocation();
  const notFoundLocale: Locale = location.startsWith("/en") ? "en" : "ar";

  return (
    <>
      {/* Intro animation removed 11 Dec 2026: on mobile Safari it left a
          black screen and delayed first paint. Mobile-first = content now. */}
      <Switch>
        <Route path="/" component={RootLanding} />
        <Route path="/ar">{() => <LocaleLanding locale="ar" />}</Route>
        <Route path="/en">{() => <LocaleLanding locale="en" />}</Route>
        <Route path="/form">{() => <LocaleForm locale="ar" />}</Route>
        <Route path="/ar/form">{() => <LocaleForm locale="ar" />}</Route>
        <Route path="/en/form">{() => <LocaleForm locale="en" />}</Route>
        <Route path="/delete-account" component={DeleteAccountPage} />
        <Route>{() => <NotFoundPage locale={notFoundLocale} />}</Route>
      </Switch>
      <Analytics />
    </>
  );
}
