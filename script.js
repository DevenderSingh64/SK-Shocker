/**
 * ============================================================================
 * SK SHOCKER — PADAMPUR | MAIN CONFIGURATION & INTERACTIVE SCRIPTS
 * Edit ONLY the SITE_CONFIG object below to update business details,
 * phone numbers, prices, and shop timings across the entire website.
 * ============================================================================
 */
const SITE_CONFIG = {
  name: "SK Shocker",
  tagline: "Smooth Ride, Strong Shocker",
  phone: "XXXXXXXXXX", // e.g. "9876543210"
  whatsapp: "91XXXXXXXXXX", // Country code + 10-digit number (no '+' or spaces)
  email: "sunilkumarsoni@gmail.com",
  address: "Main Road, Padampur, near Dahlia Motors",
  mapQuery: "Main Road, Padampur near Dahlia Motors",
  warrantyMonths: 2,
  openHour: 9, // 24-hour format: 9 = 9:00 AM
  closeHour: 20, // 24-hour format: 20 = 8:00 PM
  hoursDisplay: "9:00 AM – 8:00 PM (Daily)",
  prices: {
    front: 499,
    back: 499,
    change: 1999,
    meter: 250,
  },
};

/* ============================================================================
   ENGLISH / HINDI TRANSLATION DICTIONARY
   ============================================================================ */
