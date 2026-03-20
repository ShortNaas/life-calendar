"use strict";

/* ── ICONS (Lucide paths) ──────────────────────────────── */
const ICON_PATHS = {
  star: `<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>`,
  heart: `<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>`,
  cake: `<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><line x1="2" y1="21" x2="22" y2="21"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/>`,
  smile: `<circle cx="12" cy="12" r="10"/><path d="M8 13s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>`,
  "graduation-cap": `<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>`,
  briefcase: `<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>`,
  plane: `<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21 4 21 4s-2 0-3.5 1.5L14 9 5.8 6.2c-.5-.2-1.1.1-1.3.6l-.1.2c-.2.5 0 1.1.4 1.4L8 10l-2 2-2-1-1 1 2 2 2 2 1-1-1-2 2-2 2.2 3.2c.4.4 1 .6 1.4.4l.2-.1c.6-.2.8-.8.6-1.3z"/>`,
  music: `<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>`,
  "palm-tree": `<path d="M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4"/><path d="M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3"/><path d="M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35z"/><path d="M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14"/>`,
  trophy: `<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 22V18"/><path d="M14 22V18"/><path d="M6 2h12v7a6 6 0 0 1-6 6 6 6 0 0 1-6-6V2z"/>`,
  "book-open": `<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>`,
  home: `<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>`,
  baby: `<path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>`,
  sun: `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`,
  flame: `<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`,
  target: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
  lightbulb: `<line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>`,
  zap: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
  flag: `<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>`,
  award: `<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>`,
  "map-pin": `<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>`,
  activity: `<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>`,
  coffee: `<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>`,
  camera: `<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>`,
  moon: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`,
  mountain: `<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>`,
  leaf: `<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>`,
  anchor: `<circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/>`,
  gift: `<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>`,
  pen: `<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>`,
  diamond: `<path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z"/>`,
  snowflake: `<line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/><path d="m20 16-4-4 4-4"/><path d="m4 8 4 4-4 4"/><path d="m16 4-4 4-4-4"/><path d="m8 20 4-4 4 4"/>`,
  compass: `<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>`,
  crown: `<path d="M2 4l3 12h14l3-12-6 7-4-7-4 7-6-7z"/><line x1="2" y1="20" x2="22" y2="20"/>`,
  umbrella: `<path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7"/>`,
  clock: `<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>`,
  glasses: `<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M2 15h0"/><path d="M22 15h0"/><path d="M10 15a2 2 0 0 1 2-2 2 2 0 0 1 2 2"/>`,
  bike: `<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>`,
};
const ICON_LIST = [
  { id: "star", label: "Star" },
  { id: "heart", label: "Heart" },
  { id: "cake", label: "Birthday" },
  { id: "smile", label: "Happy" },
  { id: "graduation-cap", label: "Graduation" },
  { id: "briefcase", label: "Work" },
  { id: "plane", label: "Travel" },
  { id: "music", label: "Music" },
  { id: "palm-tree", label: "Vacation" },
  { id: "trophy", label: "Trophy" },
  { id: "book-open", label: "Study" },
  { id: "home", label: "Home" },
  { id: "baby", label: "Baby" },
  { id: "sun", label: "Summer" },
  { id: "flame", label: "Fire" },
  { id: "target", label: "Goal" },
  { id: "lightbulb", label: "Idea" },
  { id: "zap", label: "Energy" },
  { id: "flag", label: "Milestone" },
  { id: "award", label: "Award" },
  { id: "map-pin", label: "Location" },
  { id: "activity", label: "Activity" },
  { id: "coffee", label: "Coffee" },
  { id: "camera", label: "Camera" },
  { id: "moon", label: "Night" },
  { id: "mountain", label: "Mountain" },
  { id: "leaf", label: "Nature" },
  { id: "anchor", label: "Anchor" },
  { id: "gift", label: "Gift" },
  { id: "pen", label: "Writing" },
  { id: "diamond", label: "Diamond" },
  { id: "snowflake", label: "Winter" },
  { id: "compass", label: "Compass" },
  { id: "crown", label: "Crown" },
  { id: "umbrella", label: "Umbrella" },
  { id: "clock", label: "Time" },
  { id: "glasses", label: "Wisdom" },
  { id: "bike", label: "Cycling" },
];
function iconSvg(id, sz = 16, color = "currentColor") {
  const p = ICON_PATHS[id];
  if (!p) return "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${sz}" height="${sz}" viewBox="0 0 24 24"
    fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}

/* ── PALETTE ───────────────────────────────────────────── */
const PALETTE = [
  "#2d2d2d",
  "#555555",
  "#888888",
  "#b0b0b0",
  "#2e7d32",
  "#00897b",
  "#0288d1",
  "#5c6bc0",
  "#c2185b",
  "#e64a19",
  "#ef6c00",
  "#f9a825",
];

/* ── CONSTANTS ─────────────────────────────────────────── */
const WEEKS_PER_YEAR = 52,
  HALF = 26,
  MS_DAY = 86_400_000,
  MS_WEEK = 7 * MS_DAY,
  BASE_CELL = 14;

// Discrete zoom levels: 1 is your “A4 / fit” size, then 5 zoom-ins
const ZOOM_LEVELS = [1, 1.4, 1.8, 2.3, 3, 3.7];

/* ── STATE ─────────────────────────────────────────────── */
const S = {
  birthdate: null,
  lifespan: 90,
  user: null,
  zoom: 1,
  activeCalId: null,
  calendars: [],
  // Active cal working copy
  shadeColor: "#888888",
  events: [],
  cellShape: "rounded",
  labelName: null,
  labelIcon: null,
  calName: "My Life",
  // Derived
  _birthMS: null,
  _todayMS: null,
  _eventsParsed: [],
  // UI
  _selColor: PALETTE[4],
  _selSymbol: ICON_LIST[0].id,
  _editingId: null,
  _authMode: "signin",
  _panelYear: 0,
  _panelWeek: 1,
  _quickColor: PALETTE[4],
  _quickSymbol: ICON_LIST[0].id,
  _selLabelIcon: null,
};
const DP = {};

/* ── CALENDAR DATA HELPERS ─────────────────────────────── */
function defaultCal() {
  return {
    id: genId(),
    name: "My Life",
    birthdate: null, // ← per-calendar
    shadeColor: "#888888",
    cellShape: "rounded",
    events: [],
    labelName: null,
    labelIcon: null,
  };
}
function getCal() {
  return (
    S.calendars.find((c) => c.id === S.activeCalId) || S.calendars[0] || null
  );
}
function syncToActiveCal() {
  const cal = getCal();
  if (!cal) return;
  cal.birthdate = S.birthdate; // ← per-calendar
  cal.shadeColor = S.shadeColor;
  cal.events = S.events;
  cal.cellShape = S.cellShape;
  cal.labelName = S.labelName;
  cal.labelIcon = S.labelIcon;
  cal.name = S.calName;
}
function loadFromCal(calId) {
  const cal = S.calendars.find((c) => c.id === calId);
  if (!cal) return;
  S.birthdate = cal.birthdate ?? null; // ← per-calendar
  S.shadeColor = cal.shadeColor || "#888888";
  S.events = Array.isArray(cal.events) ? cal.events : [];
  S.cellShape = cal.cellShape || "rounded";
  S.labelName = cal.labelName || null;
  S.labelIcon = cal.labelIcon || null;
  S.calName = cal.name || "My Calendar";
}

