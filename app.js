// =========================================================================
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx9_3X-TAqDJstEwcbnTuLuvh0Ym6OY6TnQVAeq4-h1x0T6-aCNTJPXh4ozHo-E68jA/exec";
// =========================================================================

// --- CRYPTO HELPER (SHA-256 PASSWORD HASHING) ---
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// --- EXERCISE LIBRARY ---
const exerciseLibrary = {
  "Bench Press": {
    category: "Chest & Push",
    purpose: "Primary compound movement for building overall chest thickness, front deltoid strength, and triceps lockout power.",
    image: "",
    video: "https://youtu.be/rT7DgCr-3pg?si=qUI6EoMYEJsR8XzX"
  },
  "Incline Dumbbell Press": {
    category: "Chest & Push",
    purpose: "Targets the upper clavicular head of the pectorals while improving shoulder stability and unilateral balance.",
    image: "",
    video: "https://www.youtube.com/watch?v=8iPEnn-ltC8"
  },
  "Dumbbell Flyes": {
    category: "Chest & Push",
    purpose: "Isolates the pectoral muscles through a deep horizontal adduction stretch.",
    image: "",
    video: "https://www.youtube.com/watch?v=eozdVDA78K0"
  },
  "Push-ups": {
    category: "Chest & Push",
    purpose: "Bodyweight compound push building chest endurance, triceps strength, and anterior core stability.",
    image: "",
    video: "https://www.youtube.com/watch?v=IODxDxX7oi4"
  },
  "Dips": {
    category: "Chest & Push",
    purpose: "Heavy compound push targeting lower chest fibers, front delts, and triceps.",
    image: "",
    video: "https://www.youtube.com/watch?v=2z8JmcrW-As"
  },
  "Pull-ups": {
    category: "Back & Pull",
    purpose: "Builds upper-body pulling strength and widens the latissimus dorsi (lats) for a strong back.",
    image: "",
    video: "https://www.youtube.com/watch?v=eGo4IYlbE5g"
  },
  "Barbell Row": {
    category: "Back & Pull",
    purpose: "Develops mid-back thickness, rhomboids, traps, and posterior chain stability.",
    image: "",
    video: "https://www.youtube.com/watch?v=FWJR5Ve8bnQ"
  },
  "Lat Pulldowns": {
    category: "Back & Pull",
    purpose: "Targets the latissimus dorsi with controlled vertical pulling resistance.",
    image: "",
    video: "https://www.youtube.com/watch?v=CAwf7n6Luuc"
  },
  "Seated Cable Row": {
    category: "Back & Pull",
    purpose: "Builds mid-back density, rear deltoids, and scapular retraction control.",
    image: "",
    video: "https://www.youtube.com/watch?v=GZbfZ033f74"
  },
  "Single-Arm Dumbbell Row": {
    category: "Back & Pull",
    purpose: "Unilateral pulling exercise to isolate each lat and fix left-to-right strength imbalances.",
    image: "",
    video: "https://www.youtube.com/watch?v=pYcpY20QaE8"
  },
  "Squat": {
    category: "Legs & Lower Body",
    purpose: "Full lower-body compound lift targeting quadriceps, glutes, hamstrings, and core bracing.",
    image: "",
    video: "https://www.youtube.com/watch?v=ultWZbUMPL8"
  },
  "Leg Press": {
    category: "Legs & Lower Body",
    purpose: "Allows heavy quad and glute loading with back support to maximize leg hypertrophy.",
    image: "",
    video: "https://www.youtube.com/watch?v=IZxyjW7MPJQ"
  },
  "Romanian Deadlift (RDL)": {
    category: "Legs & Lower Body",
    purpose: "Hip-hinge movement focusing on hamstring stretch, glute power, and lower-back strength.",
    image: "",
    video: "https://www.youtube.com/watch?v=JCXUYuzwNrM"
  },
  "Bulgarian Split Squats": {
    category: "Legs & Lower Body",
    purpose: "Unilateral lower-body exercise building single-leg quad/glute strength, hip mobility, and balance.",
    image: "",
    video: "https://www.youtube.com/watch?v=2C-uNgKwPLE"
  },
  "Calf Raises": {
    category: "Legs & Lower Body",
    purpose: "Isolates the gastrocnemius and soleus muscles for ankle stability and calf development.",
    image: "",
    video: "https://www.youtube.com/watch?v=-M4-G8p8fmc"
  },
  "Overhead Press": {
    category: "Shoulders & Arms",
    purpose: "Compound vertical press building anterior/lateral deltoid strength, triceps, and core stability.",
    image: "",
    video: "https://www.youtube.com/watch?v=2yjwXTZQDDI"
  },
  "Lateral Raises": {
    category: "Shoulders & Arms",
    purpose: "Isolates the side (lateral) deltoids to build broader shoulder width.",
    image: "",
    video: "https://www.youtube.com/watch?v=3VcKaXpzqRo"
  },
  "Dumbbell Bicep Curls": {
    category: "Shoulders & Arms",
    purpose: "Isolates the biceps brachii and brachialis to build arm size and elbow flexion strength.",
    image: "",
    video: "https://www.youtube.com/watch?v=ykJmrZ5v0Oo"
  },
  "Triceps Pushdowns": {
    category: "Shoulders & Arms",
    purpose: "Isolates the lateral and medial heads of the triceps with constant cable tension.",
    image: "",
    video: "https://www.youtube.com/watch?v=2-LAMcpzODU"
  }
};

