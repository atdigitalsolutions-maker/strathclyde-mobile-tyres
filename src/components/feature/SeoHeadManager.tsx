import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://www.strathclydemobiletyres.co.uk").replace(
  /\/+$/,
  ""
);

const HOME = {
  title:
    "Strathclyde Mobile Tyres Glasgow | Mobile Tyre Fitting & 24/7 Emergency Service",
  description:
    "Strathclyde Mobile Tyres provides professional mobile tyre fitting across Glasgow, Paisley, Paisley, Paisley and Strathclyde & Lanarkshire. 24/7 emergency service, same-day fitting at your home, office or roadside. Fully insured. Call 0141 673 0420.",
  keywords:
    "mobile tyre fitting Glasgow, Glasgow mobile tyres, tyre fitting at home Glasgow, emergency tyre fitting Glasgow, 24 hour tyre fitting Glasgow, mobile tyre fitting Lanarkshire, puncture repair Glasgow, mobile tyre fitting Paisley, mobile tyre fitting Paisley",
};

interface SeoData {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogType: string;
  image?: string;
}

async function resolveSeo(pathname: string): Promise<SeoData> {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");

  if (path === "/") {
    return { ...HOME, canonical: `${SITE_URL}/`, ogType: "website" };
  }

  if (path === "/articles") {
    return {
      title: "Mobile Tyre Fitting Articles & Guides | Strathclyde Mobile Tyres",
      description:
        "Expert guides, tips, and local tyre fitting information from Strathclyde Mobile Tyres. 60+ articles covering mobile tyre fitting across the UK.",
      keywords:
        "mobile tyre fitting articles, tyre guides, tyre tips UK, tyre safety, mobile tyre fitting advice",
      canonical: `${SITE_URL}/articles`,
      ogType: "website",
    };
  }

  const articleMatch = path.match(/^\/articles\/([^/]+)$/);
  if (articleMatch) {
    const { articles } = await import("@/mocks/articles");
    const article = articles.find((a) => a.slug === articleMatch[1]);
    if (article) {
      return {
        title: `${article.title} | Strathclyde Mobile Tyres`,
        description: article.metaDescription,
        keywords: article.keywords.join(", "),
        canonical: `${SITE_URL}/articles/${article.slug}`,
        ogType: "article",
        image: article.image,
      };
    }
  }

  if (path === "/areas") {
    return {
      title: "Mobile Tyre Fitting Coverage Areas | Strathclyde Mobile Tyres",
      description:
        "Discover all areas covered by Strathclyde Mobile Tyres across Glasgow and Strathclyde & Lanarkshire. Mobile tyre fitting at your home, office or roadside across 12 locations.",
      keywords:
        "mobile tyre fitting areas, Glasgow tyre coverage, mobile tyre fitting Strathclyde & Lanarkshire, tyre fitting Paisley, tyre fitting Paisley",
      canonical: `${SITE_URL}/areas`,
      ogType: "website",
    };
  }

  const areaMatch = path.match(/^\/areas\/([^/]+)$/);
  if (areaMatch) {
    const { areas } = await import("@/mocks/areas");
    const area = areas.find((a) => a.slug === areaMatch[1]);
    if (area) {
      return {
        title: area.metaTitle,
        description: area.metaDescription,
        keywords: area.keywords.join(", "),
        canonical: `${SITE_URL}/areas/${area.slug}`,
        ogType: "website",
        image: area.image,
      };
    }
  }

  if (path === "/locations") {
    return {
      title: "Our Glasgow Depot | Strathclyde Mobile Tyres",
      description:
        "Visit Strathclyde Mobile Tyres at our Glasgow depot on 24/7 Mobile Service  -  Glasgow & Strathclyde. Fully stocked with premium and budget tyre brands. Emergency same-day fitting available.",
      keywords:
        "tyre fitting Glasgow depot, tyre shop Glasgow, Strathclyde Mobile Tyres location, Glasgow tyre centre",
      canonical: `${SITE_URL}/locations`,
      ogType: "website",
    };
  }

  if (path === "/contact") {
    return {
      title: "Contact Strathclyde Mobile Tyres | Glasgow Mobile Tyre Fitting",
      description:
        "Contact Strathclyde Mobile Tyres for mobile tyre fitting in Glasgow. Call 0141 673 0420 for quotes, bookings and 24/7 emergency service across Strathclyde & Lanarkshire.",
      keywords:
        "contact Strathclyde Mobile Tyres, mobile tyre fitting Glasgow contact, tyre fitting quote Glasgow",
      canonical: `${SITE_URL}/contact`,
      ogType: "website",
    };
  }

  return { ...HOME, canonical: `${SITE_URL}/`, ogType: "website" };
}

function upsertMeta(selector: string, attributes: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(selector: string) {
  const el = document.head.querySelector<HTMLMetaElement>(selector);
  if (el) el.remove();
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function SeoHeadManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    let cancelled = false;

    resolveSeo(pathname).then((seo) => {
      if (cancelled) return;

      document.title = seo.title;
      upsertCanonical(seo.canonical);

      upsertMeta('meta[name="description"]', { name: "description" }, seo.description);
      upsertMeta('meta[name="keywords"]', { name: "keywords" }, seo.keywords);

      upsertMeta('meta[property="og:title"]', { property: "og:title" }, seo.title);
      upsertMeta('meta[property="og:description"]', { property: "og:description" }, seo.description);
      upsertMeta('meta[property="og:type"]', { property: "og:type" }, seo.ogType);
      upsertMeta('meta[property="og:url"]', { property: "og:url" }, seo.canonical);

      upsertMeta('meta[name="twitter:card"]', { name: "twitter:card" }, "summary_large_image");
      upsertMeta('meta[name="twitter:title"]', { name: "twitter:title" }, seo.title);
      upsertMeta(
        'meta[name="twitter:description"]',
        { name: "twitter:description" },
        seo.description
      );

      if (seo.image) {
        upsertMeta('meta[property="og:image"]', { property: "og:image" }, seo.image);
        upsertMeta('meta[name="twitter:image"]', { name: "twitter:image" }, seo.image);
      } else {
        removeMeta('meta[property="og:image"]');
        removeMeta('meta[name="twitter:image"]');
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}