/* ── INIT ──────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  loadLocal();
  DP.birth = new DatePicker({
    host: document.getElementById("dp-birthdate"),
    placeholder: "Select your birthdate",
    max: new Date().toISOString().slice(0, 10),
    value: S.birthdate,
  });
  applyCellShape(S.cellShape);
  bindListeners();
  initAuth();
  if (!S.birthdate) showModal("birthdateModal");
  else renderCalendar();
  window.addEventListener("resize", () =>
    requestAnimationFrame(renderEventLabels),
  );
});

/* ── LOCAL STORAGE ─────────────────────────────────────── */
function loadLocal() {
  try {
    const raw = localStorage.getItem("lifecal_v1");
    if (!raw) {
      initDefaultCals();
      return;
    }
    const d = JSON.parse(raw);
    if (d.lifespan) S.lifespan = d.lifespan;

    if (Array.isArray(d.calendars) && d.calendars.length) {
      // ── migration: old saves had a global birthdate, push it into calendars ──
      if (d.birthdate) {
        d.calendars.forEach((cal) => {
          if (!cal.birthdate) cal.birthdate = d.birthdate;
        });
      }
      S.calendars = d.calendars;
      S.activeCalId = d.activeCalId || d.calendars[0].id;
    } else {
      // ── very old single-cal format ──
      const cal = defaultCal();
      if (d.birthdate) cal.birthdate = d.birthdate;
      if (d.events) cal.events = d.events;
      if (d.shadeColor) cal.shadeColor = d.shadeColor;
      S.calendars = [cal];
      S.activeCalId = cal.id;
    }
    loadFromCal(S.activeCalId);
  } catch (e) {
    console.warn("loadLocal:", e);
    initDefaultCals();
  }
}
function initDefaultCals() {
  const cal = defaultCal();
  S.calendars = [cal];
  S.activeCalId = cal.id;
  loadFromCal(cal.id);
}
function saveLocal() {
  syncToActiveCal();
  try {
    localStorage.setItem(
      "lifecal_v1",
      JSON.stringify({
        lifespan: S.lifespan, // birthdate is now ONLY inside each calendar object
        activeCalId: S.activeCalId,
        calendars: S.calendars,
      }),
    );
  } catch (e) {
    console.warn("saveLocal:", e);
  }
}

/* ── SUPABASE ──────────────────────────────────────────── */
function getSb() {
  return window._sb || null;
}
function sbReady() {
  return !!getSb();
}

function initAuth() {
  const sb = getSb();
  if (!sb) return;
  sb.auth.onAuthStateChange((event, session) => {
    S.user = session?.user ?? null;
    updateAccountUI();
    if (S.user && (event === "SIGNED_IN" || event === "INITIAL_SESSION"))
      loadCloud();
  });
}
async function loadCloud() {
  const sb = getSb();
  if (!S.user || !sb) return;
  try {
    const { data, error } = await sb
      .from("profiles")
      .select("*")
      .eq("user_id", S.user.id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return;
    if (data.lifespan) S.lifespan = data.lifespan;
    if (Array.isArray(data.calendars) && data.calendars.length) {
      // migrate old global birthdate into calendars that lack one
      if (data.birthdate) {
        data.calendars.forEach((cal) => {
          if (!cal.birthdate) cal.birthdate = data.birthdate;
        });
      }
      S.calendars = data.calendars;
      S.activeCalId = data.active_cal_id || data.calendars[0].id;
      loadFromCal(S.activeCalId);
    }
    saveLocal();
    renderCalendar();
    toast("Calendar loaded ✓");
  } catch (e) {
    console.error("loadCloud:", e);
  }
}
async function saveCloud() {
  const sb = getSb();
  if (!S.user) {
    toast("Sign in to save to the cloud");
    return;
  }
  if (!sb) {
    toast("Supabase not configured");
    return;
  }
  syncToActiveCal();
  try {
    const { error } = await sb.from("profiles").upsert(
      {
        user_id: S.user.id,
        lifespan: S.lifespan,
        // birthdate no longer stored at the top level — it lives in each calendar
        active_cal_id: S.activeCalId,
        calendars: S.calendars,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" },
    );
    if (error) throw error;
    toast("Saved to cloud ✓");
  } catch (e) {
    console.error("saveCloud:", e);
    toast("Error saving — try again");
  }
}
function updateAccountUI() {
  const in_ = !!S.user;
  toggleEl("signedInView", in_);
  toggleEl("signedOutView", !in_);
  if (in_) {
    setText("userEmailDisplay", S.user.email || "Signed in");
    document.getElementById("openAccount").classList.add("active");
  } else {
    document.getElementById("openAccount").classList.remove("active");
  }
}
async function doAuth() {
  const sb = getSb();
  if (!sb) {
    toast("Supabase not configured");
    return;
  }
  const email = val("authEmail"),
    password = val("authPassword");
  const errEl = document.getElementById("authError");
  errEl.classList.add("hidden");
  try {
    if (S._authMode === "signup") {
      const { error } = await sb.auth.signUp({ email, password });
      if (error) throw error;
      hideModal("accountModal");
      toast("Check your email to confirm ✓");
    } else {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      hideModal("accountModal");
      toast("Signed in ✓");
    }
  } catch (err) {
    errEl.textContent = authErr(err.message);
    errEl.classList.remove("hidden");
  }
}
async function doGoogle() {
  const sb = getSb();
  if (!sb) {
    toast("Supabase not configured");
    return;
  }
  const { error } = await sb.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: location.origin + location.pathname },
  });
  if (error) toast("Google sign-in failed");
}
async function doSignOut() {
  const sb = getSb();
  if (!sb) return;
  await sb.auth.signOut();
  toast("Signed out");
  hideModal("accountModal");
}
function authErr(m) {
  if (!m) return "Authentication failed.";
  const l = m.toLowerCase();
  if (l.includes("invalid login") || l.includes("invalid credentials"))
    return "Invalid email or password";
  if (l.includes("already registered")) return "Email already registered";
  if (l.includes("password") && l.includes("least"))
    return "Password must be at least 6 characters";
  if (l.includes("rate limit")) return "Too many attempts — please wait";
  return m;
}

/* ── CALENDARS ─────────────────────────────────────────── */
function switchCalendar(calId) {
  if (calId === S.activeCalId) return;
  syncToActiveCal();
  S.activeCalId = calId;
  loadFromCal(calId);
  applyCellShape(S.cellShape);
  renderCalendar();
  saveLocal();
  // If the new calendar has no birthdate, nudge the user toward Settings
  toast(
    S.birthdate
      ? `Switched to "${S.calName}"`
      : `Switched to "${S.calName}" — set a birthdate in Settings`,
  );
}
function createCalendar(name) {
  const cal = defaultCal();
  cal.name = name || "New Calendar";
  cal.birthdate = S.birthdate; // inherit current calendar's birthdate as a sensible default
  syncToActiveCal();
  S.calendars.push(cal);
  S.activeCalId = cal.id;
  loadFromCal(cal.id);
  applyCellShape(S.cellShape);
  renderCalendar();
  saveLocal();
  toast(`"${cal.name}" created ✓`);
}