const defaultProgram = [
  {
    id: "day-1",
    day: "MON",
    title: "Chest & Triceps",
    exercises: [
      { name: "Bench Press", sets: 4, reps: "8-10", weight: 60, ...exerciseLibrary["Bench Press"] },
      { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", weight: 20, ...exerciseLibrary["Incline Dumbbell Press"] },
      { name: "Triceps Pushdowns", sets: 3, reps: "12-15", weight: 25, ...exerciseLibrary["Triceps Pushdowns"] }
    ]
  },
  {
    id: "day-2",
    day: "WED",
    title: "Back & Biceps",
    exercises: [
      { name: "Pull-ups", sets: 4, reps: "8-10", weight: 0, ...exerciseLibrary["Pull-ups"] },
      { name: "Barbell Row", sets: 3, reps: "10-12", weight: 50, ...exerciseLibrary["Barbell Row"] },
      { name: "Dumbbell Bicep Curls", sets: 3, reps: "12", weight: 14, ...exerciseLibrary["Dumbbell Bicep Curls"] }
    ]
  },
  {
    id: "day-3",
    day: "FRI",
    title: "Legs & Shoulders",
    exercises: [
      { name: "Squat", sets: 4, reps: "8-10", weight: 80, ...exerciseLibrary["Squat"] },
      { name: "Leg Press", sets: 3, reps: "12", weight: 120, ...exerciseLibrary["Leg Press"] },
      { name: "Lateral Raises", sets: 4, reps: "15", weight: 10, ...exerciseLibrary["Lateral Raises"] }
    ]
  }
];

// --- SESSION & STATE MANAGEMENT ---
let currentUser = JSON.parse(localStorage.getItem("forge_current_user")) || null;
let state = { program: defaultProgram, history: [], streak: 0, lastWorkoutDate: null, bodyMetrics: null };

function getUserStorageKey() {
  return currentUser ? `forge_state_${currentUser.email}` : "forge_state_guest";
}

function loadUserState() {
  const saved = JSON.parse(localStorage.getItem(getUserStorageKey()));
  state = saved || {
    program: JSON.parse(JSON.stringify(defaultProgram)),
    history: [],
    streak: 0,
    lastWorkoutDate: null,
    bodyMetrics: null
  };
  restoreCalculatorInputs();
}

// --- CLOUD SYNC (Google Sheet) ---
let syncTimer = null;

function syncToCloud() {
  const hash = localStorage.getItem("forge_auth_hash");
  if (!currentUser || !hash || hash === "guest") return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "save", email: currentUser.email, passwordHash: hash, state: JSON.stringify(state) })
    }).catch(() => {});
  }, 800);
}

async function loadFromCloud() {
  const hash = localStorage.getItem("forge_auth_hash");
  if (!currentUser || !hash || hash === "guest") return;
  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "load", email: currentUser.email, passwordHash: hash })
    });
    const result = await response.json();
    if (result.status === "success" && result.state) {
      state = JSON.parse(result.state);
      localStorage.setItem(getUserStorageKey(), JSON.stringify(state));
      restoreCalculatorInputs();
      renderAll();
    } else {
      syncToCloud();
    }
  } catch (err) {}
}

