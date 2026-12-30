(() => {
  const S = window.LIVIANA_SHARED;
  const CFG = window.LIVIANA_CONFIG || {};
  const GALLERY = Array.isArray(CFG.gallery) && CFG.gallery.length
    ? CFG.gallery
    : [
        { src: "./img/living.jpg", key: "roomLiving" },
        { src: "./img/bedroom.jpg", key: "roomBedroom" },
        { src: "./img/kitchen.jpg", key: "roomKitchen" },
        { src: "./img/floorplan-3d.jpg", key: "room3d" },
      ];

  let lang = S.detectLang();
  let currentTheme = detectTheme();
  let modalIndex = 0;

  function detectTheme() {
    const params = new URLSearchParams(window.location.search);
    const v = (params.get("v") || "").toLowerCase();
    if (v === "1" || v === "v1") return "v1";
    if (v === "2" || v === "v2") return "v2";
    if (v === "3" || v === "v3") return "v3";
    return CFG.defaultOption || "v1";
  }

  function setTheme(theme, pushUrl) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);

    document.querySelectorAll("[data-hero-variant]").forEach((el) => {
      el.hidden = el.getAttribute("data-hero-variant") !== theme;
    });

    const nfcWrap = document.getElementById("nfc-key-wrap");
    if (nfcWrap) nfcWrap.hidden = theme !== "v2";

    const roomStripSection = document.getElementById("v2-rooms-section");
    if (roomStripSection) roomStripSection.hidden = theme !== "v2";

    document.querySelectorAll(".switcher button[data-opt]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-opt") === theme ? "true" : "false");
    });

    if (pushUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set("v", theme.replace("v", ""));
      window.history.replaceState({}, "", url.toString());
    }
  }

  function updateWhatsAppLinks() {
    const ci = document.getElementById("check-in")?.value || "";
    const co = document.getElementById("check-out")?.value || "";
    const g = document.getElementById("guests-select")?.value || "2";
    const href = S.whatsappUrl(lang, ci, co, g);
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      a.href = href;
    });
  }

  function applyLanguage(nextLang, persist) {
    lang = S.COPY[nextLang] ? nextLang : "en";
    const dict = S.COPY[lang];
    document.documentElement.lang = lang;
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && dict[k]) el.textContent = dict[k];
    });

    document.querySelectorAll(".lang-pill button[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    const bookingRevUrl = S.localizedBookingReviews(lang);
    document.querySelectorAll("[data-booking-reviews]").forEach((a) => {
      if (bookingRevUrl) a.href = bookingRevUrl;
    });

    updateWhatsAppLinks();
    updateIsoInspector(activeHotspot);

    if (persist) {
      try {
        window.localStorage.setItem(S.STORAGE_LANG, lang);
      } catch {}
    }
  }

  /* Option 1 Gallery Carousel */
  function initGallery() {
    const track = document.getElementById("gallery-track");
    const dotsWrap = document.getElementById("gallery-dots");
    const counter = document.getElementById("gallery-counter");
    if (!track || !dotsWrap || !counter) return;

    track.innerHTML = "";
    dotsWrap.innerHTML = "";

    GALLERY.forEach((item, idx) => {
      const slide = document.createElement("div");
      slide.className = "gallery-slide";
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = "Liviana Apartment Venice";
      img.loading = idx === 0 ? "eager" : "lazy";
      slide.appendChild(img);
      track.appendChild(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Photo ${idx + 1}`);
      if (idx === 0) dot.classList.add("is-active");
      dot.addEventListener("click", () => {
        track.scrollTo({ left: idx * track.clientWidth, behavior: "smooth" });
      });
      dotsWrap.appendChild(dot);
    });

    counter.textContent = `1 / ${GALLERY.length}`;

    track.addEventListener(
      "scroll",
      () => {
        const idx = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
        const safeIdx = Math.max(0, Math.min(GALLERY.length - 1, idx));
        counter.textContent = `${safeIdx + 1} / ${GALLERY.length}`;
        dotsWrap.querySelectorAll("button").forEach((d, i) => {
          d.classList.toggle("is-active", i === safeIdx);
        });
      },
      { passive: true }
    );
  }

  /* Option 3 Interactive 3D Isometric Hotspots */
  let activeHotspot = "living";
  const HOTSPOT_DATA = {
    living: { img: "./img/living.jpg", titleKey: "roomLiving", descKey: "roomLivingDesc" },
    bed: { img: "./img/bedroom.jpg", titleKey: "roomBedroom", descKey: "roomBedroomDesc" },
    kitchen: { img: "./img/kitchen.jpg", titleKey: "roomKitchen", descKey: "roomKitchenDesc" },
  };

  function updateIsoInspector(key) {
    activeHotspot = HOTSPOT_DATA[key] ? key : "living";
    const info = HOTSPOT_DATA[activeHotspot];
    const dict = S.COPY[lang] || S.COPY.en;
    const img = document.getElementById("iso-preview-img");
    const title = document.getElementById("iso-preview-title");
    const desc = document.getElementById("iso-preview-desc");
    if (img) img.src = info.img;
    if (title) title.textContent = dict[info.titleKey];
    if (desc) desc.textContent = dict[info.descKey];

    document.querySelectorAll(".hotspot[data-hs]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-hs") === activeHotspot);
    });
  }

  /* 360° / 3D Interactive Modal */
  function openModal(startIdx) {
    const modal = document.getElementById("tour-modal");
    if (!modal) return;
    modalIndex = typeof startIdx === "number" ? startIdx : 0;
    renderModalFrame();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("tour-modal");
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderModalFrame() {
    const item = GALLERY[modalIndex] || GALLERY[0];
    const dict = S.COPY[lang] || S.COPY.en;
    const img = document.getElementById("modal-img");
    const label = document.getElementById("modal-room-label");
    if (img) {
      img.src = item.src;
      img.style.transform = "translateX(0px) scale(1.06)";
    }
    if (label) label.textContent = `360° · ${dict[item.key] || ""}`;
    document.querySelectorAll(".modal-thumb").forEach((b, i) => {
      b.classList.toggle("is-active", i === modalIndex);
    });
  }

  function initModal() {
    const thumbs = document.getElementById("modal-thumbs");
    const stage = document.getElementById("modal-stage");
    const img = document.getElementById("modal-img");
    if (!thumbs || !stage || !img) return;

    thumbs.innerHTML = "";
    GALLERY.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "modal-thumb" + (idx === 0 ? " is-active" : "");
      btn.innerHTML = `<img src="${item.src}" alt="" /><span data-i18n="${item.key}"></span>`;
      btn.addEventListener("click", () => {
        modalIndex = idx;
        renderModalFrame();
      });
      thumbs.appendChild(btn);
    });

    // Smooth drag-to-pan 360 feel
    let dragging = false;
    let startX = 0;
    let offsetX = 0;

    stage.addEventListener("pointerdown", (e) => {
      dragging = true;
      startX = e.clientX - offsetX;
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      offsetX = Math.max(-55, Math.min(55, e.clientX - startX));
      img.style.transform = `translateX(${offsetX}px) scale(1.08)`;
    });
    stage.addEventListener("pointerup", () => {
      dragging = false;
    });

    document.getElementById("modal-close")?.addEventListener("click", closeModal);
    document.querySelectorAll("[data-open-tour]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(Number(btn.getAttribute("data-open-tour") || 0)));
    });
  }

  /* Interactive 5-Star Google Review Showcase */
  function initGoogleStars() {
    const reviewUrl = String(CFG.googleReviewUrl || "").trim();
    const card = document.getElementById("google-review-card");
    const directBtn = document.getElementById("google-review-direct");
    if (!reviewUrl) {
      if (card) card.hidden = true;
      return;
    }
    if (directBtn) directBtn.href = reviewUrl;

    const stars = Array.from(document.querySelectorAll(".star-btn[data-star]"));
    stars.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.getAttribute("data-star"));
        stars.forEach((s) => s.classList.toggle("is-lit", Number(s.getAttribute("data-star")) <= val));
        S.showToast((S.COPY[lang] || S.COPY.en).toastStars);
        window.setTimeout(() => {
          window.open(reviewUrl, "_blank", "noopener,noreferrer");
        }, 320);
      });
    });
  }

  function applyConfigExtras() {
    const switcher = document.getElementById("switcher-wrap");
    if (switcher) switcher.hidden = CFG.showOptionSwitcher === false;

    const cin = String(CFG.cinCode || "").trim();
    const cinEl = document.getElementById("cin-pill");
    if (cinEl && cin) {
      cinEl.textContent = `CIN ${cin}`;
      cinEl.hidden = false;
    }

    const ssid = String(CFG.wifiSsid || "").trim();
    const pass = String(CFG.wifiPass || "").trim();
    const wifiSec = document.getElementById("wifi-section");
    if (wifiSec && ssid) {
      document.getElementById("wifi-ssid-val").textContent = ssid;
      if (pass) {
        document.getElementById("wifi-pass-val").textContent = pass;
        document.getElementById("wifi-pass-box").hidden = false;
      }
      wifiSec.hidden = false;
    }

    const bookingRevUrl = S.localizedBookingReviews(lang);
    const bookingCard = document.getElementById("booking-review-card");
    if (bookingCard && !bookingRevUrl) bookingCard.hidden = true;
  }

  function bindGlobalEvents() {
    document.querySelectorAll(".switcher button[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => setTheme(btn.getAttribute("data-opt"), true));
    });

    document.querySelectorAll(".lang-pill button[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang"), true));
    });

    document.querySelectorAll("[data-share]").forEach((btn) => {
      btn.addEventListener("click", () => S.sharePage(lang));
    });

    document.getElementById("copy-address-btn")?.addEventListener("click", () => {
      S.copyText(S.ADDRESS_COPY, (S.COPY[lang] || S.COPY.en).toastAddress);
    });

    document.getElementById("copy-wifi-btn")?.addEventListener("click", () => {
      const pass = String(CFG.wifiPass || "").trim();
      if (pass) S.copyText(pass, (S.COPY[lang] || S.COPY.en).toastWifi);
    });

    document.querySelectorAll(".hotspot[data-hs]").forEach((btn) => {
      btn.addEventListener("click", () => updateIsoInspector(btn.getAttribute("data-hs")));
    });

    ["check-in", "check-out", "guests-select"].forEach((id) => {
      document.getElementById(id)?.addEventListener("change", updateWhatsAppLinks);
    });

    // Default sensible min date for check-in/out
    const today = new Date().toISOString().split("T")[0];
    const ci = document.getElementById("check-in");
    const co = document.getElementById("check-out");
    if (ci) ci.min = today;
    if (co) co.min = today;
  }

  initGallery();
  initModal();
  initGoogleStars();
  applyConfigExtras();
  bindGlobalEvents();
  setTheme(currentTheme, false);
  applyLanguage(lang, false);
})();