const TRANSLATIONS = {
  en: {
    skip_link: "Skip to main content",
    brand_sub: "Padampur",
    nav_home: "Home",
    nav_services: "Services",
    nav_pricing: "Pricing",
    nav_why: "Why Us",
    nav_gallery: "Gallery",
    nav_contact: "Contact",
    cta_call: "Call Now",
    cta_whatsapp: "WhatsApp Us",
    hero_warranty: "2 Months Warranty",
    hero_title: "Bike Shocker & Meter Repair in Padampur",
    hero_tagline: "Smooth Ride, Strong Shocker",
    hero_desc:
      "Fast, affordable, and reliable two-wheeler suspension & speedometer repair on Main Road, Padampur (near Dahlia Motors). Honest pricing starting at ₹250/- with a 2-month service warranty.",
    stat_bikes: "Bikes Repaired",
    stat_warranty: "Service Warranty",
    stat_starting: "Starting Price",
    status_open: "Open Now",
    status_closed: "Closed Now",
    services_kicker: "What We Fix",
    services_title: "Our Specialist Services",
    services_subtitle: "Precision repair for all two-wheelers — commuter bikes, sports bikes, and scooters.",
    srv_front_title: "Front Shocker Repair",
    srv_front_desc: "Fork oil replacement, oil seal change, and leakage fix for smooth front suspension and zero wobble.",
    srv_back_title: "Back Shocker Repair",
    srv_back_desc: "Rear shock absorber & monoshock servicing, bushing replacement, and spring tension tuning.",
    srv_change_title: "Shocker Change",
    srv_change_desc: "Complete new shocker replacement with genuine, heavy-duty parts for damaged or bent assemblies.",
    srv_meter_title: "Meter Repair",
    srv_meter_desc: "Analog & digital speedometer, odometer, needle, cable, and display repair for accurate readings.",
    warranty_short: "2 Mo Warranty",
    pricing_kicker: "Transparent Rates",
    pricing_title: "Service Price List",
    pricing_subtitle: "No hidden charges. Every repair and replacement includes a 2-month warranty.",
    th_service: "Service",
    th_includes: "What's Included",
    th_price: "Price",
    inc_front: "Seal change, fresh fork oil, leakage check",
    inc_back: "Bush kit, oil/gas check, spring adjustment",
    inc_change: "Full unit replacement with genuine part",
    inc_meter: "Speedometer/digital display & sensor fix",
    pricing_warranty_note: "2 Months Warranty on all work done",
    est_title: "Quick Price Estimator",
    est_desc: "Select the services you need to calculate your estimated total:",
    est_total_label: "Estimated Total",
    est_book_btn: "Book Selected on WhatsApp",
    why_kicker: "The SK Shocker Promise",
    why_title: "Why Choose Us",
    why_subtitle: "Built on honest workmanship, fair prices, and local trust in Padampur.",
    why_1_title: "Affordable Prices",
    why_1_desc: "Clear, pocket-friendly rates starting at ₹250/- with zero surprise add-ons.",
    why_2_title: "2-Month Warranty",
    why_2_desc: "Every shocker and meter job is covered by our 2-month workmanship warranty.",
    why_3_title: "Quick Same-Day Service",
    why_3_desc: "Most shocker and meter repairs are completed in 45–90 minutes while you wait.",
    why_4_title: "Experienced Mechanic",
    why_4_desc: "Dedicated specialist in two-wheeler suspension and speedometer diagnostics.",
    why_5_title: "Genuine Spare Parts",
    why_5_desc: "High-grade fork oil, durable oil seals, and tested OEM-spec components.",
    why_6_title: "Trusted Local Shop",
    why_6_desc: "Easy-to-find workshop on Main Road, Padampur, right near Dahlia Motors.",
    how_kicker: "Simple 3-Step Process",
    how_title: "How It Works",
    step_1_title: "Visit the Shop",
    step_1_desc: "Bring your bike or scooter to SK Shocker on Main Road, Padampur near Dahlia Motors.",
    step_2_title: "Free Checkup",
    step_2_desc: "We inspect your shockers or meter for free and give you an exact price upfront.",
    step_3_title: "Get Repair with Warranty",
    step_3_desc: "Quick, clean repair using quality parts — ride away with a 2-month warranty.",
    gallery_kicker: "Workshop & Work",
    gallery_title: "Shop Gallery",
    gallery_subtitle: "Click any slot to view larger. Replace these labeled slots in /assets with your real shop photos.",
    gal_1: "Front Shocker Repair",
    gal_2: "Back Shocker Rebuild",
    gal_3: "Meter Calibration",
    gal_4: "New Shocker Change",
    gal_5: "Padampur Workshop",
    gal_6: "Genuine Parts",
    reviews_kicker: "Rider Feedback",
    reviews_title: "Customer Reviews",
    reviews_subtitle: "Sample customer reviews — replace with real reviews from your Padampur riders.",
    sample_tag: "Sample Review",
    faq_kicker: "Common Questions",
    faq_title: "Frequently Asked Questions",
    faq_1_q: "How long does a shocker repair take?",
    faq_1_a: "[Sample answer — edit as needed] Most front or back shocker repairs take around 45 to 90 minutes. Meter repairs usually take 30 to 60 minutes, so you can get your bike back the same day.",
    faq_2_q: "Is warranty given?",
    faq_2_a: "[Sample answer — edit as needed] Yes! All shocker repairs, shocker replacements, and meter repairs come with a 2-month warranty on the work done.",
    faq_3_q: "Do you repair all bike models?",
    faq_3_a: "[Sample answer — edit as needed] Yes, we repair shockers and meters for all major two-wheelers including Hero, Honda, Bajaj, TVS, Royal Enfield, Yamaha, Suzuki, and scooters.",
    faq_4_q: "What are your timings?",
    faq_4_a: "[Sample answer — edit as needed] We are open every day from 9:00 AM to 8:00 PM. Call or WhatsApp before visiting for urgent work.",
    contact_kicker: "Get In Touch",
    contact_title: "Book a Repair or Visit Us",
    contact_subtitle: "Fill the form to send your bike details directly on WhatsApp or Email.",
    form_heading: "Send Repair Inquiry",
    lbl_name: "Your Name",
    lbl_phone: "Phone Number",
    lbl_bike: "Bike / Scooter Model",
    lbl_service: "Select Service",
    opt_choose: "-- Choose a service --",
    lbl_message: "Problem / Message (Optional)",
    btn_send_wa: "Send via WhatsApp",
    btn_send_email: "Send via Email",
    info_heading: "Shop Details",
    info_phone_lbl: "Phone / WhatsApp:",
    info_email_lbl: "Email:",
    info_addr_lbl: "Address:",
    info_hours_lbl: "Timings:",
    footer_quick_links: "Quick Links",
    footer_contact_heading: "Contact",
    footer_rights: "All rights reserved.",
  },
  hi: {
    skip_link: "मुख्य सामग्री पर जाएं",
    brand_sub: "पदमपुर",
    nav_home: "होम",
    nav_services: "सेवाएं",
    nav_pricing: "कीमतें",
    nav_why: "हम ही क्यों",
    nav_gallery: "गैलरी",
    nav_contact: "संपर्क",
    cta_call: "कॉल करें",
    cta_whatsapp: "व्हाट्सएप करें",
    hero_warranty: "2 महीने की वारंटी",
    hero_title: "पदमपुर में बाइक शॉकर और मीटर रिपेयर",
    hero_tagline: "स्मूथ राइड, स्ट्रॉन्ग शॉकर",
    hero_desc:
      "मेन रोड, पदमपुर (डाहलिया मोटर्स के पास) में तेज़, किफ़ायती और भरोसेमंद टू-व्हीलर शॉकर व मीटर रिपेयर। ₹250/- से शुरू और हर काम पर 2 महीने की वारंटी।",
    stat_bikes: "बाइक रिपेयर",
    stat_warranty: "सर्विस वारंटी",
    stat_starting: "शुरुआती कीमत",
    status_open: "अभी खुला है",
    status_closed: "अभी बंद है",
    services_kicker: "हमारी सेवाएं",
    services_title: "हम क्या रिपेयर करते हैं",
    services_subtitle: "सभी टू-व्हीलर्स — बाइक और स्कूटर के लिए बेहतरीन रिपेयर।",
    srv_front_title: "फ्रंट शॉकर रिपेयर",
    srv_front_desc: "आगे के शॉकर का ऑयल, ऑयल सील बदलाव और लीकेज रिपेयर, ताकि राइड बिल्कुल स्मूथ रहे।",
    srv_back_title: "बैक शॉकर रिपेयर",
    srv_back_desc: "पीछे के शॉकर और मोनोशॉक की सर्विसिंग, बुश बदलना और स्प्रिंग सेटिंग।",
    srv_change_title: "शॉकर चेंज (बदलाव)",
    srv_change_desc: "खराब या टेढ़े शॉकर की जगह असली और मज़बूत नया शॉकर फिटिंग।",
    srv_meter_title: "मीटर रिपेयर",
    srv_meter_desc: "एनालॉग और डिजिटल स्पीडोमीटर, ओडोमीटर, सुई और डिस्प्ले की सटीक रिपेयर।",
    warranty_short: "2 माह वारंटी",
    pricing_kicker: "सही दाम",
    pricing_title: "सर्विस प्राइस लिस्ट",
    pricing_subtitle: "कोई छुपा चार्ज नहीं। हर रिपेयर और बदलाव पर 2 महीने की वारंटी।",
    th_service: "सेवा",
    th_includes: "क्या शामिल है",
    th_price: "कीमत",
    inc_front: "सील बदलाव, नया फोर्क ऑयल, लीकेज जांच",
    inc_back: "बुश किट, ऑयल/गैस चेक, स्प्रिंग सेटिंग",
    inc_change: "असली पार्ट के साथ पूरा नया शॉकर",
    inc_meter: "स्पीडोमीटर/डिजिटल डिस्प्ले और सेंसर रिपेयर",
    pricing_warranty_note: "किए गए हर काम पर 2 महीने की वारंटी",
    est_title: "अनुमानित खर्च कैलकुलेटर",
    est_desc: "अनुमानित कुल खर्च देखने के लिए अपनी ज़रूरत की सेवा चुनें:",
    est_total_label: "अनुमानित कुल राशि",
    est_book_btn: "व्हाट्सएप पर बुक करें",
    why_kicker: "एसके शॉकर का वादा",
    why_title: "हमें क्यों चुनें",
    why_subtitle: "पदमपुर में ईमानदार काम, सही दाम और पक्के भरोसे की पहचान।",
    why_1_title: "किफ़ायती दाम",
    why_1_desc: "₹250/- से शुरू होने वाली स्पष्ट कीमतें, बिना किसी एक्स्ट्रा चार्ज के।",
    why_2_title: "2 महीने की वारंटी",
    why_2_desc: "हर शॉकर और मीटर रिपेयर पर 2 महीने की पक्की वारंटी।",
    why_3_title: "उसी दिन तेज़ काम",
    why_3_desc: "ज़्यादातर शॉकर और मीटर रिपेयर 45 से 90 मिनट में पूरे हो जाते हैं।",
    why_4_title: "अनुभवी मैकेनिक",
    why_4_desc: "बाइक सस्पेंशन और स्पीडोमीटर रिपेयर के अनुभवी कारीगर।",
    why_5_title: "असली स्पेयर पार्ट्स",
    why_5_desc: "बेहतरीन क्वालिटी का फोर्क ऑयल, ऑयल सील और टेस्टेड पार्ट्स।",
    why_6_title: "भरोसेमंद लोकल दुकान",
    why_6_desc: "मेन रोड, पदमपुर में डाहलिया मोटर्स के ठीक पास आसान लोकेशन।",
    how_kicker: "आसान प्रक्रिया",
    how_title: "काम कैसे होता है",
    step_1_title: "दुकान पर आएं",
    step_1_desc: "अपनी बाइक या स्कूटर मेन रोड, पदमपुर (डाहलिया मोटर्स के पास) लाएं।",
    step_2_title: "फ्री चेकअप",
    step_2_desc: "हम शॉकर या मीटर की फ्री जांच करके पहले ही सही कीमत बताते हैं।",
    step_3_title: "वारंटी के साथ रिपेयर",
    step_3_desc: "असली पार्ट्स से तेज़ रिपेयर और 2 महीने की वारंटी के साथ स्मूथ राइड।",
    gallery_kicker: "वर्कशॉप और काम",
    gallery_title: "शॉप गैलरी",
    gallery_subtitle: "बड़ा देखने के लिए क्लिक करें। बाद में /assets में अपनी असली दुकान की फोटो लगा सकते हैं।",
    gal_1: "फ्रंट शॉकर रिपेयर",
    gal_2: "बैक शॉकर रिपेयर",
    gal_3: "मीटर कैलिब्रेशन",
    gal_4: "नया शॉकर बदलाव",
    gal_5: "पदमपुर वर्कशॉप",
    gal_6: "असली पार्ट्स",
    reviews_kicker: "ग्राहकों की राय",
    reviews_title: "ग्राहक समीक्षाएं",
    reviews_subtitle: "सैंपल समीक्षाएं — इन्हें अपने असली ग्राहकों की राय से बदलें।",
    sample_tag: "सैंपल रिव्यू",
    faq_kicker: "अक्सर पूछे जाने वाले सवाल",
    faq_title: "सामान्य प्रश्न (FAQ)",
    faq_1_q: "शॉकर रिपेयर में कितना समय लगता है?",
    faq_1_a: "[सैंपल उत्तर] आगे या पीछे के शॉकर रिपेयर में लगभग 45 से 90 मिनट लगते हैं। मीटर रिपेयर 30 से 60 मिनट में हो जाता है।",
    faq_2_q: "क्या काम पर वारंटी मिलती है?",
    faq_2_a: "[सैंपल उत्तर] हाँ! सभी शॉकर रिपेयर, शॉकर बदलाव और मीटर रिपेयर पर 2 महीने की वारंटी दी जाती है।",
    faq_3_q: "क्या सभी बाइक मॉडल रिपेयर होते हैं?",
    faq_3_a: "[सैंपल उत्तर] हाँ, हम Hero, Honda, Bajaj, TVS, Royal Enfield, Yamaha, Suzuki और सभी स्कूटर रिपेयर करते हैं।",
    faq_4_q: "दुकान का समय क्या है?",
    faq_4_a: "[सैंपल उत्तर] हमारी दुकान रोज़ाना सुबह 9:00 बजे से रात 8:00 बजे तक खुली रहती है।",
    contact_kicker: "संपर्क करें",
    contact_title: "रिपेयर बुक करें या दुकान पर आएं",
    contact_subtitle: "अपनी बाइक की जानकारी सीधे व्हाट्सएप या ईमेल पर भेजने के लिए फॉर्म भरें।",
    form_heading: "रिपेयर पूछताछ भेजें",
    lbl_name: "आपका नाम",
    lbl_phone: "फ़ोन नंबर",
    lbl_bike: "बाइक / स्कूटर मॉडल",
    lbl_service: "सेवा चुनें",
    opt_choose: "-- सेवा चुनें --",
    lbl_message: "समस्या / संदेश (वैकल्पिक)",
    btn_send_wa: "व्हाट्सएप पर भेजें",
    btn_send_email: "ईमेल पर भेजें",
    info_heading: "दुकान का पता व संपर्क",
    info_phone_lbl: "फ़ोन / व्हाट्सएप:",
    info_email_lbl: "ईमेल:",
    info_addr_lbl: "पता:",
    info_hours_lbl: "समय:",
    footer_quick_links: "त्वरित लिंक",
    footer_contact_heading: "संपर्क",
    footer_rights: "सर्वाधिकार सुरक्षित।",
  },
};

