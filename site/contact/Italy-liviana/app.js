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
  let theme = detectTheme();
  let modalIdx = 0;
  let activeHs = "living";

  const HOTSPOTS = {
    living: { img: "./img/living.jpg", title: "roomLiving", desc: "roomLivingDesc" },
    bed: { img: "./img/bedroom.jpg", title: "roomBedroom", desc: "roomBedroomDesc" },
    kitchen: { img: "./img/kitchen.jpg", title: "roomKitchen", desc: "roomKitchenDesc" },
  };

  function detectTheme() {
    const v = (new URLSearchParams(window.location.search).get("v") || "").toLowerCase();
    if (v === "1" || v === "v1") return "v1";
    if (v === "2" || v === "v2") return "v2";
    if (v === "3" || v === "v3") return "v3";
    return CFG.defaultOption || "v1";
  }

  function renderConciergeRows() {
    const dict = S.COPY[lang] || S.COPY.en;
    const googleUrl = String(CFG.googleReviewUrl || "").trim();
    const bookingUrl = S.localizedBookingReviews(lang);
    const wifiSsid = String(CFG.wifiSsid || "").trim();
    const wifiPass = String(CFG.wifiPass || "").trim();

    const arrowSvg = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;

    const rowsHtml = [
      googleUrl
        ? `<li><a class="clean-row clean-row-link" href="${googleUrl}" target="_blank" rel="noopener noreferrer">
            <span class="row-left">
              <svg class="row-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span class="row-txt"><strong>${dict.googleReviewTitle}</strong><small>${dict.googleReviewBtn}</small></span>
            </span>
            <span class="row-right">${arrowSvg}</span>
          </a></li>`
        : "",
      bookingUrl
        ? `<li><a class="clean-row clean-row-link" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">
            <span class="row-left">
              <svg class="row-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span class="row-txt"><strong>${dict.bookingReviewTitle}</strong><small>${dict.ratingShort} · Booking.com</small></span>
            </span>
            <span class="row-right">${arrowSvg}</span>
          </a></li>`
        : "",
      `<li class="clean-row">
        <span class="row-left">
          <svg class="row-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          <span class="row-txt"><strong>Via Goffredo Mameli 10</strong><small>${dict.addressCity}</small></span>
        </span>
        <span class="inline-pills">
          <a class="mini-link" href="${S.MAPS_URL}" target="_blank" rel="noopener noreferrer">Maps</a>
          <a class="mini-link" href="${S.WAZE_URL}" target="_blank" rel="noopener noreferrer">Waze</a>
          <button type="button" class="mini-link" data-copy-addr>${dict.copyBtn}</button>
        </span>
      </li>`,
      `<li><a class="clean-row clean-row-link" href="./liviana-apartment-venice.vcf" download="Liviana-Apartment-Venice.vcf">
        <span class="row-left">
          <svg class="row-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
          <span class="row-txt"><strong>${dict.saveTitle}</strong><small>${dict.saveSub}</small></span>
        </span>
        <span class="row-right">${arrowSvg}</span>
      </a></li>`,
      `<li><a class="clean-row clean-row-link" href="tel:+393480942869">
        <span class="row-left">
          <svg class="row-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          <span class="row-txt"><strong>${dict.callTitle}</strong><small>+39 348 094 2869</small></span>
        </span>
        <span class="row-right">${arrowSvg}</span>
      </a></li>`,
      wifiSsid
        ? `<li class="clean-row">
            <span class="row-left">
              <svg class="row-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>
              <span class="row-txt"><strong>${wifiSsid}</strong><small>${dict.wifiTitle}</small></span>
            </span>
            ${wifiPass ? `<button type="button" class="mini-link" data-copy-wifi>${dict.copyBtn}</button>` : ""}
          </li>`
        : "",
    ].join("");

    document.querySelectorAll("[data-concierge-list]").forEach((ul) => {
      ul.innerHTML = rowsHtml;
    });

    document.querySelectorAll("[data-copy-addr]").forEach((b) => {
      b.addEventListener("click", () => S.copyText(S.ADDRESS_COPY, dict.toastAddress));
    });
    document.querySelectorAll("[data-copy-wifi]").forEach((b) => {
      b.addEventListener("click", () => S.copyText(wifiPass, dict.toastWifi));
    });
  }

  function setTheme(next, pushUrl) {
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-view]").forEach((el) => {
      el.hidden = el.getAttribute("data-view") !== theme;
    });
    document.querySelectorAll(".switcher button[data-opt]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-opt") === theme ? "true" : "false");
    });
    if (pushUrl && window.history && window.history.replaceState) {
      const u = new URL(window.location.href);
      u.searchParams.set("v", theme.replace("v", ""));
      window.history.replaceState({}, "", u.toString());
    }
  }

  function applyLang(next, persist) {
    lang = S.COPY[next] ? next : "en";
    const dict = S.COPY[lang];
    document.documentElement.lang = lang;
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && dict[k]) el.textContent = dict[k];
    });

    document.querySelectorAll("button[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    const waHref = S.whatsappUrl(lang);
    document.querySelectorAll("[data-wa-link]").forEach((a) => (a.href = waHref));

    const bookingRev = S.localizedBookingReviews(lang);
    document.querySelectorAll("[data-booking-reviews]").forEach((a) => {
      if (bookingRev) a.href = bookingRev;
    });

    renderConciergeRows();
    updateHotspot(activeHs);

    const cin = String(CFG.cinCode || "").trim();
    if (cin) {
      document.querySelectorAll("[data-cin-footer]").forEach((p) => {
        p.textContent = `CIN ${cin} · Liviana Apartment Venice`;
      });
    }

    if (persist) {
      try { window.localStorage.setItem(S.STORAGE_LANG, lang); } catch {}
    }
  }

  function initV1Gallery() {
    const track = document.getElementById("v1-track");
    const bars = document.getElementById("v1-bars");
    const counter = document.getElementById("v1-counter");
    if (!track || !bars || !counter) return;

    track.innerHTML = "";
    bars.innerHTML = "";

    GALLERY.forEach((item, idx) => {
      const s = document.createElement("div");
      s.className = "v1-slide";
      s.innerHTML = `<img src="${item.src}" alt="Liviana Apartment Venice" loading="${idx === 0 ? "eager" : "lazy"}" />`;
      track.appendChild(s);

      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `Photo ${idx + 1}`);
      if (idx === 0) b.classList.add("is-active");
      b.addEventListener("click", () => track.scrollTo({ left: idx * track.clientWidth, behavior: "smooth" }));
      bars.appendChild(b);
    });

    counter.textContent = `1 / ${GALLERY.length}`;
    track.addEventListener("scroll", () => {
      const i = Math.max(0, Math.min(GALLERY.length - 1, Math.round(track.scrollLeft / Math.max(track.clientWidth, 1))));
      counter.textContent = `${i + 1} / ${GALLERY.length}`;
      bars.querySelectorAll("button").forEach((el, idx) => el.classList.toggle("is-active", idx === i));
    }, { passive: true });
  }

  function updateHotspot(key) {
    activeHs = HOTSPOTS[key] ? key : "living";
    const h = HOTSPOTS[activeHs];
    const dict = S.COPY[lang] || S.COPY.en;
    const img = document.getElementById("v3-peek-img");
    const t = document.getElementById("v3-peek-title");
    const d = document.getElementById("v3-peek-desc");
    if (img) img.src = h.img;
    if (t) t.textContent = dict[h.title];
    if (d) d.textContent = dict[h.desc];
    document.querySelectorAll(".v3-pin[data-hs]").forEach((p) => {
      p.classList.toggle("is-active", p.getAttribute("data-hs") === activeHs);
    });
  }

  function initModal() {
    const modal = document.getElementById("tour-modal");
    const thumbs = document.getElementById("modal-thumbs");
    const stage = document.getElementById("modal-stage");
    const img = document.getElementById("modal-img");
    const label = document.getElementById("modal-label");
    if (!modal || !thumbs || !stage || !img) return;

    function showFrame(idx) {
      modalIdx = idx;
      const item = GALLERY[idx] || GALLERY[0];
      const dict = S.COPY[lang] || S.COPY.en;
      img.src = item.src;
      img.style.transform = "translateX(0px) scale(1.06)";
      if (label) label.textContent = dict[item.key] || "360°";
      thumbs.querySelectorAll("button").forEach((b, i) => b.classList.toggle("is-active", i === idx));
    }

    thumbs.innerHTML = "";
    GALLERY.forEach((item, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "modal-thumb" + (idx === 0 ? " is-active" : "");
      b.innerHTML = `<img src="${item.src}" alt="" />`;
      b.addEventListener("click", () => showFrame(idx));
      thumbs.appendChild(b);
    });

    let drag = false, startX = 0, dx = 0;
    stage.addEventListener("pointerdown", (e) => { drag = true; startX = e.clientX - dx; stage.setPointerCapture(e.pointerId); });
    stage.addEventListener("pointermove", (e) => {
      if (!drag) return;
      dx = Math.max(-55, Math.min(55, e.clientX - startX));
      img.style.transform = `translateX(${dx}px) scale(1.08)`;
    });
    stage.addEventListener("pointerup", () => { drag = false; });

    document.querySelectorAll("[data-open-tour]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showFrame(Number(btn.getAttribute("data-open-tour") || 0));
        modal.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });

    document.getElementById("modal-close")?.addEventListener("click", () => {
      modal.hidden = true;
      document.body.style.overflow = "";
    });
  }

  document.getElementById("switcher-wrap").hidden = CFG.showOptionSwitcher === false;
  document.querySelectorAll(".switcher button[data-opt]").forEach((b) => {
    b.addEventListener("click", () => setTheme(b.getAttribute("data-opt"), true));
  });
  document.querySelectorAll("button[data-lang]").forEach((b) => {
    b.addEventListener("click", () => applyLang(b.getAttribute("data-lang"), true));
  });
  document.querySelectorAll("[data-share]").forEach((b) => {
    b.addEventListener("click", () => S.sharePage(lang));
  });
  document.querySelectorAll(".v3-pin[data-hs]").forEach((b) => {
    b.addEventListener("click", () => updateHotspot(b.getAttribute("data-hs")));
  });

  initV1Gallery();
  initModal();
  setTheme(theme, false);
  applyLang(lang, false);
})();