function saveState() {
  localStorage.setItem(getUserStorageKey(), JSON.stringify(state));
  syncToCloud();
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// --- AUTHENTICATION LOGIC (CLOUD + LOCAL FALLBACK) ---
const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authError = document.getElementById("auth-error");

function getLocalAccounts() {
  return JSON.parse(localStorage.getItem("forge_local_accounts")) || {};
}

function saveLocalAccount(email, name, passwordHash) {
  const accounts = getLocalAccounts();
  accounts[email] = { name, email, passwordHash };
  localStorage.setItem("forge_local_accounts", JSON.stringify(accounts));
}

function updateAuthUI() {
  if (currentUser) {
    authScreen.style.display = "none";
    appShell.style.display = "flex";
    document.getElementById("user-display-name").textContent = currentUser.name;
    document.getElementById("user-display-email").textContent = currentUser.email;
    document.getElementById("user-avatar").textContent = currentUser.name.charAt(0).toUpperCase();
    loadUserState();
    renderAll();
    loadFromCloud();
  } else {
    authScreen.style.display = "flex";
    appShell.style.display = "none";
  }
}

tabLogin.addEventListener("click", () => {
  tabLogin.classList.add("active");
  tabSignup.classList.remove("active");
  loginForm.style.display = "block";
  signupForm.style.display = "none";
  authError.textContent = "";
});

tabSignup.addEventListener("click", () => {
  tabSignup.classList.add("active");
  tabLogin.classList.remove("active");
  signupForm.style.display = "block";
  loginForm.style.display = "none";
  authError.textContent = "";
});

const guestLoginBtn = document.getElementById("guest-login-btn");
if (guestLoginBtn) {
  guestLoginBtn.addEventListener("click", () => {
    currentUser = { name: "Aziz", email: "local@forge.app" };
    localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
    localStorage.setItem("forge_auth_hash", "guest");
    updateAuthUI();
    showToast("Entered Local Mode!");
  });
}

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authError.textContent = "";

  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;
  const submitBtn = document.getElementById("signup-submit");

  submitBtn.disabled = true;
  submitBtn.textContent = "Creating account...";

  const passwordHash = await hashPassword(password);
  saveLocalAccount(email, name, passwordHash);

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "signup", name, email, passwordHash })
    });
    const result = await response.json();

    if (result.status === "success") {
      currentUser = { name: result.name, email: result.email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Welcome to FORGE, ${result.name}!`);
    } else {
      authError.textContent = result.message || "Sign up failed.";
    }
  } catch (err) {
    currentUser = { name, email };
    localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
    localStorage.setItem("forge_auth_hash", passwordHash);
    updateAuthUI();
    showToast(`Account created offline, ${name}!`);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Create Account";
  }
});

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  authError.textContent = "";

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;
  const submitBtn = document.getElementById("login-submit");

  submitBtn.disabled = true;
  submitBtn.textContent = "Logging in...";

  const passwordHash = await hashPassword(password);
  const localAccounts = getLocalAccounts();

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ action: "login", email, passwordHash })
    });
    const result = await response.json();

    if (result.status === "success") {
      saveLocalAccount(result.email, result.name, passwordHash);
      currentUser = { name: result.name, email: result.email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Welcome back, ${result.name}!`);
    } else if (localAccounts[email] && localAccounts[email].passwordHash === passwordHash) {
      currentUser = { name: localAccounts[email].name, email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Welcome back, ${currentUser.name}!`);
    } else {
      authError.textContent = result.message || "Invalid email or password.";
    }
  } catch (err) {
    if (localAccounts[email] && localAccounts[email].passwordHash === passwordHash) {
      currentUser = { name: localAccounts[email].name, email };
      localStorage.setItem("forge_current_user", JSON.stringify(currentUser));
      localStorage.setItem("forge_auth_hash", passwordHash);
      updateAuthUI();
      showToast(`Logged in offline, ${currentUser.name}!`);
    } else {
      authError.textContent = "Cannot reach server. Try 'Continue in Local Mode' or check your password.";
    }
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Log In";
  }
});

function handleLogout() {
  localStorage.removeItem("forge_current_user");
  localStorage.removeItem("forge_auth_hash");
  currentUser = null;
  updateAuthUI();
  showToast("Logged out safely.");
}

const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);

const mobileLogoutBtn = document.getElementById("mobile-logout-btn");
if (mobileLogoutBtn) mobileLogoutBtn.addEventListener("click", handleLogout);

// --- POPULATE PRESET EXERCISE DROPDOWN ---
function populateExerciseSelect() {
  const select = document.getElementById("exercise-preset");
  if (!select) return;

  const categories = {};
  Object.entries(exerciseLibrary).forEach(([name, data]) => {
    const cat = data.category || "Other";
    if (!categories[cat]) categories[cat] = [];
    categories[cat].push(name);
  });

  Object.entries(categories).forEach(([cat, names]) => {
    const group = document.createElement("optgroup");
    group.label = cat;
    names.forEach(name => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name;
      group.appendChild(option);
    });
    select.appendChild(group);
  });

  select.addEventListener("change", () => {
    const selectedName = select.value;
    const nameInput = document.getElementById("exercise-name");
    const purposeInput = document.getElementById("exercise-purpose");
    const imageInput = document.getElementById("exercise-image");
    const videoInput = document.getElementById("exercise-video");

    if (selectedName && exerciseLibrary[selectedName]) {
      const preset = exerciseLibrary[selectedName];
      nameInput.value = selectedName;
      purposeInput.value = preset.purpose || "";
      imageInput.value = preset.image || "";
      videoInput.value = preset.video || "";
    } else {
      nameInput.value = "";
      purposeInput.value = "";
      imageInput.value = "";
      videoInput.value = "";
    }
  });
}

// --- NAVIGATION ---
const viewTitles = {
  dashboard: "Dashboard",
  workout: "My Program",
  history: "History"
};

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(btn => btn.classList.remove("active"));

  const targetView = document.getElementById(`${viewName}-view`);
  if (targetView) targetView.classList.add("active");

  const activeBtn = document.querySelector(`.nav-link[data-view="${viewName}"]`);
  if (activeBtn) activeBtn.classList.add("active");

  const pageTitle = document.getElementById("page-title");
  if (pageTitle) pageTitle.textContent = viewTitles[viewName];
}

document.querySelectorAll(".nav-link").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.querySelectorAll("[data-goto]").forEach(btn => {
  btn.addEventListener("click", () => switchView(btn.dataset.goto));
});

// --- EXERCISE GUIDE MODAL ---
function formatYouTubeEmbed(url) {
  if (!url) return "";
  if (url.includes("embed/")) return url;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([^&?]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

window.openExerciseGuide = function(dayIndex, exIndex) {
  const ex = state.program[dayIndex].exercises[exIndex];
  document.getElementById("guide-title").textContent = ex.name;
  document.getElementById("guide-purpose").textContent = ex.purpose || "Builds strength, control, and muscular endurance.";

  const imgEl = document.getElementById("guide-img");
  if (ex.image) {
    imgEl.style.display = "block";
    imgEl.src = ex.image;
  } else {
    imgEl.style.display = "none";
    imgEl.src = "";
  }

  const videoWrapper = document.getElementById("guide-video-wrapper");
  const videoEl = document.getElementById("guide-video");
  if (ex.video) {
    videoWrapper.style.display = "block";
    videoEl.src = formatYouTubeEmbed(ex.video);
  } else {
    videoWrapper.style.display = "none";
    videoEl.src = "";
  }

  document.getElementById("guide-modal").classList.add("show");
};

function closeGuideModal() {
  document.getElementById("guide-modal").classList.remove("show");
  document.getElementById("guide-video").src = "";
}

document.querySelectorAll("[data-close-guide]").forEach(btn => {
  btn.addEventListener("click", closeGuideModal);
});

// --- INACTIVITY REMINDER ---
function renderReminder() {
  const box = document.getElementById("inactivity-reminder");
  if (!box) return;
  let days = 0;
  if (state.history.length > 0 && state.lastWorkoutDate) {
    days = Math.round((new Date(new Date().toDateString()) - new Date(state.lastWorkoutDate)) / 86400000);
  }
  if (days >= 3) {
    box.style.display = "block";
    box.textContent = `You haven't trained for ${days} days. Time to get back to it!`;
  } else {
    box.style.display = "none";
  }
}

