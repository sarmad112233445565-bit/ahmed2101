const baseWordInput = document.getElementById("baseWord");
const styleSelect = document.getElementById("styleSelect");
const generateBtn = document.getElementById("generateBtn");
const resultsList = document.getElementById("resultsList");
const favoritesList = document.getElementById("favoritesList");
const countText = document.getElementById("countText");
const clearFavBtn = document.getElementById("clearFavBtn");
const toast = document.getElementById("toast");

const STORAGE_KEY = "ahmed2101_tiktok_favorites";
let favorites = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

const patterns = {
  clean: [
    (w, n) => `${w}_${n}`,
    (w, n) => `its.${w}${n}`,
    (w, n) => `real_${w}`,
    (w, n) => `${w}.official`,
    (w, n) => `hey.${w}${n}`,
    (w, n) => `${w}_hq`,
    (w, n) => `the.${w}${n}`,
    (w, n) => `${w}.daily`,
    (w, n) => `iam_${w}${n}`,
    (w, n) => `${w}_world`
  ],
  pro: [
    (w, n) => `${w}x${n}`,
    (w, n) => `pro_${w}${n}`,
    (w, n) => `${w}_gg`,
    (w, n) => `vortex_${w}`,
    (w, n) => `${w}z_${n}`,
    (w, n) => `apex.${w}`,
    (w, n) => `x_${w}${n}`,
    (w, n) => `${w}_prime`,
    (w, n) => `hyper.${w}${n}`,
    (w, n) => `${w}_blitz`
  ],
  aesthetic: [
    (w, n) => `${w}.aura`,
    (w, n) => `velvet_${w}${n}`,
    (w, n) => `${w}_moon`,
    (w, n) => `soft.${w}${n}`,
    (w, n) => `cloud_${w}`,
    (w, n) => `${w}.vibes`,
    (w, n) => `luna_${w}${n}`,
    (w, n) => `${w}.dream`,
    (w, n) => `misty_${w}${n}`,
    (w, n) => `${w}_starlight`
  ]
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1600);
}

function saveFavorites() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  renderFavorites();
}

function toggleFavorite(username) {
  if (favorites.includes(username)) {
    favorites = favorites.filter((item) => item !== username);
    showToast("انشال من المفضلة");
  } else {
    favorites.unshift(username);
    showToast("انضاف للمفضلة");
  }
  saveFavorites();
  renderResults(currentGenerated);
}

function copyUsername(username) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(username).then(() => showToast("تم نسخ الاسم"));
  } else {
    const temp = document.createElement("textarea");
    temp.value = username;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
    showToast("تم نسخ الاسم");
  }
}

let currentGenerated = [];

function generateUsernames() {
  const raw = baseWordInput.value.trim().toLowerCase().replace(/[^a-z0-9._]/g, "");
  const cleanWord = raw || "ahmed";
  const selectedStyle = styleSelect.value;
  const list = patterns[selectedStyle] || patterns.clean;

  const generated = new Set();
  let safetyCounter = 0;

  while (generated.size < 24 && safetyCounter < 120) {
    const fn = list[safetyCounter % list.length];
    const randomNum = Math.floor(10 + Math.random() * 89);
    const suffix = safetyCounter % 3 === 0 ? "21" : safetyCounter % 4 === 0 ? "01" : "";
    const num = `${randomNum}${suffix}`;
    generated.add(fn(cleanWord, num));
    safetyCounter++;
  }

  currentGenerated = Array.from(generated);
  renderResults(currentGenerated);
}

function renderResults(items) {
  resultsList.innerHTML = "";
  countText.textContent = `${items.length} اسم`;

  if (!items.length) {
    resultsList.innerHTML = `<p class="empty-msg">اضغط على "توليد الأسماء" حتى تطلعلك اقتراحات.</p>`;
    return;
  }

  items.forEach((name) => {
    const isFav = favorites.includes(name);
    const card = document.createElement("div");
    card.className = "username-card";
    card.innerHTML = `
      <span class="username-text">@${name}</span>
      <div class="card-actions">
        <button class="icon-btn" type="button" title="نسخ">نسخ</button>
        <button class="icon-btn ${isFav ? "fav-active" : ""}" type="button" title="مفضلة">♥</button>
      </div>
    `;
    const [copyBtn, favBtn] = card.querySelectorAll("button");
    copyBtn.addEventListener("click", () => copyUsername(name));
    favBtn.addEventListener("click", () => toggleFavorite(name));
    resultsList.appendChild(card);
  });
}

function renderFavorites() {
  favoritesList.innerHTML = "";

  if (!favorites.length) {
    favoritesList.innerHTML = `<p class="empty-msg">ماكو أسماء بالمفضلة لحد هسه.</p>`;
    return;
  }

  favorites.forEach((name) => {
    const card = document.createElement("div");
    card.className = "username-card";
    card.innerHTML = `
      <span class="username-text">@${name}</span>
      <div class="card-actions">
        <button class="icon-btn" type="button">نسخ</button>
        <button class="icon-btn fav-active" type="button">حذف</button>
      </div>
    `;
    const [copyBtn, delBtn] = card.querySelectorAll("button");
    copyBtn.addEventListener("click", () => copyUsername(name));
    delBtn.addEventListener("click", () => toggleFavorite(name));
    favoritesList.appendChild(card);
  });
}

generateBtn.addEventListener("click", generateUsernames);
baseWordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") generateUsernames();
});
clearFavBtn.addEventListener("click", () => {
  favorites = [];
  saveFavorites();
  showToast("تم مسح المفضلة");
});

renderFavorites();
generateUsernames();
