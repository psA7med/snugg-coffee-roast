/* ==========================================================================
   SNUGG — Coffee Roast · v3 Bold Modern Craft Interactive Physics
   3D Tilt + Glint · Physics-Following Floating Menu Photo · Accordion Palette
   ========================================================================== */

const I18N = {
  en: {
    title: "SNUGG — Coffee Roast",
    navBeans: "Beans",
    navBar: "Bar",
    navWorld: "World",
    navSystem: "Identity",
    langBtn: "عربي",

    heroTitle: "Warmth you can sip.",
    heroCta: "The Beans",
    heroMenu: "Bar Menu",

    beansHeading: "THE <span>BEANS</span>",
    roastHouse: "House Blend",
    roastMid: "Midnight",
    roastMorn: "Morning Mist",
    lvlMed: "Medium · 250g",
    lvlDark: "Dark · 250g",
    lvlLight: "Light · 250g",
    notesHouse: "Cocoa · Hazelnut · Caramel",
    notesMid: "70% Cacao · Almond · Crema",
    notesMorn: "Jasmine · Peach · Bergamot",

    barHeading: "THE <span>BAR</span>",
    tabHot: "Hot",
    tabIced: "Iced",
    tabFilter: "Filter",

    worldHeading: "THE <span>WORLD</span>",
    capTrio: "Packaging Trio",
    capIced: "Iced Series",
    capPosters: "Graphic Posters",
    capMerch: "Merch Drop",
    capSpace: "The Space",
    capCollateral: "Brand Collateral",

    systemHeading: "BRAND <span>DNA</span>",
    lblWordmark: "Wordmark",
    swOat: "Oat",
    swDark: "Dark",
    swTeal: "3D Teal",
    copied: "COPIED",

    kHours: "Daily",
    kLoc: "Location",
    vLoc: "Zamalek, Cairo",
    kGrind: "Roastery",
    vGrind: "Ground Fresh",

    stRoast: "Roast",
    stBody: "Body",
    stSweet: "Sweet",
    gEsp: "Espresso",
    gV60: "V60",
    gTrk: "Turkish",
    gWhl: "Whole",
  },
  ar: {
    title: "SNUGG — محمصة وكافيه",
    navBeans: "البن",
    navBar: "المنيو",
    navWorld: "التصاميم",
    navSystem: "الهوية",
    langBtn: "EN",

    heroTitle: "دفءٌ يُرتشف.",
    heroCta: "استكشف البن",
    heroMenu: "المنيو",

    beansHeading: "محمصة <span>البن</span>",
    roastHouse: "خلطة الدار",
    roastMid: "ميدنايت",
    roastMorn: "مورنينج ميست",
    lvlMed: "وسط · 250 جم",
    lvlDark: "داكن · 250 جم",
    lvlLight: "فاتح · 250 جم",
    notesHouse: "كاكاو · بندق · كراميل",
    notesMid: "شوكولاتة 70% · لوز · كريما",
    notesMorn: "ياسمين · خوخ · برغموت",

    barHeading: "منيو <span>الكافيه</span>",
    tabHot: "ساخن",
    tabIced: "مثلج",
    tabFilter: "تقطير",

    worldHeading: "عالم <span>سنَج</span>",
    capTrio: "مجموعة الأكياس",
    capIced: "سلسلة المثلج",
    capPosters: "بوسترات الهوية",
    capMerch: "ميرش ومجات",
    capSpace: "الكافيه",
    capCollateral: "مطبوعات الهوية",

    systemHeading: "هوية <span>البراند</span>",
    lblWordmark: "الشعار",
    swOat: "شوفان",
    swDark: "داكن",
    swTeal: "3D فيروزي",
    copied: "تم النسخ",

    kHours: "يومياً",
    kLoc: "الموقع",
    vLoc: "الزمالك، القاهرة",
    kGrind: "المحمصة",
    vGrind: "طحن طازج",

    stRoast: "التحميص",
    stBody: "القوام",
    stSweet: "الحلاوة",
    gEsp: "إسبريسو",
    gV60: "V60",
    gTrk: "تركي",
    gWhl: "حبوب",
  },
};