// --- THEME TOGGLE (Sidebar & Mobile Header) ---
function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-theme", isLight);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", isLight ? "#f4f4f1" : "#101114");

  const btn = document.getElementById("theme-toggle");
  if (btn) btn.textContent = isLight ? "Dark mode" : "Light mode";

  const mobileBtn = document.getElementById("theme-toggle-mobile");
  if (mobileBtn) mobileBtn.textContent = isLight ? "🌙" : "☀️";
}

function toggleTheme() {
  const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
  localStorage.setItem("forge_theme", nextTheme);
  applyTheme(nextTheme);
}

const themeToggleBtn = document.getElementById("theme-toggle");
if (themeToggleBtn) themeToggleBtn.addEventListener("click", toggleTheme);

const mobileThemeToggleBtn = document.getElementById("theme-toggle-mobile");
if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener("click", toggleTheme);

applyTheme(localStorage.getItem("forge_theme") || "dark");

// --- RENDERING UI ---
function renderAll() {
  renderReminder();
  renderStats();
  renderWeekPreview();
  renderProgram();
  renderHistory();
  renderProgressChart();
}

function renderStats() {
  document.getElementById("stat-sessions").textContent = state.history.length;
  const totalVolume = state.history.reduce((sum, session) => sum + session.volume, 0);
  document.getElementById("stat-volume").innerHTML = `${totalVolume.toLocaleString("en-US")} <em>kg</em>`;
  document.getElementById("stat-streak").innerHTML = `${state.streak} <em>days</em>`;

  const heroNum = document.querySelector(".hero-number");
  if (heroNum) {
    const nextNum = String(state.history.length + 1).padStart(2, "0");
    heroNum.innerHTML = `${nextNum}<span> / WORKOUT</span>`;
  }
}

function renderWeekPreview() {
  const container = document.getElementById("week-preview");
  if (!container) return;
  if (state.program.length === 0) {
    container.innerHTML = `<div class="empty-state">No days scheduled.</div>`;
    return;
  }
  container.innerHTML = state.program.map((day, index) => `
    <div class="week-item" style="cursor:pointer" onclick="openSessionModal(${index})">
      <div class="day-chip">${day.day}</div>
      <div class="week-info">
        <strong>${day.title}</strong>
        <small>${day.exercises.length} exercise(s)</small>
      </div>
      <span class="week-tag">Start ↗</span>
    </div>
  `).join("");
}

