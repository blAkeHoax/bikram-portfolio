(() => {
"use strict";
const PROFILE = {"full_name":"Bikram Sutradhar","subtitle":"Culinary Arts Trainee & Operations","menu_meta":"4 Spreads · The Culinary Menu","portrait_src":"./assets/bikram-cutout.png","portrait_alt":"Bikram Sutradhar in chef coat","portrait_caption":"BIKRAM SUTRADHAR · CULINARY TRAINEE","tasting_overview":[{"label":"STARTER","title":"Diploma in Culinary Arts","detail":"IIHM Kolkata (Expected 2027)"},{"label":"MAIN COURSE","title":"Operations Management","detail":"IBS Mumbai (Graduated July 2025)"},{"label":"LOGISTICS","title":"Operations & Export Coordination","detail":"Exportify Technologies (8 Months)"},{"label":"EXPEDITE","title":"Available ASAP","detail":"12-Month Culinary Training Program"}],"culinary_modules":[{"slug":"continental","title":"Continental","course_no":"01","icon":"knife","focus":"Classic mise en place, clean sauce foundations, controlled heat, and composed plating.","coursework":["Food production","Precision cutting skills","Food presentation","Kitchen hygiene & safety"],"highlight":"Trained on uniform knife cuts, disciplined station setup, and balanced Western-style plate presentation."},{"slug":"indian","title":"Indian","course_no":"02","icon":"steam","focus":"Layered spice tempering, base gravies, methodical prep sequencing, and regional warmth.","coursework":["Food production","Kitchen hygiene & safety","Precision cutting skills","Basics of F&B service"],"highlight":"Builds consistent masala preparation with careful sanitation and service-ready portioning."},{"slug":"indo-chinese","title":"Indo-Chinese","course_no":"03","icon":"wok","focus":"High-heat stir-frying, crisp aromatic prep, rapid sauce glazing, and timed pickup.","coursework":["Food production","Precision cutting skills","Food presentation","Kitchen hygiene & safety"],"highlight":"Pairs sharp vegetable prep with high-tempo wok coordination and clear team communication."},{"slug":"thai","title":"Thai","course_no":"04","icon":"steam","focus":"Bright sweet-sour-salty-heat balance, delicate herb handling, and vibrant aromatic plates.","coursework":["Food production","Precision cutting skills","Food presentation","Basics of F&B service"],"highlight":"Emphasizes fresh prep precision, clean aromatic reductions, and refined visual contrast."},{"slug":"bulk-cooking","title":"Bulk Cooking","course_no":"05","icon":"pot","focus":"High-volume banquet production, workflow sequencing, hygiene discipline, and batch consistency.","coursework":["Food production","Kitchen hygiene & safety","Basics of F&B service","Business communication"],"highlight":"Combines culinary prep with operations training to keep large-scale kitchen runs organized and safe."},{"slug":"patisserie","title":"Patisserie","course_no":"06","icon":"whisk","focus":"Measured baking ratios, dough and batter discipline, tidy finishing, and delicate plating.","coursework":["Bakery & patisserie","Food presentation","Kitchen hygiene & safety","Precision cutting skills"],"highlight":"Grounded in hands-on bakery & patisserie coursework and a genuine personal passion for baking."}],"coursework_core":["Food production","Precision cutting skills","Bakery & patisserie","Kitchen hygiene & safety","Food presentation","Basics of F&B service","Business communication"],"demo_photos":[{"id":"kiit-fest","title":"KIIT Fest Coverage","venue":"KIIT Fest · Event Photographer","caption":"Captured live stage energy, crowds, and candid festival storytelling.","image_path":""},{"id":"iiit-fest","title":"IIIT Fest Bhubaneswar","venue":"IIIT Fest · Event Photographer","caption":"Documented cultural showcases, lighting moments, and campus highlights.","image_path":""},{"id":"culinary-passions","title":"Baking & Culinary Travel","venue":"Personal Craft & Exploration","caption":"Driven by baking, everyday cooking, and discovering food through travel.","image_path":""}],"interests":["Event Photography","Baking","Cooking","Culinary Travel"],"languages":[{"name":"English","level":"Expert"},{"name":"Bangla","level":"Expert"},{"name":"Hindi","level":"Fluent"}],"strengths":["Good in communication","Team player","Energetic","Fun & enthusiastic","Always up for any tasks","Eager to learn new things"],"education":[{"institution":"IIHM Institute of Hospitality and Skills","location":"Kolkata, West Bengal","program":"Diploma in Culinary Arts","period":"Expected Graduation: 2027","status":"IN PROGRESS","note":"Core studies across food production, precision cutting skills, bakery & patisserie, kitchen hygiene & safety, food presentation, basics of F&B service, and business communication."},{"institution":"IBS Mumbai","location":"Mumbai, India","program":"Operations Management","period":"Graduated: July 2025","status":"COMPLETED","note":"Built a strong foundation in workflow discipline, process coordination, stakeholder communication, and structured problem-solving."}],"experience_company":"Exportify Technologies Pvt. Ltd.","experience_location":"Mumbai, India","experience_role":"Operations & Export Logistics","experience_period":"Feb 2025 – Sep 2025","experience_duration":"8 months","logistics_stages":[{"step":1,"title":"Customer Orders","short_label":"Orders","responsibility":"Intake, verify, and organize incoming customer orders so quantities, schedules, and shipment instructions align before dispatch."},{"step":2,"title":"Vessel Container Booking","short_label":"Booking","responsibility":"Arrange vessel space and container bookings matched to cargo readiness and target departure windows."},{"step":3,"title":"Shipping Line & Port Coordination","short_label":"Port","responsibility":"Coordinate smoothly with shipping lines and port stakeholders to keep container movement, gate-ins, and handovers on track."},{"step":4,"title":"Govt. Portal Document Clearance","short_label":"Clearance","responsibility":"Submit, cross-check, and clear export documentation across government portals with careful accuracy."},{"step":5,"title":"Safe & Timely Delivery","short_label":"Delivery","responsibility":"Follow shipments through final handover to confirm safe, reliable, and on-time delivery to customers."}],"contact":{"availability_pill":"Available ASAP · 12mo Training","availability_full":"Available ASAP · 12-Month Culinary Training Program","location":"West Bengal, India","best_time":"Anytime","phone_display":"+91-9932019167","phone_href":"tel:+919932019167","email":"bikramsutradhar39@gmail.com","email_href":"mailto:bikramsutradhar39@gmail.com"}};

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMobile = () => window.innerWidth < 900;

const spreads = Array.from(document.querySelectorAll(".spread"));
const dockTabs = Array.from(document.querySelectorAll(".dock-tab"));
const dockIndicator = document.getElementById("dock-indicator");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnSpreadView = document.getElementById("btn-view-spread");
const btnGridView = document.getElementById("btn-view-grid");
const toastEl = document.getElementById("toast");

let activeIdx = 0;
let viewMode = "spread";
let wheelAccum = 0;
let wheelLocked = false;
let wheelResetTimer = null;
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
}

function updateDockIndicator() {
  const tab = dockTabs[activeIdx];
  if (!tab || !dockIndicator) return;
  dockIndicator.style.width = `${tab.offsetWidth}px`;
  dockIndicator.style.transform = `translateX(${tab.offsetLeft}px)`;
  dockTabs.forEach((t, i) => t.classList.toggle("is-active", i === activeIdx));
  if (btnPrev) btnPrev.disabled = activeIdx === 0;
  if (btnNext) btnNext.disabled = activeIdx === spreads.length - 1;
}

function applyDeckTransforms() {
  if (isMobile()) {
    spreads.forEach((el, i) => {
      el.classList.toggle("is-active", i === activeIdx);
      el.classList.toggle("is-current-grid", i === activeIdx);
      el.classList.remove("is-peeking");
      el.style.removeProperty("--grid-scale");
    });
    updateDockIndicator();
    return;
  }

  if (viewMode === "grid") {
    spreads.forEach((el, i) => {
      el.classList.toggle("is-active", i === activeIdx);
      el.classList.toggle("is-current-grid", i === activeIdx);
      el.classList.remove("is-peeking");
    });
    requestAnimationFrame(() => {
      spreads.forEach((el) => {
        const w = el.clientWidth;
        if (w > 0) {
          el.style.setProperty("--grid-scale", (w / 1040).toFixed(4));
        }
      });
    });
    updateDockIndicator();
    return;
  }

  spreads.forEach((el, i) => {
    el.style.removeProperty("--grid-scale");
    const d = i - activeIdx;
    const abs = Math.abs(d);
    el.classList.toggle("is-active", d === 0);
    el.classList.toggle("is-peeking", d !== 0);
    el.classList.toggle("is-current-grid", d === 0);

    if (d === 0) {
      el.style.zIndex = "40";
      el.style.opacity = "1";
      el.style.filter = "none";
      el.style.transform = "translate3d(0px, 0px, 0px) scale(1) rotateY(0deg)";
    } else {
      const sign = d < 0 ? -1 : 1;
      const tx = sign * (82 + abs * 44);
      const tz = -abs * 120;
      const sc = Math.max(0.76, 1 - abs * 0.085);
      const ry = -sign * Math.min(18, 7 + abs * 4);
      const ty = abs * 6;
      el.style.zIndex = String(36 - abs * 6);
      el.style.opacity = String(Math.max(0.32, 0.78 - abs * 0.16));
      el.style.filter = `brightness(${Math.max(0.76, 0.94 - abs * 0.05)})`;
      el.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) scale(${sc}) rotateY(${ry}deg)`;
    }
  });
  updateDockIndicator();
}

function goToSpread(idx, scrollMobile = true) {
  const next = Math.max(0, Math.min(spreads.length - 1, idx));
  activeIdx = next;
  if (viewMode === "grid") {
    setViewMode("spread");
  } else {
    applyDeckTransforms();
  }
  if (isMobile() && scrollMobile) {
    spreads[next].scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  }
}

function setViewMode(mode) {
  viewMode = mode;
  document.body.setAttribute("data-view", mode);
  const isGrid = mode === "grid";
  btnSpreadView.classList.toggle("is-active", !isGrid);
  btnSpreadView.setAttribute("aria-pressed", String(!isGrid));
  btnGridView.classList.toggle("is-active", isGrid);
  btnGridView.setAttribute("aria-pressed", String(isGrid));
  applyDeckTransforms();
}

btnSpreadView.addEventListener("click", () => setViewMode("spread"));
btnGridView.addEventListener("click", () => setViewMode("grid"));
btnPrev.addEventListener("click", () => goToSpread(activeIdx - 1));
btnNext.addEventListener("click", () => goToSpread(activeIdx + 1));

dockTabs.forEach((tab) => {
  tab.addEventListener("click", () => goToSpread(Number(tab.dataset.goto)));
});
document.querySelectorAll("[data-jump]").forEach((btn) => {
  btn.addEventListener("click", () => goToSpread(Number(btn.dataset.jump)));
});

spreads.forEach((sp, i) => {
  sp.addEventListener("click", () => {
    if (viewMode === "grid") {
      activeIdx = i;
      setViewMode("spread");
    } else if (!isMobile() && i !== activeIdx) {
      goToSpread(i);
    }
  });
});

// Wheel / trackpad navigation with delta accumulation and cooldown lock
function isScrollableAncestor(el) {
  let node = el;
  while (node && node !== document.body) {
    if (node.tagName === "TEXTAREA" || node.tagName === "INPUT") return true;
    const style = window.getComputedStyle(node);
    const canScroll = /(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 2;
    if (canScroll) return true;
    node = node.parentElement;
  }
  return false;
}

window.addEventListener("wheel", (e) => {
  if (isMobile() || viewMode === "grid" || !lightbox.hidden) return;
  if (isScrollableAncestor(e.target)) return;
  const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (Math.abs(delta) < 4) return;
  e.preventDefault();
  if (wheelLocked) return;
  wheelAccum += delta;
  clearTimeout(wheelResetTimer);
  wheelResetTimer = setTimeout(() => { wheelAccum = 0; }, 160);
  if (Math.abs(wheelAccum) >= 58) {
    const dir = wheelAccum > 0 ? 1 : -1;
    wheelAccum = 0;
    wheelLocked = true;
    goToSpread(activeIdx + dir, false);
    setTimeout(() => { wheelLocked = false; }, 560);
  }
}, { passive: false });

// Keyboard shortcuts
window.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA") return;
  if (e.key === "Escape") {
    if (!lightbox.hidden) { closeLightbox(); return; }
    if (viewMode === "grid") { setViewMode("spread"); return; }
  }
  if (e.key === "g" || e.key === "G") {
    setViewMode(viewMode === "grid" ? "spread" : "grid");
    return;
  }
  if (e.key === "ArrowRight") goToSpread(activeIdx + 1);
  if (e.key === "ArrowLeft") goToSpread(activeIdx - 1);
  if (e.key >= "1" && e.key <= "4") goToSpread(Number(e.key) - 1);
});

// Touch swipe support for mobile
let touchStartX = 0;
let touchStartY = 0;
document.addEventListener("touchstart", (e) => {
  const t = e.changedTouches[0];
  touchStartX = t.clientX;
  touchStartY = t.clientY;
}, { passive: true });
document.addEventListener("touchend", (e) => {
  if (!isMobile() || !lightbox.hidden) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStartX;
  const dy = t.clientY - touchStartY;
  if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    goToSpread(activeIdx + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

// 3-layer pointer parallax on Spread 01 hero portrait stack
const heroStage = document.getElementById("hero-stage");
const heroLayers = heroStage ? Array.from(heroStage.querySelectorAll(".hero-layer")) : [];
if (heroStage && !prefersReduced) {
  const spread0 = document.getElementById("spread-0");
  spread0.addEventListener("pointermove", (e) => {
    if (activeIdx !== 0 || viewMode === "grid" || isMobile()) return;
    const rect = heroStage.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width || 1);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height || 1);
    heroLayers.forEach((layer) => {
      const depth = Number(layer.dataset.depth || 0.02);
      const tx = Math.max(-18, Math.min(18, nx * depth * 420));
      const ty = Math.max(-14, Math.min(14, ny * depth * 320));
      layer.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
    });
  });
  spread0.addEventListener("pointerleave", () => {
    heroLayers.forEach((layer) => { layer.style.transform = "translate3d(0, 0, 0)"; });
  });
}

// Spread 02: Interactive cuisine module selector
const modulePills = Array.from(document.querySelectorAll(".cuisine-pill"));
const detailBox = document.getElementById("module-detail");
const detailCourse = document.getElementById("detail-course");
const detailTitle = document.getElementById("detail-title");
const detailFocus = document.getElementById("detail-focus");
const detailHighlight = document.getElementById("detail-highlight");
const detailTags = document.getElementById("detail-tags");

function selectModule(idx) {
  const m = PROFILE.culinary_modules[idx];
  if (!m) return;
  modulePills.forEach((btn, i) => {
    const active = i === idx;
    btn.classList.toggle("is-selected", active);
    btn.setAttribute("aria-selected", String(active));
  });
  detailBox.classList.add("is-swapping");
  setTimeout(() => {
    detailCourse.textContent = `MODULE ${m.course_no}`;
    detailTitle.textContent = m.title;
    detailFocus.textContent = m.focus;
    detailHighlight.textContent = m.highlight;
    detailTags.textContent = "";
    m.coursework.forEach((cw) => {
      const span = document.createElement("span");
      span.className = "micro-tag";
      span.textContent = cw;
      detailTags.appendChild(span);
    });
    detailBox.classList.remove("is-swapping");
  }, prefersReduced ? 0 : 120);
}
modulePills.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    selectModule(Number(btn.dataset.module));
  });
});

// Spread 02: Demo card lightbox
const lightbox = document.getElementById("lightbox");
const lbMedia = document.getElementById("lightbox-media");
const lbTitle = document.getElementById("lightbox-title");
const lbCaption = document.getElementById("lightbox-caption");

function openLightbox(src, title, caption) {
  lbMedia.textContent = "";
  if (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = title;
    lbMedia.appendChild(img);
  } else {
    const ph = document.createElement("div");
    ph.className = "lightbox-placeholder";
    ph.textContent = "Place photo files in assets/demos/ and run blood run -- build";
    lbMedia.appendChild(ph);
  }
  lbTitle.textContent = title;
  lbCaption.textContent = caption;
  lightbox.hidden = false;
}
function closeLightbox() { lightbox.hidden = true; }

document.querySelectorAll(".demo-card").forEach((card) => {
  card.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxTitle, card.dataset.lightboxCaption);
  });
});
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.querySelectorAll("[data-close-lightbox]").forEach((el) => el.addEventListener("click", closeLightbox));

// Spread 03: Exportify 5-station cargo vessel track
const stationBtns = Array.from(document.querySelectorAll(".station-btn"));
const vessel = document.getElementById("cargo-vessel");
const progressLine = document.getElementById("cargo-progress-line");
const stageBox = document.getElementById("stage-detail");
const stageStep = document.getElementById("stage-step");
const stageTitle = document.getElementById("stage-title");
const stageDesc = document.getElementById("stage-desc");
const stationXs = [40, 145, 250, 355, 460];

function selectStage(idx) {
  const st = PROFILE.logistics_stages[idx];
  if (!st) return;
  const x = stationXs[idx] || 40;
  vessel.setAttribute("transform", `translate(${x}, 26)`);
  progressLine.setAttribute("x2", String(x));
  stationBtns.forEach((btn, i) => {
    btn.classList.toggle("is-active", i === idx);
    btn.classList.toggle("is-done", i <= idx);
  });
  stageBox.classList.add("is-swapping");
  setTimeout(() => {
    stageStep.textContent = `STAGE ${st.step} OF 5`;
    stageTitle.textContent = st.title;
    stageDesc.textContent = st.responsibility;
    stageBox.classList.remove("is-swapping");
  }, prefersReduced ? 0 : 100);
}
stationBtns.forEach((btn) => {
  const idx = Number(btn.dataset.stage);
  btn.addEventListener("click", (e) => { e.stopPropagation(); selectStage(idx); });
  btn.addEventListener("mouseenter", () => selectStage(idx));
});

// Spread 04: Copy chips with self-drawing SVG checkmark
document.querySelectorAll(".copy-chip").forEach((chip) => {
  chip.addEventListener("click", async (e) => {
    e.stopPropagation();
    const val = chip.dataset.copy || "";
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    const label = chip.querySelector(".copy-label");
    chip.classList.add("is-copied");
    if (label) label.textContent = "Copied!";
    showToast(`Copied ${val}`);
    setTimeout(() => {
      chip.classList.remove("is-copied");
      if (label) label.textContent = "Copy";
    }, 1800);
  });
});

// Spread 04: Guestbook form (Blood /api/feedback with graceful localStorage + mailto fallback)
const form = document.getElementById("guestbook-form");
const errEl = document.getElementById("form-error");
const stampEl = document.getElementById("sent-stamp");
const notesList = document.getElementById("notes-list");
const notesMode = document.getElementById("notes-mode");
const mailtoLink = document.getElementById("mailto-fallback");
const STORAGE_KEY = "bikram_menu_feedback_v1";

function renderNotes(entries) {
  notesList.textContent = "";
  if (!entries || entries.length === 0) {
    const empty = document.createElement("div");
    empty.className = "note-card";
    empty.textContent = "No notes yet — be the first to sign Bikram's guestbook.";
    notesList.appendChild(empty);
    return;
  }
  entries.slice(-6).reverse().forEach((item) => {
    const card = document.createElement("div");
    card.className = "note-card";
    const head = document.createElement("div");
    const who = document.createElement("strong");
    who.textContent = item.name || "Guest";
    head.appendChild(who);
    if (item.role) {
      const r = document.createElement("small");
      r.textContent = `· ${item.role}`;
      head.appendChild(r);
    }
    const p = document.createElement("p");
    p.textContent = item.message || "";
    card.appendChild(head);
    card.appendChild(p);
    notesList.appendChild(card);
  });
}

function readLocalNotes() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { return []; }
}
function saveLocalNote(entry) {
  const arr = readLocalNotes();
  arr.push(entry);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch {}
  return arr;
}

async function loadNotes() {
  try {
    const res = await fetch("/api/feedback", { headers: { Accept: "application/json" } });
    if (res.ok) {
      const data = await res.json();
      notesMode.textContent = "Live Server";
      renderNotes(data.entries || []);
      return;
    }
  } catch {}
  notesMode.textContent = "Local Drafts";
  renderNotes(readLocalNotes());
}

function playStamp() {
  stampEl.classList.remove("is-stamped");
  void stampEl.offsetWidth;
  stampEl.classList.add("is-stamped");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  e.stopPropagation();
  const name = document.getElementById("fb-name").value.trim();
  const role = document.getElementById("fb-role").value.trim();
  const email = document.getElementById("fb-email").value.trim();
  const message = document.getElementById("fb-message").value.trim();

  if (!name || !email || !email.includes("@") || !message) {
    errEl.textContent = "Please fill in your name, a valid email, and a message.";
    return;
  }
  errEl.textContent = "";

  const subject = encodeURIComponent(`Culinary Menu Inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\n— ${name}${role ? ` (${role})` : ""}\n${email}`);
  mailtoLink.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;

  const payload = { name, role, email, message };
  try {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.status === 201) {
      playStamp();
      showToast("Note sent to Bikram's guestbook!");
      form.reset();
      await loadNotes();
      return;
    }
    if (res.status === 400) {
      const bad = await res.json().catch(() => ({}));
      errEl.textContent = bad.error || "Please check the required fields.";
      return;
    }
  } catch {}

  const updated = saveLocalNote(payload);
  notesMode.textContent = "Local Drafts";
  renderNotes(updated);
  playStamp();
  showToast("Saved locally — click 'Open in Mail' to send directly.");
  form.reset();
});

window.addEventListener("resize", () => applyDeckTransforms());
applyDeckTransforms();
loadNotes();
})();