/* Calendar dropdown */
let _calOpen = false;
function openCalDropdown() {
  const drop = document.getElementById("calDropdown");
  if (_calOpen) {
    drop.classList.add("hidden");
    _calOpen = false;
    document.removeEventListener("click", _calOutside);
    return;
  }
  const list = document.getElementById("calDropdownList");
  list.innerHTML = "";
  S.calendars.forEach((cal) => {
    const item = mk(
      "div",
      "cal-dropdown-item" + (cal.id === S.activeCalId ? " active" : ""),
    );
    item.innerHTML = `<span>${esc(cal.name)}</span>${cal.id === S.activeCalId ? '<span class="cal-dropdown-check">✓</span>' : ""}`;
    item.onclick = () => {
      closeCalDropdown();
      switchCalendar(cal.id);
    };
    list.appendChild(item);
  });
  const btn = document.getElementById("calSwitcherBtn");
  const r = btn.getBoundingClientRect();
  drop.style.right = `${window.innerWidth - r.right}px`;
  drop.style.top = `${r.bottom + 4}px`;
  drop.style.left = "auto";
  drop.classList.remove("hidden");
  _calOpen = true;
  setTimeout(() => document.addEventListener("click", _calOutside), 0);
}
function _calOutside(e) {
  if (
    !document.getElementById("calDropdown").contains(e.target) &&
    e.target.id !== "calSwitcherBtn"
  )
    closeCalDropdown();
}
function closeCalDropdown() {
  document.getElementById("calDropdown").classList.add("hidden");
  document.removeEventListener("click", _calOutside);
  _calOpen = false;
}

/* ── CELL SHAPE ────────────────────────────────────────── */
function applyCellShape(shape) {
  S.cellShape = shape || "rounded";
  const map = { square: "0px", rounded: "3px", circle: "50%" };
  document.documentElement.style.setProperty(
    "--cell-radius",
    map[S.cellShape] || "3px",
  );
}

let _shapeOpen = false;
function openShapePicker() {
  const picker = document.getElementById("shapePicker");
  if (_shapeOpen) {
    picker.classList.add("hidden");
    _shapeOpen = false;
    document.removeEventListener("click", _shapeOutside);
    return;
  }
  picker
    .querySelectorAll(".shape-opt")
    .forEach((b) =>
      b.classList.toggle("active", b.dataset.shape === S.cellShape),
    );
  const btn = document.getElementById("shapeBtn"),
    r = btn.getBoundingClientRect();
  picker.style.right = `${window.innerWidth - r.right}px`;
  picker.style.top = `${r.bottom + 4}px`;
  picker.style.left = "auto";
  picker.classList.remove("hidden");
  _shapeOpen = true;
  setTimeout(() => document.addEventListener("click", _shapeOutside), 0);
}
function _shapeOutside(e) {
  if (
    !document.getElementById("shapePicker").contains(e.target) &&
    e.target.id !== "shapeBtn"
  ) {
    document.getElementById("shapePicker").classList.add("hidden");
    document.removeEventListener("click", _shapeOutside);
    _shapeOpen = false;
  }
}

/* ── ZOOM ──────────────────────────────────────────────── */
function applyZoom() {
  const page = document.getElementById("calendarPage");
  const wrapper = document.getElementById("calendarWrapper");
  if (!page || !wrapper) return;

  // 1) remember where the viewport center is *relative* to the page
  const prevW = wrapper.scrollWidth;
  const prevH = wrapper.scrollHeight;

  const centerX = page.scrollLeft + page.clientWidth / 2;
  const centerY = page.scrollTop + page.clientHeight / 2;

  const relX = prevW ? centerX / prevW : 0.5;
  const relY = prevH ? centerY / prevH : 0.5;

  // 2) apply zoom to cell size + gap
  const sz = Math.max(6, Math.round(BASE_CELL * S.zoom));
  const gp = Math.max(1, Math.round(2 * S.zoom));

  document.documentElement.style.setProperty("--cell-size", sz + "px");
  document.documentElement.style.setProperty("--cell-gap", gp + "px");

  // 3) after layout updates, scroll so we keep looking at the same place
  requestAnimationFrame(() => {
    const newW = wrapper.scrollWidth;
    const newH = wrapper.scrollHeight;

    const newCenterX = newW * relX;
    const newCenterY = newH * relY;

    page.scrollLeft = newCenterX - page.clientWidth / 2;
    page.scrollTop = newCenterY - page.clientHeight / 2;

    renderEventLabels();
  });
}

/* ── CALENDAR RENDERING ────────────────────────────────── */
function precompute() {
  S._birthMS = S.birthdate
    ? new Date(S.birthdate + "T00:00:00").getTime()
    : null;
  S._todayMS = new Date().setHours(0, 0, 0, 0);
  S._eventsParsed = S.events.map((e) => ({
    ...e,
    _s: new Date(e.startDate + "T00:00:00").getTime(),
    _e: new Date(e.endDate + "T00:00:00").getTime(),
  }));
}

function renderCalendar() {
  precompute();
  document.documentElement.style.setProperty("--shade-color", S.shadeColor);

  let html = '<div class="calendar-wrapper" id="calendarWrapper">';

  // ── heading above the grid, centred ──
  if (S.labelName) {
    html += `<div class="cal-heading">
      ${S.labelIcon ? `<span class="cal-heading-icon">${iconSvg(S.labelIcon, 28)}</span>` : ""}
      <span>${esc(S.labelName)}</span>
    </div>`;
  }

  html += buildHeaderHTML();
  html += '<div class="cal-body">';
  // no cal-label column any more
  html +=
    '<div class="years-vert"><div class="years-vert-text">YEARS</div></div>';
  html += '<div class="cal-rows">';
  for (let y = 0; y < S.lifespan; y++) {
    if (y > 0 && y % 10 === 0) html += '<div class="decade-gap"></div>';
    html += buildRowHTML(y);
  }
  html += "</div></div></div>";

  document.getElementById("calendarPage").innerHTML = html;
  requestAnimationFrame(renderEventLabels);
}

/* fix header spacer width to match the wider label column (60 px) */
function buildHeaderHTML() {
  // corner width = years-vert + year-num + margin (no label column now)
  let h = '<div class="cal-header">';
  h +=
    '<div class="cal-header-corner"><span class="weeks-main-label">WEEKS →</span></div>';
  h += '<div class="week-nums">';
  for (let w = 1; w <= HALF; w++) h += `<div class="wk-n">${w}</div>`;
  h += '</div><div class="header-half-gap"></div><div class="week-nums">';
  for (let w = HALF + 1; w <= WEEKS_PER_YEAR; w++)
    h += `<div class="wk-n">${w}</div>`;
  h += "</div></div>";
  return h;
}