function renderProgram() {
  const container = document.getElementById("program-days");
  if (!container) return;
  if (state.program.length === 0) {
    container.innerHTML = `<div class="empty-state">Click "+ Add a Day" to create your program.</div>`;
    return;
  }
  container.innerHTML = state.program.map((day, dayIndex) => `
    <div class="day-card">
      <div class="day-card-head">
        <div>
          <span class="eyebrow">${day.day}</span>
          <h4>${day.title}</h4>
        </div>
        <button class="delete-ex" title="Delete this day" onclick="deleteDay(${dayIndex})">×</button>
      </div>
      <div>
        ${day.exercises.map((ex, exIndex) => `
          <div class="exercise-row">
            <div class="exercise-symbol">◈</div>
            <div class="exercise-info" onclick="openExerciseGuide(${dayIndex}, ${exIndex})">
              <strong>${ex.name}</strong>
              <small>${ex.sets} sets × ${ex.reps} reps • ${ex.weight} kg</small>
            </div>
            <button type="button" class="info-btn" onclick="openExerciseGuide(${dayIndex}, ${exIndex})">Guide</button>
            <button type="button" class="info-btn" onclick="openExerciseEditor(${dayIndex}, ${exIndex})">Edit</button>
            <button type="button" class="delete-ex" onclick="deleteExercise(${dayIndex}, ${exIndex})">×</button>
          </div>
        `).join("")}
      </div>
      <button type="button" class="add-ex" onclick="openEditModal(${dayIndex})">＋ Add an Exercise</button>
    </div>
  `).join("");
}

function renderHistory() {
  const container = document.getElementById("history-list");
  if (!container) return;
  if (state.history.length === 0) {
    container.innerHTML = `<div class="empty-state">No workouts recorded yet. Start your first workout!</div>`;
    return;
  }
  container.innerHTML = state.history.map((item, index) => `
    <div class="history-entry">
      <div class="history-date">${item.date}</div>
      <div>
        <strong>${item.title}</strong>
        <small>${item.completedExercises} exercise(s) • Volume: ${item.volume} kg</small>
      </div>
      <button type="button" class="outline-btn history-del" data-index="${index}" title="Delete this workout">×</button>
    </div>
  `).join("");

  container.querySelectorAll(".history-del").forEach(btn => {
    btn.addEventListener("click", () => {
      const index = Number(btn.dataset.index);
      if (!confirm("Delete this workout?")) return;
      state.history.splice(index, 1);
      saveState();
      renderAll();
      showToast("Workout deleted.");
    });
  });
}

// --- PROGRESS CHART (History view): sessions per week ---
function weekStart(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  const diff = d.getDate() - d.getDay() + (d.getDay() === 0 ? -6 : 1);
  return new Date(d.setDate(diff)).getTime();
}

function renderProgressChart() {
  const container = document.getElementById("progress-chart");
  if (!container) return;

  const weeks = [];
  const now = new Date();
  for (let i = 7; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i * 7);
    const ws = weekStart(d.getTime());
    const dateObj = new Date(ws);
    const label = `${dateObj.getMonth() + 1}/${dateObj.getDate()}`;
    weeks.push({ start: ws, label, count: 0 });
  }

  state.history.forEach(entry => {
    const ts = entry.timestamp || Date.now();
    const ws = weekStart(ts);
    const found = weeks.find(w => w.start === ws);
    if (found) found.count++;
  });

  const maxCount = Math.max(...weeks.map(w => w.count), 1);

  container.innerHTML = `
    <div class="progress-chart-container">
      ${weeks.map(w => {
        const heightPct = w.count > 0 ? Math.max((w.count / maxCount) * 85, 18) : 5;
        return `
          <div class="chart-bar-col">
            <b>${w.count}</b>
            <div class="chart-bar ${w.count > 0 ? 'has-data' : ''}" style="height: ${heightPct}%;"></div>
            <span>${w.label}</span>
          </div>
        `;
      }).join("")}
    </div>
    <p class="muted" style="margin: 12px 0 0; font-size: 11px;">Last 8 weeks, starting Monday. Your current week is the last bar.</p>
  `;
}

// --- DAY & EXERCISE EDITOR ---
let editingDayIndex = null;
let editingExerciseIndex = null;

document.getElementById("add-day").addEventListener("click", () => {
  const dayCode = prompt("Day abbreviation (e.g., MON, TUE, SAT):", "SAT");
  if (!dayCode) return;
  const title = prompt("Workout focus (e.g., Full Body, Cardio & Core):", "Full Body");
  if (!title) return;

  state.program.push({
    id: `day-${Date.now()}`,
    day: dayCode.trim().toUpperCase().slice(0, 4),
    title: title.trim(),
    exercises: []
  });
  saveState();
  renderAll();
  showToast("New day added!");
});

window.deleteDay = function(dayIndex) {
  if (!confirm("Delete this training day?")) return;
  state.program.splice(dayIndex, 1);
  saveState();
  renderAll();
  showToast("Day deleted.");
};

window.deleteExercise = function(dayIndex, exIndex) {
  state.program[dayIndex].exercises.splice(exIndex, 1);
  saveState();
  renderAll();
  showToast("Exercise removed.");
};

window.openEditModal = function(dayIndex) {
  editingDayIndex = dayIndex;
  editingExerciseIndex = null;
  document.getElementById("edit-title").textContent = "Add an Exercise";
  document.getElementById("exercise-preset").value = "";
  document.getElementById("exercise-name").value = "";
  document.getElementById("exercise-sets").value = 3;
  document.getElementById("exercise-reps").value = "10-12";
  document.getElementById("exercise-weight").value = 0;
  document.getElementById("exercise-purpose").value = "";
  document.getElementById("exercise-image").value = "";
  document.getElementById("exercise-video").value = "";
  document.getElementById("edit-modal").classList.add("show");
};

