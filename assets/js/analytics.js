// Google Analytics 4 with consent.
// Nothing is requested from Google until the visitor presses "Accept".
// If GA_ID is left empty, there is no banner and no analytics.
(() => {
  const GA_ID = "G-KMJW1VSF7N"; // Measurement ID from Google Analytics

  const STORAGE_KEY = "analytics-consent";
  const SIX_MONTHS = 60 * 60 * 24 * 180; // seconds

  const TEXT = {
    en: {
      label: "Cookies",
      message: "I use Google Analytics to see how this site is used. It only runs if you accept.",
      policy: "Privacy policy",
      policyUrl: "/privacy.html",
      accept: "Accept",
      decline: "Decline",
    },
    lv: {
      label: "Sīkdatnes",
      message: "Izmantoju Google Analytics, lai redzētu, kā šo lapu lieto. Tas darbojas tikai, ja piekrīti.",
      policy: "Privātuma politika",
      policyUrl: "/lv/privacy.html",
      accept: "Piekrist",
      decline: "Noraidīt",
    },
  };

  if (!GA_ID) return;

  const text = TEXT[document.documentElement.lang] || TEXT.en;

  const settingsButton = document.querySelector("[data-cookie-settings]");
  let banner = null;

  // The choice is kept for six months, then asked again
  function readChoice() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      const isFresh = saved && Date.now() - saved.time < SIX_MONTHS * 1000;
      return isFresh ? saved.value : null;
    } catch {
      return null;
    }
  }

  function saveChoice(value) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ value, time: Date.now() }));
    } catch {
      // Storage is blocked: the choice applies to this page only
    }
  }

  function startAnalytics() {
    window[`ga-disable-${GA_ID}`] = false;
    if (window.gtag) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, {
      cookie_expires: SIX_MONTHS,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(script);
  }

  function stopAnalytics() {
    window[`ga-disable-${GA_ID}`] = true;

    const names = document.cookie
      .split("; ")
      .map((cookie) => cookie.split("=")[0])
      .filter((name) => name === "_ga" || name.startsWith("_ga_"));
    const parts = location.hostname.split(".");

    for (const name of names) {
      const expired = `${name}=; max-age=0; path=/`;
      document.cookie = expired;
      // The cookie may be set for the whole domain, so clear every level of it
      for (let i = 0; i < parts.length - 1; i += 1) {
        document.cookie = `${expired}; domain=.${parts.slice(i).join(".")}`;
      }
    }
  }

  function choose(value) {
    saveChoice(value);
    if (value === "accepted") startAnalytics();
    else stopAnalytics();
    closeBanner();
  }

  function closeBanner() {
    const hadFocus = banner?.contains(document.activeElement);
    banner?.remove();
    banner = null;
    if (hadFocus) settingsButton?.focus({ preventScroll: true });
  }

  function openBanner() {
    if (banner) return;
    banner = document.createElement("section");
    banner.className = "consent";
    banner.setAttribute("aria-label", text.label);
    banner.tabIndex = -1;
    banner.innerHTML = `
      <p>${text.message} <a href="${text.policyUrl}">${text.policy}</a></p>
      <div class="consent__actions">
        <button class="consent__button" type="button" value="accepted">${text.accept}</button>
        <button class="consent__button" type="button" value="declined">${text.decline}</button>
      </div>`;
    banner.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button) choose(button.value);
    });
    document.body.prepend(banner);
  }

  if (settingsButton) {
    settingsButton.hidden = false;
    settingsButton.addEventListener("click", () => {
      openBanner();
      banner.focus();
    });
  }

  const choice = readChoice();
  if (choice === "accepted") startAnalytics();
  else if (choice === null) openBanner();
})();