function buildRowHTML(y) {
  let h = `<div class="year-row"><div class="year-num">${y}</div>`;
  h += '<div class="weeks-half">';
  for (let w = 1; w <= HALF; w++) h += buildCellHTML(y, w);
  h += '</div><div class="row-gap"></div><div class="weeks-half">';
  for (let w = HALF + 1; w <= WEEKS_PER_YEAR; w++) h += buildCellHTML(y, w);
  h += "</div></div>";
  return h;
}
function buildCellHTML(year, week) {
  if (!S._birthMS)
    return `<div class="week-cell" data-y="${year}" data-w="${week}"></div>`;
  const startMS = S._birthMS + (year * WEEKS_PER_YEAR + week - 1) * MS_WEEK;
  const endMS = startMS + 6 * MS_DAY;
  const lived = startMS <= S._todayMS;
  const current = lived && endMS >= S._todayMS;
  const evts = S._eventsParsed.filter((e) => e._s <= endMS && e._e >= startMS);

  let cls = "week-cell",
    style = "",
    inner = "";
  if (evts.length > 0) {
    const ev = evts[0];
    cls += " has-event";
    if (lived) {
      style = `background:${ev.color};`;
      inner = ev.symbol
        ? `<span class="cell-icon" style="color:white">${iconSvg(ev.symbol, 12)}</span>`
        : "";
    } else {
      style = `background:${hexRgba(ev.color, 0.12)};border-color:${ev.color};`;
      inner = ev.symbol
        ? `<span class="cell-icon" style="color:${ev.color}">${iconSvg(ev.symbol, 12)}</span>`
        : "";
    }
  } else if (lived) {
    cls += " lived";
  }
  if (current) cls += " current-week";
  return `<div class="${cls}" style="${style}" data-y="${year}" data-w="${week}">${inner}</div>`;
}

/* ── EVENT NAME LABELS (white space to the right) ───────── */
function renderEventLabels() {
  const old = document.getElementById("evtLabels");
  if (old) old.remove();
  if (!S._birthMS || !S._eventsParsed.length) return;
  const wrapper = document.getElementById("calendarWrapper");
  if (!wrapper) return;

  const ref = document.querySelector('.week-cell[data-y="0"][data-w="52"]');
  if (!ref) return;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.id = "evtLabels";
  svg.style.cssText =
    "position:absolute;top:0;left:0;overflow:visible;pointer-events:none;z-index:5;";
  svg.setAttribute("width", wrapper.scrollWidth);
  svg.setAttribute("height", wrapper.scrollHeight);

  const wRect = wrapper.getBoundingClientRect();
  const gridRightX = ref.getBoundingClientRect().right - wRect.left + 24;

  // ── Group events by their starting year so same-year events share one label ──
  const byYear = new Map();
  S._eventsParsed.forEach((evt) => {
    const ft = Math.floor((evt._s - S._birthMS) / MS_WEEK);
    const fy = Math.min(Math.floor(ft / WEEKS_PER_YEAR), S.lifespan - 1);
    if (!byYear.has(fy)) byYear.set(fy, []);
    byYear.get(fy).push(evt);
  });

  const usedY = [];

  byYear.forEach((evts, year) => {
    // Vertical anchor = centre of the first event's starting cell in that year
    const ft = Math.floor((evts[0]._s - S._birthMS) / MS_WEEK);
    const fy = Math.min(Math.floor(ft / WEEKS_PER_YEAR), S.lifespan - 1);
    const fw = Math.min((ft % WEEKS_PER_YEAR) + 1, WEEKS_PER_YEAR);
    const cell = document.querySelector(
      `.week-cell[data-y="${fy}"][data-w="${fw}"]`,
    );
    if (!cell) return;

    const cRect = cell.getBoundingClientRect();
    let y = cRect.top - wRect.top + cRect.height / 2;

    // Nudge down if this y is too close to a previously placed label
    while (usedY.some((uy) => Math.abs(uy - y) < 14)) y += 14;
    usedY.push(y);

    const x = gridRightX;
    const txt = document.createElementNS(ns, "text");
    txt.setAttribute("x", x);
    txt.setAttribute("y", y);
    txt.setAttribute("font-size", "10");
    txt.setAttribute("font-weight", "700");
    txt.setAttribute("letter-spacing", "2");
    txt.setAttribute("font-family", "'Inter', -apple-system, sans-serif");
    txt.setAttribute("transform", `rotate(-35 ${x} ${y})`);
    txt.setAttribute("text-anchor", "start");

    // Each event name in its own colour; bullet separators in grey
    evts.forEach((ev, i) => {
      if (i > 0) {
        const sep = document.createElementNS(ns, "tspan");
        sep.setAttribute("fill", "#bbb");
        sep.textContent = " • ";
        txt.appendChild(sep);
      }
      const ts = document.createElementNS(ns, "tspan");
      ts.setAttribute("fill", ev.color);
      ts.textContent = ev.name.toUpperCase();
      txt.appendChild(ts);
    });

    svg.appendChild(txt);
  });

  wrapper.appendChild(svg);
}