window.openExerciseEditor = function(dayIndex, exIndex) {
  editingDayIndex = dayIndex;
  editingExerciseIndex = exIndex;
  const ex = state.program[dayIndex].exercises[exIndex];
  document.getElementById("edit-title").textContent = "Edit Exercise";
  document.getElementById("exercise-preset").value = exerciseLibrary[ex.name] ? ex.name : "";
  document.getElementById("exercise-name").value = ex.name;
  document.getElementById("exercise-sets").value = ex.sets;
  document.getElementById("exercise-reps").value = ex.reps;
  document.getElementById("exercise-weight").value = ex.weight;
  document.getElementById("exercise-purpose").value = ex.purpose || "";
  document.getElementById("exercise-image").value = ex.image || "";
  document.getElementById("exercise-video").value = ex.video || "";
  document.getElementById("edit-modal").classList.add("show");
};

document.getElementById("save-exercise").addEventListener("click", () => {
  const name = document.getElementById("exercise-name").value.trim();
  if (!name) return alert("Please enter an exercise name.");

  const exerciseData = {
    name,
    sets: parseInt(document.getElementById("exercise-sets").value, 10) || 3,
    reps: document.getElementById("exercise-reps").value.trim() || "10",
    weight: parseFloat(document.getElementById("exercise-weight").value) || 0,
    purpose: document.getElementById("exercise-purpose").value.trim(),
    image: document.getElementById("exercise-image").value.trim(),
    video: document.getElementById("exercise-video").value.trim()
  };

  if (editingExerciseIndex !== null) {
    state.program[editingDayIndex].exercises[editingExerciseIndex] = exerciseData;
    showToast("Exercise updated!");
  } else {
    state.program[editingDayIndex].exercises.push(exerciseData);
    showToast("Exercise added!");
  }

  saveState();
  renderAll();
  document.getElementById("edit-modal").classList.remove("show");
});

// --- WORKOUT SESSION & DAY CHOOSER ---
let activeSessionDayIndex = null;

function openDayChooser() {
  if (state.program.length === 0) {
    showToast("Add a workout day in 'My Program' first!");
    switchView("workout");
    return;
  }
  const choices = document.getElementById("day-choices");
  choices.innerHTML = state.program.map((day, idx) => `
    <button type="button" class="outline-btn" onclick="openSessionModal(${idx})">
      ${day.day} — ${day.title} (${day.exercises.length} exercises)
    </button>
  `).join("");
  document.getElementById("day-modal").classList.add("show");
}

document.getElementById("start-workout").addEventListener("click", openDayChooser);
document.getElementById("hero-start").addEventListener("click", openDayChooser);

window.openSessionModal = function(dayIndex) {
  document.getElementById("day-modal").classList.remove("show");
  activeSessionDayIndex = dayIndex;
  const day = state.program[dayIndex];

  document.getElementById("session-title").textContent = `${day.day}: ${day.title}`;
  const container = document.getElementById("session-exercises");
  container.innerHTML = day.exercises.map((ex, idx) => `
    <div class="session-exercise">
      <input type="checkbox" id="ex-check-${idx}" checked>
      <div>
        <strong>${ex.name}</strong>
        <small>${ex.sets} sets × ${ex.reps} reps • ${ex.weight} kg</small>
      </div>
      <button type="button" class="info-btn" onclick="openExerciseGuide(${dayIndex}, ${idx})">Guide</button>
    </div>
  `).join("");

  document.getElementById("session-modal").classList.add("show");
};

document.getElementById("finish-session").addEventListener("click", () => {
  if (activeSessionDayIndex === null) return;
  const day = state.program[activeSessionDayIndex];
  let completedCount = 0;
  let sessionVolume = 0;

  day.exercises.forEach((ex, idx) => {
    const checkbox = document.getElementById(`ex-check-${idx}`);
    if (checkbox && checkbox.checked) {
      completedCount++;
      const repNum = parseInt(ex.reps, 10) || 10;
      sessionVolume += (ex.sets || 1) * repNum * (ex.weight || 0);
    }
  });

  if (completedCount === 0) {
    return alert("Check at least one completed exercise before finishing!");
  }

  const todayStr = new Date().toDateString();
  if (state.lastWorkoutDate !== todayStr) {
    const yesterdayStr = new Date(Date.now() - 86400000).toDateString();
    state.streak = (state.lastWorkoutDate === yesterdayStr) ? state.streak + 1 : 1;
    state.lastWorkoutDate = todayStr;
  }

  const shortDate = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
  state.history.unshift({
    date: shortDate,
    timestamp: Date.now(),
    title: `${day.day}: ${day.title}`,
    completedExercises: completedCount,
    volume: sessionVolume
  });

  saveState();
  renderAll();
  document.getElementById("session-modal").classList.remove("show");
  showToast(`Workout complete! +${sessionVolume} kg volume.`);
});

// --- REST TIMER ---
let timerSeconds = 90;
let timerInterval = null;

