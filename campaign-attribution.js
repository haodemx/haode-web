(function attachHaodeCampaign(global) {
  const STORAGE_KEY = "haode-campaign-attribution-v1";
  const LEGACY_APP_STORAGE_KEY = "haode-attribution";
  const MAX_ATTRIBUTION_AGE_MS = 30 * 24 * 60 * 60 * 1000;
  const QUOTE_KEY = "haode-quote-entry-v1";
  const contactTrackedEvents = new WeakSet();

  function normalizeToken(value, fallback = "") {
    const raw = String(value || "").trim();
    const compactPhone = raw.replace(/[()+.\s-]/g, "");
    if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(raw) || /^\d{10,15}$/.test(compactPhone)) {
      return fallback;
    }
    const normalized = raw
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .slice(0, 80);
    return normalized || fallback;
  }

  function hasAnalyticsConsent() {
    return global.HaodePrivacy?.getConsent?.().analytics === true;
  }

  function clearStoredAttribution() {
    for (const storage of [global.sessionStorage, global.localStorage]) {
      try {
        storage.removeItem(STORAGE_KEY);
        storage.removeItem(QUOTE_KEY);
        storage.removeItem(LEGACY_APP_STORAGE_KEY);
      } catch {
        // Privacy cleanup must remain safe in restricted browser contexts.
      }
    }
  }

  function readStored() {
    if (!hasAnalyticsConsent()) return {};
    for (const storage of [global.sessionStorage, global.localStorage]) {
      try {
        const stored = JSON.parse(storage.getItem(STORAGE_KEY) || "{}");
        const capturedAt = Number(stored.capturedAt || 0);
        const hasAttribution = ["source", "medium", "campaign", "content", "term"]
          .some((key) => Boolean(stored[key]));
        if (hasAttribution && (!capturedAt || Date.now() - capturedAt <= MAX_ATTRIBUTION_AGE_MS)) {
          return stored;
        }
      } catch {
        // Storage may be unavailable in private browsing or restricted contexts.
      }
    }
    return {};
  }

  function storeAttribution(attribution) {
    if (!hasAnalyticsConsent()) return;
    for (const storage of [global.sessionStorage, global.localStorage]) {
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(attribution));
      } catch {
        // Attribution must never block browsing or checkout.
      }
    }
  }

  function referrerAttribution() {
    try {
      const host = global.document.referrer ? new URL(global.document.referrer).hostname.toLowerCase() : "";
      const referrerHost = host.replace(/^www\./, "").slice(0, 160);
      if (!host || host === new URL(global.location.origin).hostname) {
        return { source: "direct", medium: "none", referrerHost: "" };
      }
      if (/(^|\.)(chatgpt\.com|chat\.openai\.com)$/i.test(host)) return { source: "chatgpt", medium: "ai_referral", referrerHost };
      if (/(^|\.)perplexity\.ai$/i.test(host)) return { source: "perplexity", medium: "ai_referral", referrerHost };
      if (/(^|\.)gemini\.google\.com$/i.test(host)) return { source: "gemini", medium: "ai_referral", referrerHost };
      if (/(^|\.)copilot\.microsoft\.com$/i.test(host)) return { source: "copilot", medium: "ai_referral", referrerHost };
      if (/(^|\.)claude\.ai$/i.test(host)) return { source: "claude", medium: "ai_referral", referrerHost };
      if (/google\./i.test(host)) return { source: "google", medium: "organic_search", referrerHost };
      if (/(^|\.)bing\.com$/i.test(host)) return { source: "bing", medium: "organic_search", referrerHost };
      if (/instagram/i.test(host)) return { source: "instagram", medium: "organic_social", referrerHost };
      if (/facebook|fb\.com/i.test(host)) return { source: "facebook", medium: "organic_social", referrerHost };
      if (/tiktok/i.test(host)) return { source: "tiktok", medium: "organic_social", referrerHost };
      if (/(^|\.)(x\.com|twitter\.com|linkedin\.com|youtube\.com|youtu\.be)$/i.test(host)) {
        return { source: normalizeToken(host.replace(/^www\./, ""), "social"), medium: "organic_social", referrerHost };
      }
      return { source: normalizeToken(host.replace(/^www\./, ""), "referral"), medium: "referral", referrerHost };
    } catch {
      return { source: "direct", medium: "none", referrerHost: "" };
    }
  }

  function isLegacySeoHandoff(source, medium, content) {
    return source === "seo" && medium === "organic" && content === "landing_cta";
  }

  function campaignParams() {
    const params = new URLSearchParams(global.location.search);
    const legacySeoHandoff = global.location.pathname === "/app/"
      && isLegacySeoHandoff(params.get("utm_source"), params.get("utm_medium"), params.get("utm_content"));
    return legacySeoHandoff ? new URLSearchParams() : params;
  }

  function isCurrentReferral(incoming, attribution) {
    // A new generic referral is current only when it is the captured source.
    // Do not attach a different domain to an existing QR or tagged campaign.
    return Boolean(incoming.referrerHost) && (incoming.medium !== "referral" ||
      (attribution.medium === "referral" && incoming.source === attribution.source &&
        incoming.referrerHost === attribution.referrerHost));
  }

  function capture({ channel = "haode_web" } = {}) {
    const params = campaignParams();
    const previous = readStored();
    const hasIncomingCampaign = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
      .some((key) => params.has(key));
    const incomingReferrer = referrerAttribution();
    const ignorePrevious = isLegacySeoHandoff(previous.source, previous.medium, previous.content)
      || (previous.source === "direct" && incomingReferrer.referrerHost);
    const stored = ignorePrevious ? {} : previous;
    const storedSource = normalizeToken(stored.source || incomingReferrer.source, "direct");
    const incomingSource = normalizeToken(params.get("utm_source") || params.get("source"), "direct");
    const isChatGptDomain = (source) => source === "chatgpt_com" || source === "chat_openai_com";
    const storedMedium = isChatGptDomain(storedSource) && stored.medium === "campaign" ? "ai_referral" : stored.medium;

    const attribution = hasIncomingCampaign
      ? {
          source: isChatGptDomain(incomingSource) ? "chatgpt" : incomingSource,
          medium: normalizeToken(params.get("utm_medium"), isChatGptDomain(incomingSource) ? "ai_referral" : "campaign"),
          campaign: normalizeToken(params.get("utm_campaign")),
          content: normalizeToken(params.get("utm_content")),
          term: normalizeToken(params.get("utm_term")),
          landingPage: global.location.pathname || "/",
          entryChannel: normalizeToken(channel, "haode_web"),
          referrerHost: incomingReferrer.referrerHost,
          capturedAt: Date.now()
        }
      : {
          source: isChatGptDomain(storedSource) ? "chatgpt" : storedSource,
          medium: normalizeToken(storedMedium || incomingReferrer.medium, "none"),
          campaign: normalizeToken(stored.campaign),
          content: normalizeToken(stored.content),
          term: normalizeToken(stored.term),
          landingPage: String(stored.landingPage || global.location.pathname || "/").slice(0, 240),
          entryChannel: normalizeToken(stored.entryChannel || channel, "haode_web"),
          referrerHost: String(stored.referrerHost || incomingReferrer.referrerHost || "").slice(0, 160),
          capturedAt: Number(stored.capturedAt || Date.now())
        };

    storeAttribution(attribution);
    // Keep the original attribution for analytics and ERP. Only carry the
    // current quote source between pages in this tab, never across visits.
    if (hasAnalyticsConsent()) {
      try {
        if (params.get("utm_source")) {
          global.sessionStorage.setItem(QUOTE_KEY, reference(attribution));
        } else if (isCurrentReferral(incomingReferrer, attribution)) {
          global.sessionStorage.setItem(QUOTE_KEY, incomingReferrer.source);
        } else if (!global.document.referrer || incomingReferrer.referrerHost) {
          global.sessionStorage.removeItem(QUOTE_KEY);
        }
      } catch { /* Unavailable storage must not prevent a quote. */ }
    }
    return attribution;
  }

  function reference(attribution) {
    return [attribution?.source, attribution?.campaign, attribution?.content].filter(Boolean).join("/");
  }

  function analyticsParameters(attribution) {
    return {
      attribution_source: attribution.source,
      attribution_medium: attribution.medium,
      attribution_campaign: attribution.campaign,
      attribution_content: attribution.content,
      landing_page: attribution.landingPage,
      campaign_reference: reference(attribution),
      entry_channel: attribution.entryChannel,
      referrer_host: attribution.referrerHost
    };
  }

  function decorateWhatsAppLink(link, attribution = capture()) {
    if (!link?.href) return link;
    try {
      const url = new URL(link.href, global.location.origin);
      if (url.hostname !== "wa.me" && !url.hostname.endsWith(".whatsapp.com")) return link;
      const text = url.searchParams.get("text") || "";
      const incoming = referrerAttribution();
      let current = campaignParams().get("utm_source") ? reference(attribution) : "";
      if (!current && hasAnalyticsConsent()) {
        if (isCurrentReferral(incoming, attribution)) current = incoming.source;
        else if (global.document.referrer && !incoming.referrerHost) {
          try {
            const entry = global.sessionStorage.getItem(QUOTE_KEY);
            if (/^[a-z0-9_]{1,80}(?:\/[a-z0-9_]{1,80}){0,2}$/.test(entry || "")) current = entry;
          } catch { /* Fall back to the saved campaign label. */ }
        }
      }
      const campaignReference = current || (hasAnalyticsConsent() ? reference(attribution) : "");
      if (campaignReference && campaignReference !== "direct") {
        const historical = !current;
        const originLine = `${historical ? "Origen anterior" : "Origen"}: ${campaignReference}`;
        const decoratedText = /(^|\n)Origen(?: anterior)?:[^\n]*/i.test(text)
          ? text.replace(/(^|\n)Origen(?: anterior)?:[^\n]*/i, `$1${originLine}`)
          : `${text}${text ? "\n" : ""}${originLine}`;
        url.searchParams.set("text", decoratedText);
        link.href = url.toString();
      }
    } catch {
      // Tracking decoration must never block the WhatsApp action.
    }
    return link;
  }

  function decorateCurrentPage() {
    const params = campaignParams();
    const hasIncomingCampaign = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
      .some((key) => params.has(key));
    const storedAttribution = readStored();
    if (!hasIncomingCampaign && !reference(storedAttribution)) {
      if (hasAnalyticsConsent() && referrerAttribution().referrerHost) capture();
      return;
    }
    const attribution = capture();
    global.document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp.com"]').forEach((link) => {
      decorateWhatsAppLink(link, attribution);
    });
  }

  function contactArea(link) {
    if (link.dataset.contactArea) return link.dataset.contactArea;
    if (link.hasAttribute("data-daily-ad-cta")) return "daily_ad_banner";
    if (link.hasAttribute("data-whatsapp-link")) return "cart";
    if (link.hasAttribute("data-product-whatsapp") || link.hasAttribute("data-detail-whatsapp")) return "product";
    if (link.hasAttribute("data-detail-header-whatsapp")) return "header";
    if (link.closest?.(".c-nav-actions, header")) return "header";
    if (link.closest?.(".c-hero-actions")) return "home_hero";
    if (link.classList.contains("haode-hero-primary")) return "home_hero";
    if (link.matches?.(".floating-cta, .reference-sticky-whatsapp, .zay-floating, .haode-mobile-checkout-bar a")) return "floating";
    if (link.closest?.("footer")) return "footer";
    if ((global.location.pathname || "").startsWith("/contacto")) return "contacto";
    if ((global.location.pathname || "").startsWith("/tienda-oficial-hl-cdmx")) return "tienda";
    return "site_link";
  }

  function wasContactTracked(event) {
    return Boolean(event && contactTrackedEvents.has(event));
  }

  global.HaodeCampaign = Object.freeze({
    capture,
    normalizeToken,
    reference,
    analyticsParameters,
    decorateWhatsAppLink,
    contactArea,
    wasContactTracked
  });

  function syncPrivacyState() {
    if (!global.HaodePrivacy) return;
    if (!hasAnalyticsConsent()) clearStoredAttribution();
    if (global.document.readyState !== "loading") {
      decorateCurrentPage();
    } else if (hasAnalyticsConsent() && (referrerAttribution().referrerHost || campaignParams().has("utm_source"))) {
      capture();
    }
  }

  global.addEventListener("haode:privacy-ready", syncPrivacyState);
  syncPrivacyState();
  global.addEventListener("haode:privacy-consent", (event) => {
    if (event.detail?.analytics) {
      capture();
    } else {
      clearStoredAttribution();
    }
  });

  if (global.document.readyState === "loading") {
    global.document.addEventListener("DOMContentLoaded", decorateCurrentPage);
  }

  global.document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href*="wa.me"], a[href*="whatsapp.com"]');
    if (!link) return;
    const attribution = capture();
    decorateWhatsAppLink(link, attribution);
    const productId = link.getAttribute("data-product-whatsapp") || "";
    const isPublicProductId = /^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(productId)
      && productId.length <= 100 && !/\d{10,}/.test(productId.replace(/-/g, ""));
    const tracked = global.HaodeAnalytics?.event?.("contact", {
      method: "whatsapp",
      ...analyticsParameters(attribution),
      page_path: global.location.pathname || "/",
      contact_area: contactArea(link),
      ...(isPublicProductId ? { product_id: productId } : {})
    });
    if (tracked) {
      contactTrackedEvents.add(event);
    }
  }, true);

  global.document.addEventListener("click", (event) => {
    const link = event.target.closest?.('a[href^="/app/"], a[href*="haode.com.mx/app/"]');
    if (!link) return;
    const attribution = capture();
    global.HaodeAnalytics?.event?.("app_open", {
      ...analyticsParameters(attribution)
    });
  }, true);
})(window);