/* ── CELL INTERACTIONS ─────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.getElementById("calendarPage");
  page.addEventListener("mousemove", (e) => {
    const cell = e.target.closest(".week-cell");
    if (!cell) {
      hideTooltip();
      return;
    }
    showCellTooltip(e, +cell.dataset.y, +cell.dataset.w);
  });
  page.addEventListener("mouseleave", hideTooltip);
  // Click opens slide panel for that week
  page.addEventListener("click", (e) => {
    const cell = e.target.closest(".week-cell");
    if (!cell || !S._birthMS) return;
    openSlidePanel(+cell.dataset.y, +cell.dataset.w);
  });
});

function showCellTooltip(e, year, week) {
  if (!S._birthMS) return;
  const startMS = S._birthMS + (year * WEEKS_PER_YEAR + week - 1) * MS_WEEK;
  const endMS = startMS + 6 * MS_DAY;
  const evts = S._eventsParsed.filter(
    (ev) => ev._s <= endMS && ev._e >= startMS,
  );
  let html = `<strong>Year ${year}, Week ${week}</strong><br>${fmtDate(startMS)} – ${fmtDate(endMS)}`;
  if (evts.length) {
    html +=
      '<hr style="border:none;border-top:1px solid rgba(255,255,255,.25);margin:5px 0">';
    evts.forEach((ev) => {
      html += `${ev.name}<br>`;
    });
  }
  const tt = document.getElementById("cellTooltip");
  tt.innerHTML = html;
  tt.classList.remove("hidden");
  const tw = tt.offsetWidth || 180,
    th = tt.offsetHeight || 60;
  tt.style.left = `${Math.min(e.clientX + 14, window.innerWidth - tw - 8)}px`;
  tt.style.top = `${Math.max(8, Math.min(e.clientY - 8, window.innerHeight - th - 8))}px`;
}
function hideTooltip() {
  document.getElementById("cellTooltip").classList.add("hidden");
}

/* ── SLIDE PANEL ───────────────────────────────────────── */
function openSlidePanel(year, week) {
  S._panelYear = year;
  S._panelWeek = week;
  const startMS = S._birthMS + (year * WEEKS_PER_YEAR + week - 1) * MS_WEEK;
  const endMS = startMS + 6 * MS_DAY;
  setText("spWeek", `Year ${year}, Week ${week}`);
  setText("spDates", `${fmtDate(startMS)} – ${fmtDate(endMS)}`);

  // Existing events
  const evts = S._eventsParsed.filter(
    (ev) => ev._s <= endMS && ev._e >= startMS,
  );
  const ex = document.getElementById("spExisting");
  ex.innerHTML = evts.length
    ? evts
        .map(
          (ev) =>
            `<div class="sp-event-row"><span style="color:${ev.color}">${iconSvg(ev.symbol, 16)}</span><span>${esc(ev.name)}</span></div>`,
        )
        .join("")
    : '<div class="sp-no-events">No events this week</div>';

  // Reset form
  document.getElementById("spName").value = "";
  S._quickColor = PALETTE[4];
  S._quickSymbol = ICON_LIST[0].id;

  // ── slide panel colour swatches ──
  if (S._quickColor === S.shadeColor)
    S._quickColor = PALETTE.find((c) => c !== S.shadeColor) || PALETTE[0];

  const cg = document.getElementById("spColorGrid");
  cg.innerHTML = "";
  PALETTE.forEach((c) => {
    const isShade = c === S.shadeColor;
    const cls = [
      "swatch",
      !isShade && c === S._quickColor ? "selected" : "",
      isShade ? "swatch-shade" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const s = mk("div", cls);
    s.style.background = c;
    if (!isShade) {
      s.onclick = () => {
        cg.querySelectorAll(".swatch").forEach((x) =>
          x.classList.remove("selected"),
        );
        s.classList.add("selected");
        S._quickColor = c;
      };
    }
    cg.appendChild(s);
  });

  const sg = document.getElementById("spSymGrid");
  sg.innerHTML = "";
  ICON_LIST.slice(0, 16).forEach((icon) => {
    const b = mk(
      "button",
      "sym-btn" + (icon.id === S._quickSymbol ? " selected" : ""),
    );
    b.innerHTML = iconSvg(icon.id, 16);
    b.title = icon.label;
    b.type = "button";
    b.onclick = () => {
      sg.querySelectorAll(".sym-btn").forEach((x) =>
        x.classList.remove("selected"),
      );
      b.classList.add("selected");
      S._quickSymbol = icon.id;
    };
    sg.appendChild(b);
  });

  document.getElementById("slidePanel").classList.add("open");
  document.getElementById("slideOverlay").classList.add("open");
  setTimeout(() => document.getElementById("spName").focus(), 320);
}

function closeSlidePanel() {
  document.getElementById("slidePanel").classList.remove("open");
  document.getElementById("slideOverlay").classList.remove("open");
}

function quickAdd() {
  const name = document.getElementById("spName").value.trim();
  if (!name) {
    toast("Please enter a name");
    return;
  }
  if (!S._birthMS) {
    toast("Set your birthdate first");
    return;
  }
  const startMS =
    S._birthMS + (S._panelYear * WEEKS_PER_YEAR + S._panelWeek - 1) * MS_WEEK;
  S.events.push({
    id: genId(),
    name,
    color: S._quickColor,
    symbol: S._quickSymbol,
    startDate: msToIso(startMS),
    endDate: msToIso(startMS + 6 * MS_DAY),
  });
  saveLocal();
  renderCalendar();
  closeSlidePanel();
  toast(`"${name}" added ✓`);
}

/* ── ADD / EDIT EVENT MODAL ────────────────────────────── */
function openAddEvent(editEvt = null) {
  S._editingId = editEvt ? editEvt.id : null;
  S._selColor = editEvt ? editEvt.color : PALETTE[4];
  S._selSymbol = editEvt ? editEvt.symbol : ICON_LIST[0].id;
  document.getElementById("eventNameInput").value = editEvt ? editEvt.name : "";
  const single = !editEvt || editEvt.startDate === editEvt.endDate;
  document.getElementById("singleDayToggle").checked = single;
  document.getElementById("endDateWrap").classList.toggle("hidden", single);
  document.getElementById("eventColorDot").style.background = S._selColor;
  document.getElementById("submitEventBtn").textContent = editEvt
    ? "Update Event"
    : "Add Event";

  if (DP.evtStart) DP.evtStart.destroy();
  DP.evtStart = new DatePicker({
    host: document.getElementById("dp-event-start"),
    placeholder: "Start date",
    value: editEvt?.startDate || null,
  });
  if (DP.evtEnd) DP.evtEnd.destroy();
  DP.evtEnd = new DatePicker({
    host: document.getElementById("dp-event-end"),
    placeholder: "End date",
    value: editEvt?.endDate || null,
  });

  // ── colour swatches (shade colour is grayed-out / blocked) ──
  // If current selection is the shade colour, reset it
  if (S._selColor === S.shadeColor)
    S._selColor = PALETTE.find((c) => c !== S.shadeColor) || PALETTE[0];

  const cg = document.getElementById("eventColorGrid");
  cg.innerHTML = "";
  PALETTE.forEach((c) => {
    const isShade = c === S.shadeColor;
    const cls = [
      "swatch",
      !isShade && c === S._selColor ? "selected" : "",
      isShade ? "swatch-shade" : "",
    ]
      .filter(Boolean)
      .join(" ");
    const s = mk("div", cls);
    s.style.background = c;
    if (!isShade) {
      s.onclick = () => {
        cg.querySelectorAll(".swatch").forEach((x) =>
          x.classList.remove("selected"),
        );
        s.classList.add("selected");
        S._selColor = c;
        document.getElementById("eventColorDot").style.background = c;
      };
    }
    cg.appendChild(s);
  });
  cg.innerHTML = "";
  PALETTE.forEach((c) => {
    const s = mk("div", "swatch" + (c === S._selColor ? " selected" : ""));
    s.style.background = c;
    s.onclick = () => {
      cg.querySelectorAll(".swatch").forEach((x) =>
        x.classList.remove("selected"),
      );
      s.classList.add("selected");
      S._selColor = c;
      document.getElementById("eventColorDot").style.background = c;
    };
    cg.appendChild(s);
  });
  showModal("eventModal");
}

function submitEvent() {
  const name = val("eventNameInput").trim();
  if (!name) {
    toast("Please enter a name");
    return;
  }
  const startDate = DP.evtStart?.getValue() || "";
  if (!startDate) {
    toast("Select a start date");
    return;
  }
  if (!S.birthdate) {
    toast("Set your birthdate first");
    return;
  }
  if (new Date(startDate) < new Date(S.birthdate)) {
    toast("Date must be after your birthdate");
    return;
  }
  const single = document.getElementById("singleDayToggle").checked;
  const endDate = single ? startDate : DP.evtEnd?.getValue() || startDate;
  const evt = {
    id: S._editingId || genId(),
    name,
    color: S._selColor,
    symbol: S._selSymbol,
    startDate,
    endDate,
  };
  if (S._editingId) {
    const i = S.events.findIndex((e) => e.id === S._editingId);
    if (i >= 0) S.events[i] = evt;
    else S.events.push(evt);
  } else S.events.push(evt);
  saveLocal();
  renderCalendar();
  hideModal("eventModal");
  toast(`"${name}" ${S._editingId ? "updated" : "added"} ✓`);
}

/* ── EVENTS LIST ───────────────────────────────────────── */
function openEventsList() {
  renderEventsList();
  showModal("eventsListModal");
}
function renderEventsList() {
  const el = document.getElementById("eventsListContent");
  if (!S.events.length) {
    el.innerHTML = '<div class="no-events-msg">No events yet.</div>';
    return;
  }
  el.innerHTML = "";
  [...S.events]
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .forEach((evt) => {
      const item = mk("div", "event-item");
      item.innerHTML = `
      <div class="event-item-dot" style="background:${evt.color}"></div>
      <div class="event-item-sym" style="color:${evt.color}">${iconSvg(evt.symbol, 20)}</div>
      <div class="event-item-body">
        <div class="event-item-name">${esc(evt.name)}</div>
        <div class="event-item-dates">${fmtDate(new Date(evt.startDate + "T00:00:00").getTime())}${evt.startDate !== evt.endDate ? " → " + fmtDate(new Date(evt.endDate + "T00:00:00").getTime()) : ""}</div>
      </div>
      <button class="event-item-del" title="Delete">✕</button>`;
      item.querySelector(".event-item-body").addEventListener("click", () => {
        hideModal("eventsListModal");
        openAddEvent(evt);
      });
      item.querySelector(".event-item-del").addEventListener("click", (e) => {
        e.stopPropagation();
        if (!confirm(`Delete "${evt.name}"?`)) return;
        S.events = S.events.filter((ev) => ev.id !== evt.id);
        saveLocal();
        renderCalendar();
        renderEventsList();
        toast("Event deleted");
      });
      el.appendChild(item);
    });
}

/* ── SHADE COLOR ───────────────────────────────────────── */
function openShadeModal() {
  const grid = document.getElementById("shadeColorGrid");
  grid.innerHTML = "";
  PALETTE.forEach((c) => {
    const s = mk("div", "swatch" + (c === S.shadeColor ? " selected" : ""));
    s.style.background = c;
    s.onclick = () => {
      grid
        .querySelectorAll(".swatch")
        .forEach((x) => x.classList.remove("selected"));
      s.classList.add("selected");
    };
    grid.appendChild(s);
  });
  showModal("shadeColorModal");
}
function applyShade() {
  const sel = document.querySelector("#shadeColorGrid .swatch.selected");
  if (!sel) {
    toast("Select a color");
    return;
  }
  S.shadeColor = sel.style.background;
  saveLocal();
  renderCalendar();
  hideModal("shadeColorModal");
  toast("Shade color updated ✓");
}

/* ── CALENDAR LABEL ────────────────────────────────────── */
function openLabelModal() {
  document.getElementById("labelNameInput").value = S.labelName || "";
  S._selLabelIcon = S.labelIcon || null;
  const grid = document.getElementById("labelIconGrid");
  grid.innerHTML = "";
  ICON_LIST.forEach((icon) => {
    const b = mk(
      "button",
      "sym-btn" + (icon.id === S._selLabelIcon ? " selected" : ""),
    );
    b.innerHTML = iconSvg(icon.id, 18);
    b.title = icon.label;
    b.type = "button";
    b.onclick = () => {
      grid
        .querySelectorAll(".sym-btn")
        .forEach((x) => x.classList.remove("selected"));
      S._selLabelIcon = S._selLabelIcon === icon.id ? null : icon.id;
      if (S._selLabelIcon) b.classList.add("selected");
    };
    grid.appendChild(b);
  });
  showModal("labelModal");
}
function applyLabel() {
  const name = document.getElementById("labelNameInput").value.trim();
  S.labelName = name || null;
  S.labelIcon = S._selLabelIcon;
  syncToActiveCal();
  saveLocal();
  renderCalendar();
  hideModal("labelModal");
  toast(name ? `Label "${name}" applied ✓` : "Label cleared");
}

/* ── SETTINGS ──────────────────────────────────────────── */
function openSettings() {
  if (DP.settingsBirth) DP.settingsBirth.destroy();
  DP.settingsBirth = new DatePicker({
    host: document.getElementById("dp-settings-birth"),
    placeholder: "Your birthdate",
    max: new Date().toISOString().slice(0, 10),
    value: S.birthdate,
  });
  document.getElementById("settingsLifespan").value = S.lifespan;
  showModal("settingsModal");
}
function applySettings() {
  const bd = DP.settingsBirth?.getValue() || "";
  if (!bd) {
    toast("Enter a birthdate");
    return;
  }
  const ls = parseInt(val("settingsLifespan"), 10);
  if (isNaN(ls) || ls < 1) {
    toast("Invalid lifespan");
    return;
  }
  S.birthdate = bd;
  S.lifespan = ls;
  saveLocal();
  renderCalendar();
  hideModal("settingsModal");
  toast("Settings saved ✓");
}

/* ── PDF ───────────────────────────────────────────────── */
async function downloadPDF() {
  const wrapper = document.getElementById("calendarWrapper");
  if (!wrapper) {
    toast("Calendar not ready");
    return;
  }
  toast("Generating PDF…");
  try {
    const canvas = await html2canvas(wrapper, {
      backgroundColor: "#fff",
      scale: 2,
      useCORS: true,
      logging: false,
    });
    const { jsPDF } = window.jspdf;
    const iw = canvas.width,
      ih = canvas.height;
    const pdf = new jsPDF({
      orientation: iw > ih ? "landscape" : "portrait",
      unit: "mm",
      format: "a3",
    });
    const pw = pdf.internal.pageSize.getWidth(),
      ph = pdf.internal.pageSize.getHeight();
    const r = Math.min(pw / (iw / 3.7795), ph / (ih / 3.7795));
    pdf.addImage(
      canvas.toDataURL("image/png"),
      "PNG",
      (pw - (iw / 3.7795) * r) / 2,
      (ph - (ih / 3.7795) * r) / 2,
      (iw / 3.7795) * r,
      (ih / 3.7795) * r,
    );
    pdf.save("my-life-calendar.pdf");
    toast("PDF downloaded ✓");
  } catch (e) {
    console.error(e);
    toast("Error generating PDF");
  }
}

/* ── BIND LISTENERS ────────────────────────────────────── */
function bindListeners() {
  document.getElementById("homeBtn").addEventListener("click", () => {});

  document.getElementById("birthdateSubmit").addEventListener("click", () => {
    const v = DP.birth?.getValue() || "";
    if (!v) {
      toast("Select your birthdate");
      return;
    }
    S.birthdate = v;
    saveLocal();
    hideModal("birthdateModal");
    renderCalendar();
  });

  // Calendar switcher + shape + label
  document
    .getElementById("calSwitcherBtn")
    .addEventListener("click", openCalDropdown);
  document.getElementById("newCalBtn").addEventListener("click", () => {
    closeCalDropdown();
    showModal("newCalModal");
  });
  document
    .getElementById("closeNewCalModal")
    .addEventListener("click", () => hideModal("newCalModal"));
  document.getElementById("createCalBtn").addEventListener("click", () => {
    const name = document.getElementById("newCalNameInput").value.trim();
    if (!name) {
      toast("Enter a calendar name");
      return;
    }
    document.getElementById("newCalNameInput").value = "";
    hideModal("newCalModal");
    createCalendar(name);
  });
  document
    .getElementById("shapeBtn")
    .addEventListener("click", openShapePicker);
  document
    .getElementById("shapePicker")
    .querySelectorAll(".shape-opt")
    .forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        applyCellShape(btn.dataset.shape);
        document
          .getElementById("shapePicker")
          .querySelectorAll(".shape-opt")
          .forEach((b) =>
            b.classList.toggle("active", b.dataset.shape === S.cellShape),
          );
        syncToActiveCal();
        saveLocal();
        renderCalendar();
        document.getElementById("shapePicker").classList.add("hidden");
        _shapeOpen = false;
        document.removeEventListener("click", _shapeOutside);
      });
    });
  document.getElementById("labelBtn").addEventListener("click", openLabelModal);
  document
    .getElementById("closeLabelModal")
    .addEventListener("click", () => hideModal("labelModal"));
  document
    .getElementById("applyLabelBtn")
    .addEventListener("click", applyLabel);
  document.getElementById("clearLabelBtn").addEventListener("click", () => {
    S.labelName = null;
    S.labelIcon = null;
    syncToActiveCal();
    saveLocal();
    renderCalendar();
    hideModal("labelModal");
    toast("Label cleared");
  });

  // Shade color
  document
    .getElementById("openColorModal")
    .addEventListener("click", openShadeModal);
  document
    .getElementById("closeShadeModal")
    .addEventListener("click", () => hideModal("shadeColorModal"));
  document
    .getElementById("applyShadeBtn")
    .addEventListener("click", applyShade);

  // Save & Download
  document.getElementById("saveBtn").addEventListener("click", async () => {
    saveLocal();
    await saveCloud();
  });
  document.getElementById("downloadBtn").addEventListener("click", downloadPDF);

  // Event modal
  document
    .getElementById("openEventModal")
    .addEventListener("click", () => openAddEvent());
  document
    .getElementById("closeEventModal")
    .addEventListener("click", () => hideModal("eventModal"));
  document
    .getElementById("cancelEventBtn")
    .addEventListener("click", () => hideModal("eventModal"));
  document
    .getElementById("submitEventBtn")
    .addEventListener("click", submitEvent);
  document.getElementById("singleDayToggle").addEventListener("change", (e) => {
    document
      .getElementById("endDateWrap")
      .classList.toggle("hidden", e.target.checked);
  });

  // Events list
  document
    .getElementById("openEventsList")
    .addEventListener("click", openEventsList);
  document
    .getElementById("closeEventsListModal")
    .addEventListener("click", () => hideModal("eventsListModal"));
  document.getElementById("addFromListBtn").addEventListener("click", () => {
    hideModal("eventsListModal");
    openAddEvent();
  });

  // Settings
  document
    .getElementById("openSettings")
    .addEventListener("click", openSettings);
  document
    .getElementById("closeSettingsModal")
    .addEventListener("click", () => hideModal("settingsModal"));
  document
    .getElementById("applySettingsBtn")
    .addEventListener("click", applySettings);

  // Account
  document
    .getElementById("openAccount")
    .addEventListener("click", () => showModal("accountModal"));
  document
    .getElementById("closeAccountModal")
    .addEventListener("click", () => hideModal("accountModal"));
  document.getElementById("signInTab").addEventListener("click", () => {
    S._authMode = "signin";
    document.getElementById("signInTab").classList.add("active");
    document.getElementById("signUpTab").classList.remove("active");
    document.getElementById("authActionBtn").textContent = "Sign In";
  });
  document.getElementById("signUpTab").addEventListener("click", () => {
    S._authMode = "signup";
    document.getElementById("signUpTab").classList.add("active");
    document.getElementById("signInTab").classList.remove("active");
    document.getElementById("authActionBtn").textContent = "Create Account";
  });
  document.getElementById("authActionBtn").addEventListener("click", doAuth);
  document.getElementById("googleBtn").addEventListener("click", doGoogle);
  document.getElementById("signOutBtn").addEventListener("click", doSignOut);

  // Slide panel
  document
    .getElementById("closePanelBtn")
    .addEventListener("click", closeSlidePanel);
  document
    .getElementById("slideOverlay")
    .addEventListener("click", closeSlidePanel);
  document.getElementById("spAddBtn").addEventListener("click", quickAdd);
  document.getElementById("spFullBtn").addEventListener("click", () => {
    // Open full event modal pre-targeted at the panel's week
    closeSlidePanel();
    const startMS =
      S._birthMS + (S._panelYear * WEEKS_PER_YEAR + S._panelWeek - 1) * MS_WEEK;
    openAddEvent({
      id: null,
      name: document.getElementById("spName").value.trim(),
      color: S._quickColor,
      symbol: S._quickSymbol,
      startDate: msToIso(startMS),
      endDate: msToIso(startMS + 6 * MS_DAY),
    });
    S._editingId = null; // ensure we're creating, not editing
  });

  // Zoom
  function stepZoom(dir) {
    // dir = +1 for in, -1 for out
    let idx = ZOOM_LEVELS.indexOf(S.zoom);

    // if S.zoom is between steps, snap to nearest
    if (idx === -1) {
      let nearest = 0;
      for (let i = 1; i < ZOOM_LEVELS.length; i++) {
        if (
          Math.abs(ZOOM_LEVELS[i] - S.zoom) <
          Math.abs(ZOOM_LEVELS[nearest] - S.zoom)
        ) {
          nearest = i;
        }
      }
      idx = nearest;
    }

    let next = idx + dir;
    next = Math.max(0, Math.min(ZOOM_LEVELS.length - 1, next)); // clamp
    S.zoom = ZOOM_LEVELS[next];
    applyZoom();
  }

  // Zoom buttons
  document.getElementById("zoomInBtn").addEventListener("click", () => {
    stepZoom(+1);
  });
  document.getElementById("zoomOutBtn").addEventListener("click", () => {
    stepZoom(-1);
  });

  // Close modals on backdrop
  document.querySelectorAll(".modal-overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov && ov.id !== "birthdateModal") hideModal(ov.id);
    });
  });
}