function updateTimerDisplay() {
  const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const secs = String(timerSeconds % 60).padStart(2, "0");
  document.getElementById("timer-display").textContent = `${mins}:${secs}`;
}

document.getElementById("timer-minus").addEventListener("click", () => {
  timerSeconds = Math.max(10, timerSeconds - 30);
  updateTimerDisplay();
});

document.getElementById("timer-plus").addEventListener("click", () => {
  timerSeconds += 30;
  updateTimerDisplay();
});

document.getElementById("timer-toggle").addEventListener("click", (e) => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    e.target.textContent = "Start";
  } else {
    e.target.textContent = "Pause";
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        e.target.textContent = "Start";
        showToast("Rest time is over!");
      }
    }, 1000);
  }
});

document.getElementById("timer-reset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 90;
  document.getElementById("timer-toggle").textContent = "Start";
  updateTimerDisplay();
});

// --- CLEAR HISTORY & MODAL CLOSERS ---
document.getElementById("clear-history").addEventListener("click", () => {
  if (!confirm("Are you sure you want to delete all workout history?")) return;
  state.history = [];
  state.streak = 0;
  state.lastWorkoutDate = null;
  saveState();
  renderAll();
  showToast("History cleared.");
});

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".modal-backdrop").classList.remove("show");
  });
});

// --- PROGRAM CALCULATOR (HEIGHT & WEIGHT) ---
function buildProgramFromProfile(heightCm, weightKg, chosenGoal) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  let goal = chosenGoal;
  if (goal === "auto") {
    if (bmi < 18.5) goal = "bulk";
    else if (bmi > 25) goal = "cut";
    else goal = "recomp";
  }

  const loadFactor = Math.max(0.6, Math.min(1.6, weightKg / 70));
  const roundWeight = (kg) => (kg <= 0 ? 0 : Math.round((kg * loadFactor) / 2.5) * 2.5);

  const presetsByGoal = {
    bulk: {
      label: "Muscle Gain",
      days: [
        {
          id: "day-1",
          day: "MON",
          title: "Push — Chest & Shoulders",
          exercises: [
            { name: "Bench Press", sets: 4, reps: "8-10", weight: roundWeight(60), ...exerciseLibrary["Bench Press"] },
            { name: "Incline Dumbbell Press", sets: 4, reps: "8-10", weight: roundWeight(22), ...exerciseLibrary["Incline Dumbbell Press"] },
            { name: "Overhead Press", sets: 3, reps: "8-10", weight: roundWeight(35), ...exerciseLibrary["Overhead Press"] },
            { name: "Triceps Pushdowns", sets: 3, reps: "10-12", weight: roundWeight(25), ...exerciseLibrary["Triceps Pushdowns"] }
          ]
        },
        {
          id: "day-2",
          day: "WED",
          title: "Pull — Back & Biceps",
          exercises: [
            { name: "Barbell Row", sets: 4, reps: "8-10", weight: roundWeight(55), ...exerciseLibrary["Barbell Row"] },
            { name: "Lat Pulldowns", sets: 3, reps: "10-12", weight: roundWeight(45), ...exerciseLibrary["Lat Pulldowns"] },
            { name: "Seated Cable Row", sets: 3, reps: "10-12", weight: roundWeight(45), ...exerciseLibrary["Seated Cable Row"] },
            { name: "Dumbbell Bicep Curls", sets: 3, reps: "10-12", weight: roundWeight(14), ...exerciseLibrary["Dumbbell Bicep Curls"] }
          ]
        },
        {
          id: "day-3",
          day: "FRI",
          title: "Legs — Quads, Glutes & Hamstrings",
          exercises: [
            { name: "Squat", sets: 4, reps: "8-10", weight: roundWeight(75), ...exerciseLibrary["Squat"] },
            { name: "Romanian Deadlift (RDL)", sets: 3, reps: "8-10", weight: roundWeight(65), ...exerciseLibrary["Romanian Deadlift (RDL)"] },
            { name: "Leg Press", sets: 3, reps: "10-12", weight: roundWeight(110), ...exerciseLibrary["Leg Press"] },
            { name: "Calf Raises", sets: 4, reps: "12-15", weight: roundWeight(40), ...exerciseLibrary["Calf Raises"] }
          ]
        }
      ]
    },
    recomp: {
      label: "Lean & Strength",
      days: [
        {
          id: "day-1",
          day: "MON",
          title: "Upper Body A",
          exercises: [
            { name: "Bench Press", sets: 3, reps: "10-12", weight: roundWeight(55), ...exerciseLibrary["Bench Press"] },
            { name: "Barbell Row", sets: 3, reps: "10-12", weight: roundWeight(50), ...exerciseLibrary["Barbell Row"] },
            { name: "Lateral Raises", sets: 3, reps: "12-15", weight: roundWeight(10), ...exerciseLibrary["Lateral Raises"] }
          ]
        },
        {
          id: "day-2",
          day: "WED",
          title: "Lower Body",
          exercises: [
            { name: "Squat", sets: 3, reps: "10-12", weight: roundWeight(70), ...exerciseLibrary["Squat"] },
            { name: "Bulgarian Split Squats", sets: 3, reps: "10", weight: roundWeight(16), ...exerciseLibrary["Bulgarian Split Squats"] },
            { name: "Calf Raises", sets: 3, reps: "15", weight: roundWeight(35), ...exerciseLibrary["Calf Raises"] }
          ]
        },
        {
          id: "day-3",
          day: "FRI",
          title: "Upper Body B",
          exercises: [
            { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", weight: roundWeight(20), ...exerciseLibrary["Incline Dumbbell Press"] },
            { name: "Pull-ups", sets: 3, reps: "8-10", weight: 0, ...exerciseLibrary["Pull-ups"] },
            { name: "Triceps Pushdowns", sets: 3, reps: "12-15", weight: roundWeight(25), ...exerciseLibrary["Triceps Pushdowns"] }
          ]
        }
      ]
    },
    cut: {
      label: "Fat Loss & Conditioning",
      days: [
        {
          id: "day-1",
          day: "MON",
          title: "Full Body Circuit A",
          exercises: [
            { name: "Push-ups", sets: 3, reps: "15", weight: 0, ...exerciseLibrary["Push-ups"] },
            { name: "Single-Arm Dumbbell Row", sets: 3, reps: "12-15", weight: roundWeight(18), ...exerciseLibrary["Single-Arm Dumbbell Row"] },
            { name: "Leg Press", sets: 3, reps: "15", weight: roundWeight(95), ...exerciseLibrary["Leg Press"] }
          ]
        },
        {
          id: "day-2",
          day: "WED",
          title: "Full Body Circuit B",
          exercises: [
            { name: "Dumbbell Flyes", sets: 3, reps: "12-15", weight: roundWeight(12), ...exerciseLibrary["Dumbbell Flyes"] },
            { name: "Lat Pulldowns", sets: 3, reps: "12-15", weight: roundWeight(40), ...exerciseLibrary["Lat Pulldowns"] },
            { name: "Bulgarian Split Squats", sets: 3, reps: "12", weight: roundWeight(12), ...exerciseLibrary["Bulgarian Split Squats"] }
          ]
        },
        {
          id: "day-3",
          day: "FRI",
          title: "Metabolic Conditioning",
          exercises: [
            { name: "Dips", sets: 3, reps: "12", weight: 0, ...exerciseLibrary["Dips"] },
            { name: "Seated Cable Row", sets: 3, reps: "15", weight: roundWeight(35), ...exerciseLibrary["Seated Cable Row"] },
            { name: "Calf Raises", sets: 3, reps: "20", weight: roundWeight(30), ...exerciseLibrary["Calf Raises"] }
          ]
        }
      ]
    }
  };

  const selected = presetsByGoal[goal];
  const estCalories = Math.round(
    weightKg * 24 + (goal === "bulk" ? 300 : goal === "cut" ? -350 : 0)
  );

  return {
    bmi: bmi.toFixed(1),
    goalLabel: selected.label,
    estCalories,
    program: selected.days
  };
}

