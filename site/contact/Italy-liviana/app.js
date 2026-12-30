(() => {
  const PHONE_DIGITS = "393480942869";
  const PHONE_DISPLAY = "+39 348 094 2869";
  const ADDRESS_COPY = "Via Goffredo Mameli 10, 30175 Marghera (Venezia), Italy";
  const CANONICAL_URL = "https://lucian-adrian.github.io/contact/Italy-liviana";
  const STORAGE_KEY = "liviana-venice-lang";

  const COPY = {
    it: {
      title: "Liviana Apartment Venice · Contatto diretto",
      rating: "9,6+ / 10 · Valutazione ospiti",
      hosts: "Ospitati da Liviana & Manuel",
      place: "Marghera · 10 min da Venezia (Piazzale Roma)",
      reviewTitle: "Lascia una recensione su Google",
      reviewSub: "Il tuo feedback aiuta altri viaggiatori",
      waTitle: "Prenota diretto su WhatsApp",
      waSub: "Miglior tariffa diretta, senza commissioni",
      waMessage:
        "Ciao Liviana e Manuel, vorrei verificare la disponibilità e la tariffa diretta per Liviana Apartment Venice. Date: ... · Ospiti: ...",
      callTitle: "Chiama",
      callSub: PHONE_DISPLAY,
      saveTitle: "Salva contatto",
      saveSub: "Rubrica (.vcf)",
      directionsLabel: "Come arrivare",
      addressCity: "30175 Marghera (Venezia), Italia",
      copyBtn: "Copia",
      copyAddressAria: "Copia indirizzo",
      mapsLabel: "Google Maps",
      wazeLabel: "Waze",
      highlightsLabel: "L'appartamento",
      h1Title: "10 min da Venezia",
      h1Sub: "Collegamento rapido per Piazzale Roma",
      h2Title: "2 camere da letto",
      h2Sub: "Appartamento moderno e spazioso a Marghera",
      h3Title: "Parcheggio gratuito",
      h3Sub: "Parcheggio pubblico proprio di fronte casa",
      h4Title: "Comfort completo",
      h4Sub: "Cucina attrezzata, aria condizionata e Wi-Fi gratuito",
      wifiLabel: "Wi-Fi ospiti",
      wifiSsidLabel: "Rete",
      wifiPassLabel: "Password",
      copyPassBtn: "Copia",
      bookingRefLabel: "Vedi scheda struttura",
      shareAria: "Condividi questa pagina",
      footerNote: "Liviana Apartment Venice · Contatto diretto",
      toastAddress: "Indirizzo copiato",
      toastWifi: "Password Wi-Fi copiata",
      toastLink: "Link copiato",
    },
    en: {
      title: "Liviana Apartment Venice · Direct Contact",
      rating: "9.6+ / 10 · Guest rating",
      hosts: "Hosted by Liviana & Manuel",
      place: "Marghera · 10 min to Venice (Piazzale Roma)",
      reviewTitle: "Leave a 5-Star Google Review",
      reviewSub: "Takes 30 seconds and helps future guests",
      waTitle: "Book Direct on WhatsApp",
      waSub: "Best direct rate, no portal fees",
      waMessage:
        "Hi Liviana & Manuel, I would like to check availability and direct rates for Liviana Apartment Venice. Dates: ... · Guests: ...",
      callTitle: "Call Host",
      callSub: PHONE_DISPLAY,
      saveTitle: "Save Contact",
      saveSub: "Phonebook (.vcf)",
      directionsLabel: "Directions to the door",
      addressCity: "30175 Marghera (Venezia), Italy",
      copyBtn: "Copy",
      copyAddressAria: "Copy address",
      mapsLabel: "Google Maps",
      wazeLabel: "Waze",
      highlightsLabel: "The apartment",
      h1Title: "10 min to Venice",
      h1Sub: "Quick connection to Piazzale Roma",
      h2Title: "2-bedroom apartment",
      h2Sub: "Spacious, modern stay in Marghera",
      h3Title: "Free parking",
      h3Sub: "Public parking right across the street",
      h4Title: "Full comfort",
      h4Sub: "Full kitchen, A/C, and free Wi-Fi",
      wifiLabel: "Guest Wi-Fi",
      wifiSsidLabel: "Network",
      wifiPassLabel: "Password",
      copyPassBtn: "Copy",
      bookingRefLabel: "View listing reference",
      shareAria: "Share this page",
      footerNote: "Liviana Apartment Venice · Direct contact",
      toastAddress: "Address copied",
      toastWifi: "Wi-Fi password copied",
      toastLink: "Link copied",
    },
    ro: {
      title: "Liviana Apartment Venice · Contact direct",
      rating: "9,6+ / 10 · Evaluare oaspeți",
      hosts: "Gazde: Liviana & Manuel",
      place: "Marghera · 10 min până la Veneția (Piazzale Roma)",
      reviewTitle: "Lasă o recenzie pe Google",
      reviewSub: "Durează 30 de secunde și ajută alți călători",
      waTitle: "Rezervă direct pe WhatsApp",
      waSub: "Cel mai bun tarif direct, fără comisioane",
      waMessage:
        "Bună Liviana și Manuel, aș dori să verific disponibilitatea și tariful direct pentru Liviana Apartment Venice. Perioada: ... · Oaspeți: ...",
      callTitle: "Sună gazda",
      callSub: PHONE_DISPLAY,
      saveTitle: "Salvează contact",
      saveSub: "Agendă (.vcf)",
      directionsLabel: "Direcții până la ușă",
      addressCity: "30175 Marghera (Venezia), Italia",
      copyBtn: "Copiază",
      copyAddressAria: "Copiază adresa",
      mapsLabel: "Google Maps",
      wazeLabel: "Waze",
      highlightsLabel: "Apartamentul",
      h1Title: "10 min de Veneția",
      h1Sub: "Acces rapid spre Piazzale Roma",
      h2Title: "2 dormitoare",
      h2Sub: "Apartament modern și spațios în Marghera",
      h3Title: "Parcare gratuită",
      h3Sub: "Parcare publică chiar vis-a-vis",
      h4Title: "Confort complet",
      h4Sub: "Bucătărie completă, aer condiționat și Wi-Fi gratuit",
      wifiLabel: "Wi-Fi oaspeți",
      wifiSsidLabel: "Rețea",
      wifiPassLabel: "Parolă",
      copyPassBtn: "Copiază",
      bookingRefLabel: "Vezi pagina de referință",
      shareAria: "Distribuie această pagină",
      footerNote: "Liviana Apartment Venice · Contact direct",
      toastAddress: "Adresă copiată",
      toastWifi: "Parolă Wi-Fi copiată",
      toastLink: "Link copiat",
    },
  };

  function detectLanguage() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase().slice(0, 2);
    if (COPY[paramLang]) return paramLang;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && COPY[saved]) return saved;
    } catch {
      // Ignore storage access restrictions
    }

    const candidates =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"];

    for (const entry of candidates) {
      const code = String(entry).toLowerCase().slice(0, 2);
      if (code === "it") return "it";
      if (code === "ro") return "ro";
      if (code === "en") return "en";
    }
    return "en";
  }

  let currentLang = detectLanguage();
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(successMsg);
        return;
      }
    } catch {
      // Fallback below
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } finally {
      document.body.removeChild(helper);
    }
  }

  function applyLanguage(lang, persist) {
    const dict = COPY[lang] || COPY.en;
    currentLang = COPY[lang] ? lang : "en";

    document.documentElement.lang = currentLang;
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key]) el.setAttribute("aria-label", dict[key]);
    });

    const waLink = document.getElementById("whatsapp-cta");
    if (waLink) {
      waLink.href = `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(dict.waMessage)}`;
    }

    document.querySelectorAll(".lang-toggle button[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang ? "true" : "false");
    });

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, currentLang);
      } catch {
        // Ignore storage errors
      }
    }
  }

  function applyConfig() {
    const cfg = window.LIVIANA_CONFIG || {};

    const reviewUrl = String(cfg.googleReviewUrl || "").trim();
    const reviewEl = document.getElementById("google-review-cta");
    if (reviewEl && reviewUrl) {
      reviewEl.href = reviewUrl;
      reviewEl.hidden = false;
    }

    const cinCode = String(cfg.cinCode || "").trim();
    const cinEl = document.getElementById("cin-badge");
    if (cinEl && cinCode) {
      cinEl.textContent = `CIN ${cinCode}`;
      cinEl.hidden = false;
    }

    const wifiSsid = String(cfg.wifiSsid || "").trim();
    const wifiPass = String(cfg.wifiPass || "").trim();
    const wifiSection = document.getElementById("wifi-section");
    if (wifiSection && wifiSsid) {
      const ssidEl = document.getElementById("wifi-ssid-val");
      const passRow = document.getElementById("wifi-pass-row");
      const passDivider = document.getElementById("wifi-pass-divider");
      const passEl = document.getElementById("wifi-pass-val");
      if (ssidEl) ssidEl.textContent = wifiSsid;
      if (wifiPass && passEl && passRow && passDivider) {
        passEl.textContent = wifiPass;
        passRow.hidden = false;
        passDivider.hidden = false;
      }
      wifiSection.hidden = false;
    }

    const bookingUrl = String(cfg.bookingUrl || "").trim();
    const bookingSection = document.getElementById("booking-ref-section");
    const bookingLink = document.getElementById("booking-ref-link");
    if (bookingSection && bookingLink && bookingUrl) {
      bookingLink.href = bookingUrl;
      bookingSection.hidden = false;
    }

    const heroPhotoUrl = String(cfg.heroPhotoUrl || "").trim();
    const hero = document.getElementById("hero");
    const heroImg = document.getElementById("hero-photo");
    if (hero && heroImg && heroPhotoUrl) {
      heroImg.src = heroPhotoUrl;
      heroImg.hidden = false;
      hero.classList.add("has-photo");
    }
  }

  function bindEvents() {
    document.querySelectorAll(".lang-toggle button[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"), true);
      });
    });

    const copyAddrBtn = document.getElementById("copy-address-btn");
    if (copyAddrBtn) {
      copyAddrBtn.addEventListener("click", () => {
        copyText(ADDRESS_COPY, (COPY[currentLang] || COPY.en).toastAddress);
      });
    }

    const copyWifiBtn = document.getElementById("copy-wifi-btn");
    if (copyWifiBtn) {
      copyWifiBtn.addEventListener("click", () => {
        const pass = String((window.LIVIANA_CONFIG || {}).wifiPass || "").trim();
        if (pass) copyText(pass, (COPY[currentLang] || COPY.en).toastWifi);
      });
    }

    const shareBtn = document.getElementById("share-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", async () => {
        const dict = COPY[currentLang] || COPY.en;
        if (navigator.share) {
          try {
            await navigator.share({
              title: "Liviana Apartment Venice",
              text: `${dict.hosts} · ${dict.place}`,
              url: CANONICAL_URL,
            });
            return;
          } catch (err) {
            if (err && err.name === "AbortError") return;
          }
        }
        copyText(CANONICAL_URL, dict.toastLink);
      });
    }
  }

  applyConfig();
  applyLanguage(currentLang, false);
  bindEvents();
})();