let currentLang = "en";

document.addEventListener("DOMContentLoaded", () => {
  hydrateConfig();
  updateShopStatus();
  initMobileMenu();
  initLanguageToggle();
  initPriceEstimator();
  initLightbox();
  initContactForm();
  initScrollReveal();
  initCounters();
});

/**
 * Populate links, prices, address, and year from SITE_CONFIG
 */
function hydrateConfig() {
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
  });

  document.querySelectorAll("[data-config-tel]").forEach((el) => {
    el.setAttribute("href", `tel:${SITE_CONFIG.phone}`);
  });

  document.querySelectorAll("[data-config-wa]").forEach((el) => {
    el.setAttribute("href", `https://wa.me/${SITE_CONFIG.whatsapp}`);
  });

  document.querySelectorAll("[data-config-email]").forEach((el) => {
    el.setAttribute("href", `mailto:${SITE_CONFIG.email}`);
  });

  document.querySelectorAll("[data-service-price]").forEach((el) => {
    const key = el.getAttribute("data-service-price");
    if (SITE_CONFIG.prices[key] !== undefined) {
      el.textContent = `₹${SITE_CONFIG.prices[key]}/-`;
    }
  });

  // Sync estimator checkbox data-price attributes with config
  Object.entries(SITE_CONFIG.prices).forEach(([key, price]) => {
    const cb = document.getElementById(`est-${key}`);
    if (cb) cb.setAttribute("data-price", String(price));
  });

  const mapFrame = document.getElementById("shop-map");
  if (mapFrame) {
    mapFrame.src = `https://www.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.mapQuery)}&output=embed`;
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/**
 * Live Open / Closed Badge based on SITE_CONFIG.openHour & closeHour
 */
function updateShopStatus() {
  const badge = document.getElementById("shop-status-badge");
  const textEl = document.getElementById("shop-status-text");
  if (!badge || !textEl) return;

  const now = new Date();
  const hour = now.getHours();
  const isOpen = hour >= SITE_CONFIG.openHour && hour < SITE_CONFIG.closeHour;

  badge.classList.toggle("is-open", isOpen);
  badge.classList.toggle("is-closed", !isOpen);

  const dict = TRANSLATIONS[currentLang];
  textEl.textContent = isOpen ? dict.status_open : dict.status_closed;
}

/**
 * Mobile Navigation Drawer
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggleBtn || !nav) return;

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggleBtn.setAttribute("aria-expanded", String(open));
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!isExpanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/**
 * English / Hindi Language Toggle
 */
function initLanguageToggle() {
  const btn = document.getElementById("lang-toggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "hi" : "en";
    const isHindi = currentLang === "hi";
    document.documentElement.lang = currentLang;
    btn.setAttribute("aria-pressed", String(isHindi));

    const dict = TRANSLATIONS[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    updateShopStatus();
  });
}

/**
 * Interactive Price Estimator
 */
function initPriceEstimator() {
  const form = document.getElementById("price-estimator-form");
  const totalEl = document.getElementById("estimator-total");
  const waBtn = document.getElementById("estimator-wa-btn");
  if (!form || !totalEl || !waBtn) return;

  const updateEstimate = () => {
    const checked = Array.from(form.querySelectorAll('input[name="service"]:checked'));
    const total = checked.reduce((sum, cb) => sum + Number(cb.dataset.price || 0), 0);
    totalEl.textContent = `₹${total}/-`;

    if (checked.length > 0) {
      const names = checked
        .map((cb) => cb.closest(".est-option")?.querySelector(".est-name")?.textContent?.trim())
        .filter(Boolean);
      const msg = `Hello ${SITE_CONFIG.name}, I would like an estimate/booking for: ${names.join(", ")}. Estimated total: ₹${total}/-`;
      waBtn.href = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
    } else {
      waBtn.href = `https://wa.me/${SITE_CONFIG.whatsapp}`;
    }
  };

  form.addEventListener("change", updateEstimate);
  updateEstimate();
}

/**
 * Native <dialog> Gallery Lightbox
 */
function initLightbox() {
  const dialog = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  if (!dialog || !imgEl || !titleEl) return;

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const src = item.getAttribute("data-gallery-src") || "";
      const caption = item.getAttribute("data-gallery-caption") || "Gallery Image";
      const thumbImg = item.querySelector("img");

      imgEl.src = src;
      imgEl.alt = thumbImg ? thumbImg.alt : caption;
      titleEl.textContent = caption;
      dialog.showModal();
    });
  });

  // Fallback for browsers without native <dialog closedby="any">
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    });
  }
}

