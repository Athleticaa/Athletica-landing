import { useEffect } from "react";
import { copy, localePath, SITE_URL, type Locale } from "./translations";

// Per-locale <head> management for the SPA shell. The static index.html
// ships Arabic-first defaults (root = Arabic experience) so crawlers that
// do not run JS still see correct Arabic meta + structured data; this hook
// rewrites everything per route once React mounts.

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    const [key, val] = selector.match(/\[(.+?)="(.+?)"\]/)!.slice(1);
    el.setAttribute(key, val);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setLink(rel: string, hreflang: string | null, href: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function structuredData(locale: Locale) {
  const t = copy[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Athletica",
        url: SITE_URL,
        logo: `${SITE_URL}/images/athletica.svg`,
        email: "hello@athleticaapp.com",
        sameAs: ["https://www.instagram.com/athleticaapp_"],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "Athletica",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        inLanguage: locale,
        description: t.meta.description,
        publisher: { "@id": `${SITE_URL}/#organization` },
        // No offers/pricing: pricing is an unconfirmed owner decision.
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}${localePath(locale)}#faq`,
        inLanguage: locale,
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function useLocaleSeo(locale: Locale, path: "" | "/form") {
  useEffect(() => {
    const t = copy[locale];
    const canonical = `${SITE_URL}${localePath(locale)}${path}`;

    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.title = t.meta.title;

    setMeta('meta[name="title"]', "content", t.meta.title);
    setMeta('meta[name="description"]', "content", t.meta.description);
    setMeta('meta[name="keywords"]', "content", t.meta.keywords);
    setMeta('meta[property="og:url"]', "content", canonical);
    setMeta('meta[property="og:title"]', "content", t.meta.title);
    setMeta('meta[property="og:description"]', "content", t.meta.ogDescription);
    setMeta('meta[property="og:locale"]', "content", locale === "ar" ? "ar_EG" : "en_US");
    setMeta(
      'meta[property="og:locale:alternate"]',
      "content",
      locale === "ar" ? "en_US" : "ar_EG"
    );
    setMeta('meta[property="twitter:url"]', "content", canonical);
    setMeta('meta[property="twitter:title"]', "content", t.meta.title);
    setMeta('meta[property="twitter:description"]', "content", t.meta.ogDescription);

    setLink("canonical", null, canonical);
    setLink("alternate", "ar", `${SITE_URL}/ar${path}`);
    setLink("alternate", "en", `${SITE_URL}/en${path}`);
    // x-default = Arabic: Egypt/MENA is the primary market.
    setLink("alternate", "x-default", `${SITE_URL}/ar${path}`);

    let script = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"][data-athletica]'
    );
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.athletica = "true";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData(locale));
  }, [locale, path]);
}
