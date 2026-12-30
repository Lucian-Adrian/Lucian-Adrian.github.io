/* Shared data, IT/EN/RO localization, and interactive helpers for Liviana Apartment Venice */
window.LIVIANA_SHARED = (() => {
  const PHONE_DIGITS = "393480942869";
  const PHONE_DISPLAY = "+39 348 094 2869";
  const ADDRESS_LINE = "Via Goffredo Mameli 10";
  const ADDRESS_COPY = "Via Goffredo Mameli 10, 30175 Marghera (Venezia), Italy";
  const CANONICAL_URL = "https://lucian-adrian.github.io/contact/Italy-liviana";
  const MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Via+Goffredo+Mameli+10%2C+30175+Marghera+VE%2C+Italy";
  const WAZE_URL =
    "https://waze.com/ul?q=Via%20Goffredo%20Mameli%2010%2C%2030175%20Marghera%20VE%2C%20Italy&navigate=yes";
  const STORAGE_LANG = "liviana-venice-lang";

  const COPY = {
    it: {
      title: "Liviana Apartment Venice · Contatto diretto",
      badgeConcept: "Anteprima 3D",
      ratingShort: "9,7 / 10",
      ratingLabel: "Valutazione ospiti · Booking.com",
      hosts: "Ospitati da Liviana & Manuel",
      place: "Marghera · 10 min da Venezia (Piazzale Roma)",
      tourBtn: "Vista 360° / 3D",
      tourTitle: "Esplora lo spazio",
      tourHint: "Trascina o tocca le stanze per esplorare il layout 3D",
      roomLiving: "Soggiorno luminoso",
      roomBedroom: "2 camere da letto",
      roomKitchen: "Cucina attrezzata",
      room3d: "Planimetria 3D",
      roomLivingDesc: "Zona giorno ampia e moderna, luce naturale e relax dopo Venezia.",
      roomBedroomDesc: "Due camere spaziose e silenziose, ideali per famiglie o coppie.",
      roomKitchenDesc: "Cucina completa con forno, caffè, frigorifero e zona pranzo.",
      room3dDesc: "Layout moderno con 2 camere, balcone e parcheggio gratuito di fronte.",
      aboutTitle: "L'appartamento",
      aboutText:
        "Appartamento moderno e spazioso con 2 camere da letto a Marghera, a soli 10 minuti da Venezia (Piazzale Roma). Parcheggio pubblico gratuito proprio di fronte casa, cucina attrezzata, aria condizionata e Wi-Fi gratuito.",
      amenitiesTitle: "Servizi inclusi",
      amVenice: "10 min Venezia",
      amBeds: "2 camere",
      amParking: "Parcheggio gratis",
      amKitchen: "Cucina completa",
      amAc: "Aria condizionata",
      amWifi: "Wi-Fi gratuito",
      reviewsTitle: "Recensioni & Feedback",
      googleReviewTitle: "Lascia una recensione su Google",
      googleReviewSub: "Tocca le stelle per aprire Google Maps",
      googleReviewBtn: "Apri Google Maps",
      bookingReviewTitle: "Recensioni Booking.com",
      bookingReviewSub: "9,7 / 10 · Leggi le recensioni verificate",
      bookingReviewBtn: "Vedi recensioni",
      directTitle: "Prenota diretto (senza commissioni)",
      checkIn: "Check-in",
      checkOut: "Check-out",
      guests: "Ospiti",
      guestWord: "ospiti",
      waBtn: "Prenota su WhatsApp",
      waSub: "Miglior tariffa diretta",
      dockEyebrow: "Prenotazione diretta",
      dockSub: "0% commissioni · Risposta rapida",
      dockCta: "Prenota ora",
      callTitle: "Chiama host",
      saveTitle: "Salva contatto",
      saveSub: "Rubrica (.vcf)",
      keySubtitle: "PASS OSPITE DIGITALE",
      keyTap: "Tocca per salvare il contatto (.vcf)",
      directionsTitle: "Come arrivare",
      addressCity: "30175 Marghera (Venezia), Italia",
      copyBtn: "Copia",
      mapsLabel: "Google Maps",
      wazeLabel: "Waze",
      wifiTitle: "Wi-Fi ospiti",
      wifiSsid: "Rete",
      wifiPass: "Password",
      footerNote: "Liviana Apartment Venice · Contatto diretto permanente",
      toastAddress: "Indirizzo copiato",
      toastWifi: "Password Wi-Fi copiata",
      toastLink: "Link copiato",
      toastStars: "Grazie! Apertura Google Maps...",
      waBase:
        "Ciao Liviana e Manuel, vorrei verificare disponibilità e tariffa diretta per Liviana Apartment Venice.",
      waDates: (ci, co, g) =>
        `Ciao Liviana e Manuel, vorrei verificare disponibilità e tariffa diretta per Liviana Apartment Venice (${ci} → ${co}, ${g} ospiti).`,
    },
    en: {
      title: "Liviana Apartment Venice · Direct Contact",
      badgeConcept: "3D Preview",
      ratingShort: "9.7 / 10",
      ratingLabel: "Guest rating · Booking.com",
      hosts: "Hosted by Liviana & Manuel",
      place: "Marghera · 10 min to Venice (Piazzale Roma)",
      tourBtn: "360° / 3D View",
      tourTitle: "Explore the space",
      tourHint: "Drag or tap rooms to inspect the 3D layout",
      roomLiving: "Sunlit Living Room",
      roomBedroom: "2 Bedrooms",
      roomKitchen: "Full Kitchen",
      room3d: "3D Floorplan",
      roomLivingDesc: "Spacious modern living area designed to unwind after exploring Venice.",
      roomBedroomDesc: "Two quiet, generous bedrooms ideal for families, friends, or couples.",
      roomKitchenDesc: "Fully equipped kitchen with espresso, oven, fridge, and dining table.",
      room3dDesc: "Modern 2-bedroom layout with balcony and free parking right across the street.",
      aboutTitle: "About the apartment",
      aboutText:
        "Spacious modern 2-bedroom apartment in Marghera, just 10 minutes from Venice (Piazzale Roma). Free public parking right across the street, full kitchen, A/C, and free Wi-Fi.",
      amenitiesTitle: "Included amenities",
      amVenice: "10 min Venice",
      amBeds: "2 Bedrooms",
      amParking: "Free Parking",
      amKitchen: "Full Kitchen",
      amAc: "A/C",
      amWifi: "Free Wi-Fi",
      reviewsTitle: "Reviews & Guest Feedback",
      googleReviewTitle: "Leave a Google Maps Review",
      googleReviewSub: "Tap a rating to open Google Maps directly",
      googleReviewBtn: "Open Google Maps",
      bookingReviewTitle: "Booking.com Verified Reviews",
      bookingReviewSub: "9.7 / 10 · Read real guest reviews",
      bookingReviewBtn: "Read reviews",
      directTitle: "Book direct (no portal fees)",
      checkIn: "Check-in",
      checkOut: "Check-out",
      guests: "Guests",
      guestWord: "guests",
      waBtn: "Book on WhatsApp",
      waSub: "Best direct rate",
      dockEyebrow: "Direct booking",
      dockSub: "0% portal fees · Fast reply",
      dockCta: "Book Direct",
      callTitle: "Call Host",
      saveTitle: "Save Contact",
      saveSub: "Phonebook (.vcf)",
      keySubtitle: "DIGITAL GUEST PASS",
      keyTap: "Tap card to save host contact (.vcf)",
      directionsTitle: "Directions to the door",
      addressCity: "30175 Marghera (Venezia), Italy",
      copyBtn: "Copy",
      mapsLabel: "Google Maps",
      wazeLabel: "Waze",
      wifiTitle: "Guest Wi-Fi",
      wifiSsid: "Network",
      wifiPass: "Password",
      footerNote: "Liviana Apartment Venice · Permanent direct contact",
      toastAddress: "Address copied",
      toastWifi: "Wi-Fi password copied",
      toastLink: "Link copied",
      toastStars: "Thank you! Opening Google Maps...",
      waBase:
        "Hi Liviana & Manuel, I would like to check availability and direct rates for Liviana Apartment Venice.",
      waDates: (ci, co, g) =>
        `Hi Liviana & Manuel, I would like to check availability and direct rates for Liviana Apartment Venice (${ci} to ${co}, ${g} guests).`,
    },
    ro: {
      title: "Liviana Apartment Venice · Contact direct",
      badgeConcept: "Previzualizare 3D",
      ratingShort: "9,7 / 10",
      ratingLabel: "Evaluare oaspeți · Booking.com",
      hosts: "Gazde: Liviana & Manuel",
      place: "Marghera · 10 min până la Veneția (Piazzale Roma)",
      tourBtn: "Tur 360° / 3D",
      tourTitle: "Explorează spațiul",
      tourHint: "Atinge camerele pentru a inspecta planul 3D",
      roomLiving: "Living luminos",
      roomBedroom: "2 dormitoare",
      roomKitchen: "Bucătărie completă",
      room3d: "Plan 3D",
      roomLivingDesc: "Zonă de zi modernă și spațioasă, perfectă după o zi în Veneția.",
      roomBedroomDesc: "Două dormitoare liniștite și confortabile pentru familii sau cupluri.",
      roomKitchenDesc: "Bucătărie complet echipată cu espressor, cuptor, frigider și loc de masă.",
      room3dDesc: "Apartament modern cu 2 dormitoare, balcon și parcare gratuită vis-a-vis.",
      aboutTitle: "Despre apartament",
      aboutText:
        "Apartament modern și spațios cu 2 dormitoare în Marghera, la doar 10 minute de Veneția (Piazzale Roma). Parcare publică gratuită chiar vis-a-vis, bucătărie completă, aer condiționat și Wi-Fi gratuit.",
      amenitiesTitle: "Facilități incluse",
      amVenice: "10 min Veneția",
      amBeds: "2 dormitoare",
      amParking: "Parcare gratuită",
      amKitchen: "Bucătărie completă",
      amAc: "Aer condiționat",
      amWifi: "Wi-Fi gratuit",
      reviewsTitle: "Recenzii & Feedback",
      googleReviewTitle: "Lasă o recenzie pe Google Maps",
      googleReviewSub: "Atinge stelele pentru a deschide direct Google Maps",
      googleReviewBtn: "Deschide Google Maps",
      bookingReviewTitle: "Recenzii verificate Booking.com",
      bookingReviewSub: "9,7 / 10 · Citește recenziile oaspeților",
      bookingReviewBtn: "Vezi recenzii",
      directTitle: "Rezervă direct (fără comisioane)",
      checkIn: "Check-in",
      checkOut: "Check-out",
      guests: "Oaspeți",
      guestWord: "oaspeți",
      waBtn: "Rezervă pe WhatsApp",
      waSub: "Cel mai bun tarif direct",
      dockEyebrow: "Rezervare directă",
      dockSub: "0% comisioane · Răspuns rapid",
      dockCta: "Rezervă direct",
      callTitle: "Sună gazda",
      saveTitle: "Salvează contact",
      saveSub: "Agendă (.vcf)",
      keySubtitle: "CARD DIGITAL OASPETE",
      keyTap: "Atinge cardul pentru a salva contactul (.vcf)",
      directionsTitle: "Direcții până la ușă",
      addressCity: "30175 Marghera (Venezia), Italia",
      copyBtn: "Copiază",
      mapsLabel: "Google Maps",
      wazeLabel: "Waze",
      wifiTitle: "Wi-Fi oaspeți",
      wifiSsid: "Rețea",
      wifiPass: "Parolă",
      footerNote: "Liviana Apartment Venice · Contact direct permanent",
      toastAddress: "Adresă copiată",
      toastWifi: "Parolă Wi-Fi copiată",
      toastLink: "Link copiat",
      toastStars: "Mulțumim! Deschidem Google Maps...",
      waBase:
        "Bună Liviana și Manuel, aș dori să verific disponibilitatea și tariful direct pentru Liviana Apartment Venice.",
      waDates: (ci, co, g) =>
        `Bună Liviana și Manuel, aș dori să verific disponibilitatea și tariful direct pentru Liviana Apartment Venice (${ci} – ${co}, ${g} oaspeți).`,
    },
  };

  function detectLang() {
    const params = new URLSearchParams(window.location.search);
    const p = (params.get("lang") || "").toLowerCase().slice(0, 2);
    if (COPY[p]) return p;
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG);
      if (saved && COPY[saved]) return saved;
    } catch {}
    const list =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"];
    for (const item of list) {
      const code = String(item).toLowerCase().slice(0, 2);
      if (code === "it" || code === "ro" || code === "en") return code;
    }
    return "en";
  }

  function localizedBookingReviews(lang) {
    const cfg = window.LIVIANA_CONFIG || {};
    const base = String(cfg.bookingReviewsUrl || "").trim();
    if (!base) return "";
    if (base.includes("liviana-apartament.html")) {
      if (lang === "it") return base.replace("liviana-apartament.html", "liviana-apartament.it.html");
      if (lang === "ro") return base.replace("liviana-apartament.html", "liviana-apartament.ro.html");
    }
    return base;
  }

  function whatsappUrl(lang, checkIn, checkOut, guests) {
    const dict = COPY[lang] || COPY.en;
    const msg = checkIn && checkOut ? dict.waDates(checkIn, checkOut, guests || 2) : dict.waBase;
    return `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(msg)}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  async function copyText(text, msg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast(msg);
        return;
      }
    } catch {}
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(msg);
    } finally {
      document.body.removeChild(ta);
    }
  }

  async function sharePage(lang) {
    const dict = COPY[lang] || COPY.en;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Liviana Apartment Venice",
          text: `${dict.hosts} · ${dict.place}`,
          url: CANONICAL_URL,
        });
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    copyText(CANONICAL_URL, dict.toastLink);
  }

  return {
    PHONE_DIGITS,
    PHONE_DISPLAY,
    ADDRESS_LINE,
    ADDRESS_COPY,
    CANONICAL_URL,
    MAPS_URL,
    WAZE_URL,
    STORAGE_LANG,
    COPY,
    detectLang,
    localizedBookingReviews,
    whatsappUrl,
    showToast,
    copyText,
    sharePage,
  };
})();