/**
 * Accessible Contact Form -> Opens WhatsApp or Email with filled details
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const emailBtn = document.getElementById("send-email-btn");
  const statusEl = document.getElementById("form-status");
  if (!form || !emailBtn || !statusEl) return;

  const fields = [
    { id: "cust-name", errId: "err-name", msg: "Please enter your name (at least 2 characters)." },
    { id: "cust-phone", errId: "err-phone", msg: "Please enter a valid 8–15 digit phone number." },
    { id: "bike-model", errId: "err-bike", msg: "Please enter your bike or scooter model." },
    { id: "service-select", errId: "err-service", msg: "Please select a service." },
  ];

  const validateField = (fieldObj) => {
    const input = document.getElementById(fieldObj.id);
    const err = document.getElementById(fieldObj.errId);
    if (!input || !err) return true;

    if (!input.checkValidity()) {
      input.setAttribute("aria-invalid", "true");
      err.textContent = fieldObj.msg;
      return false;
    }
    input.removeAttribute("aria-invalid");
    err.textContent = "";
    return true;
  };

  fields.forEach((f) => {
    const input = document.getElementById(f.id);
    if (!input) return;
    let touched = false;
    input.addEventListener("blur", () => {
      touched = true;
      validateField(f);
    });
    input.addEventListener("input", () => {
      if (touched || input.hasAttribute("aria-invalid")) {
        validateField(f);
      }
    });
  });

  const validateAll = () => {
    let firstInvalid = null;
    for (const f of fields) {
      const ok = validateField(f);
      if (!ok && !firstInvalid) {
        firstInvalid = document.getElementById(f.id);
      }
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  };

  const buildPayload = () => {
    const name = document.getElementById("cust-name").value.trim();
    const phone = document.getElementById("cust-phone").value.trim();
    const bike = document.getElementById("bike-model").value.trim();
    const service = document.getElementById("service-select").value;
    const message = document.getElementById("cust-message").value.trim();

    return [
      `Hello ${SITE_CONFIG.name},`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Bike/Scooter: ${bike}`,
      `Service: ${service}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    const text = buildPayload();
    const url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
    statusEl.textContent = "Opening WhatsApp with your repair details...";
    window.open(url, "_blank", "noopener,noreferrer");
  });

  emailBtn.addEventListener("click", () => {
    if (!validateAll()) return;

    const text = buildPayload();
    const subject = `Repair Inquiry — ${SITE_CONFIG.name} Padampur`;
    const mailUrl = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    statusEl.textContent = "Opening your email app with your repair details...";
    window.location.href = mailUrl;
  });
}

/**
 * Subtle Scroll Reveal (skipped if user prefers reduced motion)
 */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => observer.observe(el));
}

/**
 * Animated Hero Counters
 */
function initCounters() {
  const counters = document.querySelectorAll(".stat-number[data-count]");
  if (!counters.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const animateCount = (el) => {
    const target = Number(el.dataset.count || 0);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const val = Math.floor(progress * target);
      el.textContent = `${prefix}${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCount);
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => obs.observe(c));
}
