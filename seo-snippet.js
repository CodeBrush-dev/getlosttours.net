// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.getlosttours.net",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.getlosttours.net/","title_tag":"Big Bend National Park Tours & Private Desert Tours | Get Lost Tours","meta_description":"Private Big Bend desert tours from Terlingua, Texas. Explore Big Bend National Park with customized off-road, hiking, sunrise, and sunset tours just for you."},{"page_url":"https://www.getlosttours.net/tours","title_tag":"Big Bend Desert Tours & Terlingua Tours | Get Lost Tours","meta_description":"Explore Big Bend and Terlingua with private desert tours, jeep-style off-road adventures, hiking, and custom Southwest Texas tours tailored to your interests."},{"page_url":"https://www.getlosttours.net/the-desert-ride","title_tag":"Off-Road Adventure Texas Desert Tours | Get Lost Tours","meta_description":"Take a private desert ride in Southwest Texas. Explore Big Bend desert landscapes, geology, and flora on an off-road adventure near Terlingua, Texas."},{"page_url":"https://www.getlosttours.net/the-og-x-perience","title_tag":"Private Desert Tours & Off-Grid Adventure | Get Lost Tours","meta_description":"Experience off-grid living and private desert tours in Southwest Texas. Learn eco-friendly skills and enjoy an off-road adventure near Big Bend and Terlingua."},{"page_url":"https://www.getlosttours.net/big-bend-national-park","title_tag":"Big Bend National Park Tours & Hiking | Get Lost Tours","meta_description":"Guided Big Bend National Park tours with sightseeing, short hiking, wildlife viewing, and off-road exploration. Explore Big Bend with a knowledgeable local guide."},{"page_url":"https://www.getlosttours.net/the-double-day","title_tag":"Two-Day Big Bend National Park Tours & Hiking | Get Lost Tours","meta_description":"Maximize your Big Bend adventure with a two-day private tour. Enjoy hiking, off-road exploring, and iconic Southwest Texas desert views in and around the park."},{"page_url":"https://www.getlosttours.net/sunrise-sunset-tours","title_tag":"Sunset Tours Terlingua & Sunrise Tours Texas | Get Lost Tours","meta_description":"Book private sunrise and sunset tours in the Texas desert near Terlingua. Capture stunning photos, relax with your favorite drink, and explore Big Bend views."},{"page_url":"https://www.getlosttours.net/speciality-custom-tours","title_tag":"Personalized Desert Tours in Big Bend Texas | Get Lost Tours","meta_description":"Custom private desert tours in Big Bend and Terlingua, Texas. Tailored experiences for families, special needs, photography, geology, and Southwest Texas tours."},{"page_url":"https://www.getlosttours.net/rvcommunity","title_tag":"Terlingua Texas RV Stays & Big Bend Desert Tours | Get Lost Tours","meta_description":"Stay near Big Bend in Terlingua, Texas with self-contained RVs and add a private desert tour. Explore Big Bend National Park and Southwest Texas your way."}],"keywords":["Big Bend National Park Tours","Private Desert Tours","Terlingua Tours","Jeep Tours","Big Bend Desert Tours","Hiking","Sunset Tours Terlingua","Sunrise Tours Texas","Hummer Tours","Explore Big Bend","Personalized Desert Tours in Big Bend Texas","Southwest Texas Tours","Off-Road Adventure Texas","Terlingua Texas"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "TouristInformationCenter",
  "@id": "https://www.getlosttours.net/#organization",
  "name": "Get Lost Tours",
  "url": "https://www.getlosttours.net/",
  "description": "Private desert tours in Big Bend National Park and the Big Bend & Terlingua, TX area. Personalized off-road, hiking, sunrise & sunset, and specialty tours with a local guide.",
  "slogan": "On Purpose... For a Purpose",
  "image": "https://www.getlosttours.net/quality_auto/Get%20Lost%20Tours%20Logo%20NEW-1.png",
  "logo": "https://www.getlosttours.net/quality_auto/Get%20Lost%20Tours%20Logo%20NEW-1.png",
  "email": "mailto:clt@getlosttours.net",
  "telephone": [
    "+1-432-371-3301",
    "+1-432-294-1580"
  ],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2234 Warzone Ave (Terlingua Ranch)",
    "addressLocality": "Terlingua",
    "addressRegion": "TX",
    "postalCode": "79852",
    "addressCountry": "US"
  },
  "sameAs": [
    "https://www.instagram.com/getlosttours101",
    "https://www.facebook.com",
    "https://www.youtube.com",
    "https://www.tiktok.com"
  ],
  "areaServed": [
    {
      "@type": "Place",
      "name": "Big Bend National Park"
    },
    {
      "@type": "Place",
      "name": "Terlingua, Texas"
    },
    {
      "@type": "Place",
      "name": "Big Bend area, Texas"
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "The Desert Ride!",
      "url": "https://www.getlosttours.net/the-desert-ride",
      "description": "Off-road adventure beyond the pavement with a guide, exploring desert landscapes, geology, flora, and fauna of Southwest Texas.",
      "price": "105",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "The OG (Off-Grid) X-perience",
      "url": "https://www.getlosttours.net/the-og-x-perience",
      "description": "Off-grid living and eco-friendly simplicity experience with off-road adventure through the Texas desert.",
      "price": "115",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "Big Bend National Park Tour",
      "url": "https://www.getlosttours.net/big-bend-national-park",
      "description": "Guided tour of Big Bend National Park with off-road exploration, sightseeing, and short hikes.",
      "price": "126",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "The Double Day",
      "url": "https://www.getlosttours.net/the-double-day",
      "description": "Two-day Big Bend National Park experience with hiking, sightseeing, and off-road exploration.",
      "price": "120",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "Sunrise & Sunset Tours",
      "url": "https://www.getlosttours.net/sunrise-sunset-tours",
      "description": "Private sunrise and sunset tours in the Texas desert with scenic views and photography opportunities.",
      "price": "325",
      "priceCurrency": "USD"
    },
    {
      "@type": "Offer",
      "name": "Specialty Tours",
      "url": "https://www.getlosttours.net/speciality-custom-tours",
      "description": "Fully custom and private desert experiences tailored to unique circumstances and group needs."
    }
  ],
  "review": {
    "@type": "Review",
    "author": {
      "@type": "Person",
      "name": "JJ Delbergue"
    },
    "reviewBody": "Don\u2019t pass this one guys. Chris will make your experience with Big Bend one you won\u2019t forget. Kind, funny and very knowledgeable he will leave you wanting a second visit!",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": "5",
      "bestRating": "5",
      "worstRating": "1"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": 1
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
