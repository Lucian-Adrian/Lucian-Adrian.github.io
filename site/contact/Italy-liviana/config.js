/*
 * Liviana Apartment Venice — 10-second editable configuration.
 * Update any value below and push to main; changes go live automatically.
 */
window.LIVIANA_CONFIG = {
  // Default visual option for /contact/Italy-liviana ("v1" = Atelier, "v2" = Villa, "v3" = 3D Laguna)
  defaultOption: "v1",

  // Show the floating 1 / 2 / 3 design switcher pill so you can compare all 3 options live on mobile.
  // Set to false once you choose your favorite design.
  showOptionSwitcher: true,

  // Direct Google Maps review link.
  // Currently opens Liviana Apartment Venice directly on Google Maps so guests can tap "Write a review".
  // Replace with your exact https://g.page/r/.../review or https://search.google.com/local/writereview?placeid=... link anytime.
  googleReviewUrl:
    "https://www.google.com/maps/search/?api=1&query=Liviana+Apartment+Venice%2C+Via+Goffredo+Mameli+10%2C+30175+Marghera+VE%2C+Italy",

  // Real Booking.com listing & verified reviews URL (auto-localized to .it.html / .ro.html / .html in app).
  bookingUrl: "https://www.booking.com/hotel/it/liviana-apartament.html",
  bookingReviewsUrl: "https://www.booking.com/hotel/it/liviana-apartament.html#tab-reviews",

  // Optional: Official Italian Codice Identificativo Nazionale (CIN). Rendered in footer only when set.
  cinCode: "",

  // Optional: Guest Wi-Fi card. Hidden when wifiSsid is empty.
  wifiSsid: "",
  wifiPass: "",

  // Gallery visuals (currently architectural & 3D concept previews; swap with real photos anytime).
  isConceptVisuals: true,
  gallery: [
    { src: "./img/living.jpg", key: "roomLiving" },
    { src: "./img/bedroom.jpg", key: "roomBedroom" },
    { src: "./img/kitchen.jpg", key: "roomKitchen" },
    { src: "./img/floorplan-3d.jpg", key: "room3d" },
  ],
};