const ROAST_SPECS = {
  house: {
    img: "./public/images/bean-house-blend.jpg",
    en: { title: "HOUSE BLEND", origin: "BRAZIL · COLOMBIA · 250G" },
    ar: { title: "خلطة الدار", origin: "البرازيل · كولومبيا · 250 جم" },
    roast: 62,
    body: 80,
    sweet: 84,
  },
  midnight: {
    img: "./public/images/bean-midnight-roast.jpg",
    en: { title: "MIDNIGHT", origin: "SUMATRA · BRAZIL · 250G" },
    ar: { title: "ميدنايت", origin: "سومطرة · البرازيل · 250 جم" },
    roast: 94,
    body: 95,
    sweet: 64,
  },
  morning: {
    img: "./public/images/bean-morning-mist.jpg",
    en: { title: "MORNING MIST", origin: "ETHIOPIA · YIRGACHEFFE · 250G" },
    ar: { title: "مورنينج ميست", origin: "إثيوبيا · يرجاتشيف · 250 جم" },
    roast: 34,
    body: 52,
    sweet: 90,
  },
};

const BAR_DATA = {
  hot: [
    {
      img: "./public/images/barista-craft.jpg",
      en: { name: "Snugg Oat", tag: "Signature", price: "95" },
      ar: { name: "سنَج شوفان", tag: "مميز", price: "95 ج.م" },
    },
    {
      img: "./public/images/hero-cup-clean.jpg",
      en: { name: "Flat White", tag: "House Blend", price: "85" },
      ar: { name: "فلات وايت", tag: "خلطة الدار", price: "85 ج.م" },
    },
    {
      img: "./public/images/barista-craft.jpg",
      en: { name: "Cortado", tag: "Balanced", price: "75" },
      ar: { name: "كورتادو", tag: "متوازن", price: "75 ج.م" },
    },
    {
      img: "./public/images/bean-midnight-roast.jpg",
      en: { name: "Espresso", tag: "Midnight", price: "60" },
      ar: { name: "إسبريسو", tag: "ميدنايت", price: "60 ج.م" },
    },
  ],
  iced: [
    {
      img: "./public/images/iced-cup-editorial.jpg",
      en: { name: "Iced Snugg", tag: "Oat · Caramel", price: "105" },
      ar: { name: "آيس سنَج", tag: "شوفان · كراميل", price: "105 ج.م" },
    },
    {
      img: "./public/images/iced-cup-editorial.jpg",
      en: { name: "Cold Brew", tag: "18 Hours", price: "85" },
      ar: { name: "كولد برو", tag: "18 ساعة", price: "85 ج.م" },
    },
    {
      img: "./public/images/bean-morning-mist.jpg",
      en: { name: "Flash V60", tag: "Ethiopia", price: "95" },
      ar: { name: "فلاش V60", tag: "إثيوبيا", price: "95 ج.م" },
    },
    {
      img: "./public/images/iced-cup-editorial.jpg",
      en: { name: "Tonic Shot", tag: "Citrus", price: "90" },
      ar: { name: "إسبريسو تونيك", tag: "حمضيات", price: "90 ج.م" },
    },
  ],
  filter: [
    {
      img: "./public/images/bean-morning-mist.jpg",
      en: { name: "V60 Mist", tag: "Ethiopia", price: "95" },
      ar: { name: "V60 ميست", tag: "إثيوبيا", price: "95 ج.م" },
    },
    {
      img: "./public/images/bean-house-blend.jpg",
      en: { name: "Batch Brew", tag: "Daily", price: "65" },
      ar: { name: "باتش برو", tag: "يومي", price: "65 ج.م" },
    },
    {
      img: "./public/images/hero-cup-clean.jpg",
      en: { name: "Turkish Sand", tag: "Cardamom", price: "55" },
      ar: { name: "تركي رمل", tag: "هيل", price: "55 ج.م" },
    },
  ],
};

