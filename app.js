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
    purpose: "Unilateral