/* ── DATE PICKER CLASS ─────────────────────────────────── */
class DatePicker {
  constructor({
    host,
    placeholder = "Select date",
    value = null,
    max = null,
    min = null,
    onChange = () => {},
  }) {
    this._host = host;
    this._placeholder = placeholder;
    this._onChange = onChange;
    this._value = value ? new Date(value + "T00:00:00") : null;
    this._min = min ? new Date(min + "T00:00:00") : null;
    this._max = max ? new Date(max + "T00:00:00") : null;
    this._viewY = this._value
      ? this._value.getFullYear()
      : new Date().getFullYear();
    this._viewM = this._value ? this._value.getMonth() : new Date().getMonth();
    this._open = false;
    this._build();
  }
  getValue() {
    if (!this._value) return "";
    return `${this._value.getFullYear()}-${String(this._value.getMonth() + 1).padStart(2, "0")}-${String(this._value.getDate()).padStart(2, "0")}`;
  }
  setValue(iso) {
    this._value = iso ? new Date(iso + "T00:00:00") : null;
    if (this._value) {
      this._viewY = this._value.getFullYear();
      this._viewM = this._value.getMonth();
    }
    this._refreshBtn();
    this._grid();
  }
  _build() {
    this._host.innerHTML = "";
    this._btn = document.createElement("button");
    this._btn.type = "button";
    this._btn.className = "dp-trigger";
    this._btn.addEventListener("click", (e) => {
      e.stopPropagation();
      this._open ? this.close() : this.open();
    });
    this._host.appendChild(this._btn);
    this._pop = document.createElement("div");
    this._pop.className = "dp-popup hidden";
    const hdr = document.createElement("div");
    hdr.className = "dp-header";
    this._pBtn = this._navBtn("‹", () => this._shift(-1));
    this._nBtn = this._navBtn("›", () => this._shift(+1));
    const MONTHS = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    this._mSel = document.createElement("select");
    this._mSel.className = "dp-sel";
    MONTHS.forEach((m, i) => {
      const o = document.createElement("option");
      o.value = i;
      o.textContent = m;
      this._mSel.appendChild(o);
    });
    this._mSel.addEventListener("change", () => {
      this._viewM = +this._mSel.value;
      this._grid();
    });
    this._ySel = document.createElement("select");
    this._ySel.className = "dp-sel";
    const cy = new Date().getFullYear();
    for (let y = 1920; y <= cy + 5; y++) {
      const o = document.createElement("option");
      o.value = y;
      o.textContent = y;
      this._ySel.appendChild(o);
    }
    this._ySel.addEventListener("change", () => {
      this._viewY = +this._ySel.value;
      this._grid();
    });
    const sw = document.createElement("div");
    sw.className = "dp-sel-wrap";
    sw.appendChild(this._mSel);
    sw.appendChild(this._ySel);
    hdr.appendChild(this._pBtn);
    hdr.appendChild(sw);
    hdr.appendChild(this._nBtn);
    this._pop.appendChild(hdr);
    const wdr = document.createElement("div");
    wdr.className = "dp-wd-row";
    ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach((d) => {
      const el = document.createElement("div");
      el.className = "dp-wd";
      el.textContent = d;
      wdr.appendChild(el);
    });
    this._pop.appendChild(wdr);
    this._gridEl = document.createElement("div");
    this._gridEl.className = "dp-grid";
    this._pop.appendChild(this._gridEl);
    this._host.appendChild(this._pop);
    this._refreshBtn();
    this._grid();
    this._outside = (e) => {
      if (!this._host.contains(e.target) && !this._pop.contains(e.target))
        this.close();
    };
    document.addEventListener("click", this._outside);
  }
  _navBtn(l, fn) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dp-nav";
    b.textContent = l;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      fn();
    });
    return b;
  }
  _shift(d) {
    this._viewM += d;
    if (this._viewM > 11) {
      this._viewM = 0;
      this._viewY++;
    }
    if (this._viewM < 0) {
      this._viewM = 11;
      this._viewY--;
    }
    this._grid();
  }
  _grid() {
    this._mSel.value = this._viewM;
    this._ySel.value = this._viewY;
    this._gridEl.innerHTML = "";
    const first = new Date(this._viewY, this._viewM, 1).getDay(),
      days = new Date(this._viewY, this._viewM + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 0; i < first; i++) {
      const b = document.createElement("div");
      b.className = "dp-day dp-blank";
      this._gridEl.appendChild(b);
    }
    for (let d = 1; d <= days; d++) {
      const date = new Date(this._viewY, this._viewM, d),
        el = document.createElement("div");
      el.className = "dp-day";
      el.textContent = d;
      if (this._value && date.toDateString() === this._value.toDateString())
        el.classList.add("selected");
      if (date.toDateString() === today.toDateString())
        el.classList.add("today");
      const dis =
        (this._min && date < this._min) || (this._max && date > this._max);
      if (dis) {
        el.classList.add("disabled");
      } else {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          this._pick(date);
        });
      }
      this._gridEl.appendChild(el);
    }
  }
  _pick(date) {
    this._value = date;
    this._refreshBtn();
    this._grid();
    this._onChange(this.getValue());
    this.close();
  }
  _refreshBtn() {
    const MS = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const ico = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
    if (this._value) {
      const m = MS[this._value.getMonth()],
        d = this._value.getDate(),
        y = this._value.getFullYear();
      this._btn.innerHTML = `<span class="dp-trigger-val">${m} ${d}, ${y}</span>${ico}`;
    } else {
      this._btn.innerHTML = `<span class="dp-placeholder">${this._placeholder}</span>${ico}`;
    }
  }
  open() {
    this._open = true;
    this._pop.classList.remove("hidden");
    const r = this._btn.getBoundingClientRect(),
      pw = 292;
    let l = r.left,
      t = r.bottom + 4;
    if (l + pw > window.innerWidth - 8) l = window.innerWidth - pw - 8;
    if (t + 360 > window.innerHeight - 8) t = r.top - 360 - 4;
    this._pop.style.left = `${Math.max(8, l)}px`;
    this._pop.style.top = `${Math.max(8, t)}px`;
    this._pop.style.minWidth = `${Math.max(pw, r.width)}px`;
  }
  close() {
    this._open = false;
    this._pop.classList.add("hidden");
  }
  destroy() {
    document.removeEventListener("click", this._outside);
    this._host.innerHTML = "";
  }
}

/* ── MODAL / TOAST / UTILS ─────────────────────────────── */
function showModal(id) {
  document.getElementById(id).classList.remove("hidden");
}
function hideModal(id) {
  document.getElementById(id).classList.add("hidden");
}
let _tt;
function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(_tt);
  _tt = setTimeout(() => el.classList.add("hidden"), 2600);
}
function val(id) {
  return document.getElementById(id).value;
}
function setText(id, t) {
  document.getElementById(id).textContent = t;
}
function toggleEl(id, v) {
  document.getElementById(id).classList.toggle("hidden", !v);
}
function mk(tag, cls) {
  const el = document.createElement(tag);
  el.className = cls;
  return el;
}
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function fmtDate(ms) {
  return new Date(ms).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
function msToIso(ms) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function hexRgba(hex, a) {
  const n = parseInt(hex.replace("#", ""), 16);
  return `rgba(${n >> 16},${(n >> 8) & 0xff},${n & 0xff},${a})`;
}