const PANTONE = [
  { hex: "#130B07", ink: "#F5F0E6", en: "Espresso", ar: "إسبريسو" },
  { hex: "#4A2619", ink: "#F5F0E6", en: "Cocoa", ar: "كاكاو" },
  { hex: "#F5F0E6", ink: "#1C110B", en: "Warm Oat", ar: "شوفان" },
  { hex: "#EAE2D1", ink: "#1C110B", en: "Stone", ar: "حجر دافئ" },
  { hex: "#28A6B5", ink: "#130B07", en: "Snugg Teal", ar: "فيروزي" },
  { hex: "#0B7C98", ink: "#F5F0E6", en: "Cerulean", ar: "تيل عميق" },
];

let lang = "en";
let activeTab = "hot";

function setLanguage(next) {
  lang = next;
  const d = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = d.title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (d[k]) el.textContent = d[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.getAttribute("data-i18n-html");
    if (d[k]) el.innerHTML = d[k];
  });

  renderBar();
  renderPantone();
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("is-visible"), 1500);
}

function renderBar() {
  const list = document.getElementById("bar-list");
  if (!list) return;
  const items = BAR_DATA[activeTab] || [];
  list.innerHTML = items
    .map(
      (item, idx) => `
      <button type="button" class="bar-row" data-bar-img="${item.img}" data-idx="${idx}" aria-expanded="false">
        <div class="bar-row-main">
          <div class="bar-row-left">
            <span class="bar-drink-name">${item[lang].name}</span>
            <span class="bar-drink-tag">${item[lang].tag}</span>
          </div>
          <div class="bar-row-right">
            <span class="bar-drink-price tabular">${item[lang].price}</span>
            <span class="bar-row-toggle" aria-hidden="true">
              <svg class="ic" viewBox="0 0 24 24"><path d="M12 5v14" /><path d="M5 12h14" /></svg>
            </span>
          </div>
        </div>
        <div class="bar-row-reveal">
          <div class="bar-row-reveal-inner">
            <img class="bar-row-reveal-media" src="${item.img}" alt="${item[lang].name}" loading="lazy" />
          </div>
        </div>
      </button>
    `
    )
    .join("");

  // Tap/Click expands inline drink photo (critical for mobile touch parity!)
  list.querySelectorAll(".bar-row").forEach((row) => {
    row.addEventListener("click", () => {
      const wasOpen = row.classList.contains("is-expanded");
      list.querySelectorAll(".bar-row").forEach((r) => {
        r.classList.remove("is-expanded");
        r.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        row.classList.add("is-expanded");
        row.setAttribute("aria-expanded", "true");
      }
    });
  });

  bindFloatingMenuPreview();
}

function renderPantone() {
  const host = document.getElementById("pantone-accordion");
  if (!host) return;
  const copiedTxt = I18N[lang].copied;

  host.innerHTML = PANTONE.map(
    (c) => `
      <button
        type="button"
        class="pantone-col"
        data-hex="${c.hex}"
        data-cursor="COPY"
        style="background-color:${c.hex};color:${c.ink}"
      >
        <div class="pantone-top">
          <span class="pantone-hex tabular">${c.hex}</span>
          <span class="pantone-copied">${copiedTxt}</span>
        </div>
        <span class="pantone-name">${c[lang]}</span>
      </button>
    `
  ).join("");

  host.querySelectorAll(".pantone-col").forEach((col) => {
    col.addEventListener("click", async () => {
      const hex = col.getAttribute("data-hex");
      host.querySelectorAll(".pantone-col").forEach((c) => c.classList.toggle("is-expanded", c === col));
      try {
        await navigator.clipboard.writeText(hex);
      } catch {}
      col.classList.add("is-copied");
      showToast(`${I18N[lang].copied} · ${hex}`);
      setTimeout(() => col.classList.remove("is-copied"), 1100);
    });
  });
  bindMagneticCursorTargets();
}

/* ==========================================================================
   1. Real 3D Perspective Tilt + Specular Studio Glint on Coffee Bags
   ========================================================================== */
function initBagTilt() {
  document.querySelectorAll(".bean-card").forEach((card) => {
    const tilt = card.querySelector(".bean-tilt");
    if (!tilt) return;

    card.addEventListener("mousemove", (e) => {
      const r = tilt.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotY = (px - 0.5) * 14;
      const rotX = (0.5 - py) * 12;
      tilt.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      tilt.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      tilt.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });

    card.addEventListener("mouseleave", () => {
      tilt.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  });
}

/* ==========================================================================
   2. Physics-Interpolated Floating Photo Preview on Bar Menu Rows
   ========================================================================== */
let floatRAF = null;
const floatState = { active: false, tx: -400, ty: -400, cx: -400, cy: -400, rot: 0 };

function startFloatLoop() {
  if (floatRAF) return;
  const preview = document.getElementById("menu-float-preview");
  const loop = () => {
    floatState.cx += (floatState.tx - floatState.cx) * 0.14;
    floatState.cy += (floatState.ty - floatState.cy) * 0.14;
    const vx = floatState.tx - floatState.cx;
    const tilt = Math.max(-7, Math.min(7, vx * 0.08));
    if (preview) {
      preview.style.transform = `translate3d(${floatState.cx - 120}px, ${floatState.cy - 160}px, 0) rotate(${tilt.toFixed(2)}deg)`;
    }
    floatRAF = requestAnimationFrame(loop);
  };
  floatRAF = requestAnimationFrame(loop);
}

function bindFloatingMenuPreview() {
  const preview = document.getElementById("menu-float-preview");
  const img = document.getElementById("menu-float-img");
  if (!preview || !img) return;
  startFloatLoop();

  document.querySelectorAll(".bar-row").forEach((row) => {
    row.addEventListener("mouseenter", (e) => {
      img.src = row.getAttribute("data-bar-img");
      floatState.tx = e.clientX;
      floatState.ty = e.clientY;
      preview.classList.add("is-active");
    });
    row.addEventListener("mousemove", (e) => {
      floatState.tx = e.clientX;
      floatState.ty = e.clientY;
    });
    row.addEventListener("mouseleave", () => {
      preview.classList.remove("is-active");
    });
  });
}

/* ==========================================================================
   3. Custom Magnetic Cursor Pill (Lerp)
   ========================================================================== */
const cur = { tx: -120, ty: -120, cx: -120, cy: -120 };
function initMagneticCursor() {
  const pill = document.getElementById("cursor-pill");
  if (!pill) return;

  window.addEventListener("mousemove", (e) => {
    cur.tx = e.clientX;
    cur.ty = e.clientY;
  });

  const tick = () => {
    cur.cx += (cur.tx - cur.cx) * 0.2;
    cur.cy += (cur.ty - cur.cy) * 0.2;
    pill.style.transform = `translate3d(${cur.cx + 14}px, ${cur.cy + 14}px, 0)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  bindMagneticCursorTargets();
}

function bindMagneticCursorTargets() {
  const pill = document.getElementById("cursor-pill");
  if (!pill) return;
  document.querySelectorAll("[data-cursor]").forEach((el) => {
    el.onmouseenter = () => {
      pill.textContent = el.getAttribute("data-cursor");
      pill.classList.add("is-visible");
    };
    el.onmouseleave = () => pill.classList.remove("is-visible");
  });
}

/* ==========================================================================
   4. Visual Roast Slide-Over Sheet & Fullscreen Lightbox
   ========================================================================== */
function initSheetAndLightbox() {
  const sheet = document.getElementById("roast-sheet");
  const backdrop = document.getElementById("sheet-backdrop");
  const closeBtn = document.getElementById("sheet-close");

  const openSheet = (id) => {
    const s = ROAST_SPECS[id];
    if (!s || !sheet) return;
    document.getElementById("sheet-img").src = s.img;
    document.getElementById("sheet-title").textContent = s[lang].title;
    document.getElementById("sheet-origin").textContent = s[lang].origin;
    document.getElementById("bar-roast").style.width = `${s.roast}%`;
    document.getElementById("bar-body").style.width = `${s.body}%`;
    document.getElementById("bar-sweet").style.width = `${s.sweet}%`;
    sheet.classList.add("is-open");
    backdrop.classList.add("is-open");
  };

  const closeSheet = () => {
    sheet?.classList.remove("is-open");
    backdrop?.classList.remove("is-open");
  };

  document.querySelectorAll("[data-open-roast]").forEach((btn) => {
    btn.addEventListener("click", () => openSheet(btn.getAttribute("data-open-roast")));
  });
  closeBtn?.addEventListener("click", closeSheet);
  backdrop?.addEventListener("click", closeSheet);

  document.querySelectorAll(".sheet-grind-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".sheet-grind-btn").forEach((x) => x.classList.toggle("is-active", x === b));
    });
  });

  // Swipeable Lightbox with Prev / Next + Counter
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const lbCounter = document.getElementById("lightbox-counter");

  const tiles = Array.from(document.querySelectorAll("[data-lightbox]"));
  const gallery = tiles.map((t) => t.getAttribute("data-lightbox"));
  let lbIndex = 0;

  const showLbAt = (idx) => {
    lbIndex = (idx + gallery.length) % gallery.length;
    lbImg.src = gallery[lbIndex];
    if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${gallery.length}`;
    lb.classList.add("is-open");
  };

  const closeLb = () => lb?.classList.remove("is-open");

  tiles.forEach((tile, idx) => {
    tile.addEventListener("click", () => showLbAt(idx));
  });
  lbPrev?.addEventListener("click", () => showLbAt(lbIndex - 1));
  lbNext?.addEventListener("click", () => showLbAt(lbIndex + 1));
  lbClose?.addEventListener("click", closeLb);
  lb?.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });

  // Touch swipe inside Lightbox
  let touchStartX = 0;
  lb?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lb?.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 45) showLbAt(lbIndex + (dx < 0 ? 1 : -1));
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSheet();
      closeLb();
    }
    if (lb?.classList.contains("is-open")) {
      if (e.key === "ArrowRight") showLbAt(lbIndex + 1);
      if (e.key === "ArrowLeft") showLbAt(lbIndex - 1);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const initLang = params.get("lang") === "ar" ? "ar" : "en";

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    const next = lang === "en" ? "ar" : "en";
    setLanguage(next);
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("lang", next);
      window.history.replaceState({}, "", u);
    } catch {}
  });

  document.querySelectorAll(".bar-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeTab = tab.getAttribute("data-tab");
      document.querySelectorAll(".bar-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      renderBar();
    });
  });

  const board = document.getElementById("logo-board");
  document.querySelectorAll(".board-sw").forEach((sw) => {
    sw.addEventListener("click", () => {
      board?.setAttribute("data-surface", sw.getAttribute("data-surface"));
      document.querySelectorAll(".board-sw").forEach((b) => b.classList.toggle("is-active", b === sw));
    });
  });

  // Header scroll state
  const header = document.getElementById("site-header");
  const hero = document.getElementById("hero");
  const onScroll = () => {
    if (header && hero) header.classList.toggle("is-scrolled", window.scrollY > Math.max(80, hero.offsetHeight - 100));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  const mBtn = document.getElementById("mobile-menu-btn");
  const mDrawer = document.getElementById("mobile-drawer");
  const mClose = document.getElementById("mobile-drawer-close");
  const setDrawer = (open) => {
    mDrawer?.classList.toggle("is-open", open);
    mBtn?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };
  mBtn?.addEventListener("click", () => setDrawer(!mDrawer?.classList.contains("is-open")));
  mClose?.addEventListener("click", () => setDrawer(false));
  mDrawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  setLanguage(initLang);
  initBagTilt();
  initMagneticCursor();
  initSheetAndLightbox();
});