function restoreCalculatorInputs() {
  const m = state.bodyMetrics;
  const hInput = document.getElementById("calc-height");
  const wInput = document.getElementById("calc-weight");
  const gInput = document.getElementById("calc-goal");
  const resEl = document.getElementById("calc-result");
  if (!m || !hInput || !wInput || !gInput || !resEl) return;

  hInput.value = m.height || "";
  wInput.value = m.weight || "";
  gInput.value = m.goal || "auto";
  if (m.bmi && m.goalLabel && m.estCalories) {
    resEl.innerHTML = `BMI: <strong>${m.bmi}</strong> • Focus: <strong>${m.goalLabel}</strong> • Est. intake: <strong>~${m.estCalories} kcal/day</strong>`;
  }
}

const generateProgramBtn = document.getElementById("generate-program-btn");
if (generateProgramBtn) {
  generateProgramBtn.addEventListener("click", () => {
    const height = parseFloat(document.getElementById("calc-height").value);
    const weight = parseFloat(document.getElementById("calc-weight").value);
    const goal = document.getElementById("calc-goal").value;
    const resultEl = document.getElementById("calc-result");

    if (!height || height < 100 || height > 250 || !weight || weight < 30 || weight > 300) {
      resultEl.innerHTML = `<span style="color: var(--red);">Please enter a valid height (100–250 cm) and weight (30–300 kg).</span>`;
      return;
    }

    const generated = buildProgramFromProfile(height, weight, goal);
    state.bodyMetrics = {
      height,
      weight,
      goal,
      bmi: generated.bmi,
      goalLabel: generated.goalLabel,
      estCalories: generated.estCalories
    };
    state.program = generated.program;
    saveState();
    renderAll();

    resultEl.innerHTML = `
      BMI: <strong>${generated.bmi}</strong> • Focus: <strong>${generated.goalLabel}</strong> • Est. intake: <strong>~${generated.estCalories} kcal/day</strong>
    `;
    showToast(`Generated ${generated.goalLabel} program!`);
  });
}

// --- INIT ---
populateExerciseSelect();
updateAuthUI();
