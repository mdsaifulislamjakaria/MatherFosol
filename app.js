// MatherFosol — Aethermind 2026 Round 1 Static Frontend Prototype
// NOTE: Strictly client-side mock data (no backend, database, or external AI API code).

const DISTRICT_LABELS = {
  Dhaka: "ঢাকা",
  Sylhet: "সিলেট",
  Chattogram: "চট্টগ্রাম",
  Rajshahi: "রাজশাহী",
  Khulna: "খুলনা",
  Bogura: "বগুড়া",
  Rangpur: "রংপুর",
  Dinajpur: "দিনাজপুর",
  Pabna: "পাবনা",
  Jashore: "যশোর",
  Cumilla: "কুমিল্লা",
  Narsingdi: "নরসিংদী",
  Manikganj: "মানিকগঞ্জ",
  Munshiganj: "মুন্সিগঞ্জ"
};

const ROUTE_MATRIX = {
  Bogura: { Dhaka: { km: 195, hrs: "৬–৮ ঘণ্টা" }, Sylhet: { km: 340, hrs: "১০–১২ ঘণ্টা" }, Chattogram: { km: 430, hrs: "১২–১৪ ঘণ্টা" }, Rajshahi: { km: 110, hrs: "৩–৪ ঘণ্টা" }, Khulna: { km: 280, hrs: "৮–১০ ঘণ্টা" } },
  Rangpur: { Dhaka: { km: 300, hrs: "৮–১০ ঘণ্টা" }, Sylhet: { km: 420, hrs: "১২–১৫ ঘণ্টা" }, Chattogram: { km: 530, hrs: "১৪–১৬ ঘণ্টা" }, Rajshahi: { km: 215, hrs: "৬–৭ ঘণ্টা" }, Khulna: { km: 370, hrs: "১০–১২ ঘণ্টা" } },
  Dinajpur: { Dhaka: { km: 335, hrs: "৯–১১ ঘণ্টা" }, Sylhet: { km: 455, hrs: "১৩–১৬ ঘণ্টা" }, Chattogram: { km: 560, hrs: "১৫–১৮ ঘণ্টা" }, Rajshahi: { km: 235, hrs: "৬–৮ ঘণ্টা" }, Khulna: { km: 390, hrs: "১১–১৩ ঘণ্টা" } },
  Rajshahi: { Dhaka: { km: 255, hrs: "৭–৯ ঘণ্টা" }, Sylhet: { km: 430, hrs: "১২–১৪ ঘণ্টা" }, Chattogram: { km: 490, hrs: "১৪–১৬ ঘণ্টা" }, Rajshahi: { km: 15, hrs: "১–২ ঘণ্টা" }, Khulna: { km: 265, hrs: "৭–৯ ঘণ্টা" } },
  Pabna: { Dhaka: { km: 160, hrs: "৪–৬ ঘণ্টা" }, Sylhet: { km: 360, hrs: "১০–১২ ঘণ্টা" }, Chattogram: { km: 410, hrs: "১১–১৩ ঘণ্টা" }, Rajshahi: { km: 115, hrs: "৩–৪ ঘণ্টা" }, Khulna: { km: 190, hrs: "৫–৭ ঘণ্টা" } },
  Jashore: { Dhaka: { km: 220, hrs: "৬–৮ ঘণ্টা" }, Sylhet: { km: 410, hrs: "১১–১৩ ঘণ্টা" }, Chattogram: { km: 400, hrs: "১১–১৩ ঘণ্টা" }, Rajshahi: { km: 210, hrs: "৬–৭ ঘণ্টা" }, Khulna: { km: 60, hrs: "২–৩ ঘণ্টা" } },
  Cumilla: { Dhaka: { km: 100, hrs: "৩–৪ ঘণ্টা" }, Sylhet: { km: 220, hrs: "৫–৭ ঘণ্টা" }, Chattogram: { km: 150, hrs: "৪–৫ ঘণ্টা" }, Rajshahi: { km: 340, hrs: "৯–১১ ঘণ্টা" }, Khulna: { km: 310, hrs: "৮–১০ ঘণ্টা" } },
  Narsingdi: { Dhaka: { km: 55, hrs: "২–৩ ঘণ্টা" }, Sylhet: { km: 195, hrs: "৫–৬ ঘণ্টা" }, Chattogram: { km: 250, hrs: "৬–৮ ঘণ্টা" }, Rajshahi: { km: 270, hrs: "৭–৯ ঘণ্টা" }, Khulna: { km: 260, hrs: "৭–৯ ঘণ্টা" } },
  Manikganj: { Dhaka: { km: 65, hrs: "২–৩ ঘণ্টা" }, Sylhet: { km: 290, hrs: "৭–৯ ঘণ্টা" }, Chattogram: { km: 310, hrs: "৮–১০ ঘণ্টা" }, Rajshahi: { km: 210, hrs: "৬–৭ ঘণ্টা" }, Khulna: { km: 220, hrs: "৬–৮ ঘণ্টা" } },
  Munshiganj: { Dhaka: { km: 35, hrs: "১–২ ঘণ্টা" }, Sylhet: { km: 255, hrs: "৬–৮ ঘণ্টা" }, Chattogram: { km: 245, hrs: "৬–৮ ঘণ্টা" }, Rajshahi: { km: 275, hrs: "৭–৯ ঘণ্টা" }, Khulna: { km: 210, hrs: "৬–৭ ঘণ্টা" } }
};

// Regional Dialect -> Standard Product Name Mapping
const REGIONAL_ALIASES = [
  { standard: "চাল", aliases: ["চাউল", "মিনিকেট", "নাজিরশাইল", "কাটারিভোগ", "বিআর-২৮", "চাল"], defaultQty: 2 },
  { standard: "আলু", aliases: ["গোল আলু", "আউল্লা", "আলু"], defaultQty: 5 },
  { standard: "পেঁয়াজ", aliases: ["পিঁয়াজ", "পিয়াজ", "পেঁয়াজ"], defaultQty: 3 },
  { standard: "টমেটো", aliases: ["বিলাতি বেগুন", "টমাটো", "টমেটো"], defaultQty: 2 },
  { standard: "বেগুন", aliases: ["বাইগুন", "বাইগন", "বার্তাকু", "বেগুন"], defaultQty: 2 },
  { standard: "মরিচ", aliases: ["কাঁচা মরিচ", "কাঁচা মইচ", "মরচা", "মইচ", "ঝাল", "মরিচ"], defaultQty: 1 },
  { standard: "লাউ", aliases: ["কদু", "কদ্দু", "লাউ"], defaultQty: 2 },
  { standard: "ঢেঁড়স", aliases: ["ভেন্ডি", "ভিন্ডি", "ঢেঁড়স"], defaultQty: 2 },
  { standard: "মিষ্টি কুমড়া", aliases: ["মিঠা কদু", "মিষ্টি লাউ", "কুমড়া", "মিষ্টি কুমড়া"], defaultQty: 3 },
  { standard: "শসা", aliases: ["খিরা", "শসা"], defaultQty: 2 },
  { standard: "পটল", aliases: ["পটোল", "পটল"], defaultQty: 2 },
  { standard: "পেঁপে", aliases: ["পৈপা", "কাইশা", "পেঁপে"], defaultQty: 2 },
  { standard: "রসুন", aliases: ["রশুন", "রসুন"], defaultQty: 1 },
  { standard: "আদা", aliases: ["আদা"], defaultQty: 1 },
  { standard: "কলা", aliases: ["কেলা", "কলা"], defaultQty: 2 },
  { standard: "আম", aliases: ["আম"], defaultQty: 3 }
];

const PRODUCTS = [
  { id: 101, uid: "MF-201", name: "মিনিকেট চাল (Miniket Rice)", key: "চাল", aliasesText: "চাউল / মিনিকেট", emoji: "🌾", category: "Grain", sourceDistrict: "Dinajpur", pricePerKg: 62, marketPrice: 76, surplus: true },
  { id: 102, uid: "MF-202", name: "নাজিরশাইল চাল (Nazirshail Rice)", key: "চাল", aliasesText: "চাউল / নাজিরশাইল", emoji: "🌾", category: "Grain", sourceDistrict: "Bogura", pricePerKg: 68, marketPrice: 82, surplus: true },
  { id: 103, uid: "MF-203", name: "কাটারিভোগ চাল (Kataribhog Rice)", key: "চাল", aliasesText: "চাউল / কাটারিভোগ", emoji: "🌾", category: "Grain", sourceDistrict: "Rajshahi", pricePerKg: 72, marketPrice: 88, surplus: false },
  { id: 104, uid: "MF-204", name: "বিআর-২৮ চাল (BR-28 Rice)", key: "চাল", aliasesText: "চাউল / বিআর-২৮", emoji: "🌾", category: "Grain", sourceDistrict: "Pabna", pricePerKg: 54, marketPrice: 66, surplus: true },

  { id: 1, uid: "MF-101", name: "দেশি আলু (Potato)", key: "আলু", aliasesText: "গোল আলু / আউল্লা", emoji: "🥔", category: "Vegetable", sourceDistrict: "Munshiganj", pricePerKg: 19, marketPrice: 34, surplus: true },
  { id: 2, uid: "MF-102", name: "বগুড়ার আলু (Potato)", key: "আলু", aliasesText: "গোল আলু / আউল্লা", emoji: "🥔", category: "Vegetable", sourceDistrict: "Bogura", pricePerKg: 17, marketPrice: 32, surplus: true },
  { id: 3, uid: "MF-103", name: "রংপুরী আলু (Potato)", key: "আলু", aliasesText: "গোল আলু", emoji: "🥔", category: "Vegetable", sourceDistrict: "Rangpur", pricePerKg: 16, marketPrice: 32, surplus: true },
  { id: 4, uid: "MF-104", name: "পাবনার পেঁয়াজ (Onion)", key: "পেঁয়াজ", aliasesText: "পিঁয়াজ / পিয়াজ", emoji: "🧅", category: "Spice", sourceDistrict: "Pabna", pricePerKg: 40, marketPrice: 65, surplus: true },
  { id: 5, uid: "MF-105", name: "রাজশাহীর পেঁয়াজ (Onion)", key: "পেঁয়াজ", aliasesText: "পিঁয়াজ", emoji: "🧅", category: "Spice", sourceDistrict: "Rajshahi", pricePerKg: 42, marketPrice: 66, surplus: true },
  { id: 6, uid: "MF-106", name: "টমেটো (Tomato)", key: "টমেটো", aliasesText: "টমাটো / বিলাতি বেগুন", emoji: "🍅", category: "Vegetable", sourceDistrict: "Cumilla", pricePerKg: 26, marketPrice: 55, surplus: true },
  { id: 7, uid: "MF-107", name: "দিনাজপুরী টমেটো (Tomato)", key: "টমেটো", aliasesText: "টমাটো", emoji: "🍅", category: "Vegetable", sourceDistrict: "Dinajpur", pricePerKg: 23, marketPrice: 55, surplus: true },
  { id: 8, uid: "MF-108", name: "বেগুন (Eggplant)", key: "বেগুন", aliasesText: "বাইগুন / বাইগন", emoji: "🍆", category: "Vegetable", sourceDistrict: "Manikganj", pricePerKg: 22, marketPrice: 60, surplus: true },
  { id: 9, uid: "MF-109", name: "নরসিংদীর বেগুন (Eggplant)", key: "বেগুন", aliasesText: "বাইগুন / বাইগন", emoji: "🍆", category: "Vegetable", sourceDistrict: "Narsingdi", pricePerKg: 24, marketPrice: 60, surplus: false },
  { id: 10, uid: "MF-110", name: "কাঁচা মরিচ (Green Chili)", key: "মরিচ", aliasesText: "মইচ / মরচা / ঝাল", emoji: "🌶️", category: "Spice", sourceDistrict: "Jashore", pricePerKg: 54, marketPrice: 110, surplus: true },
  { id: 11, uid: "MF-111", name: "লাউ (Bottle Gourd)", key: "লাউ", aliasesText: "কদু / কদ্দু", emoji: "🫛", category: "Vegetable", sourceDistrict: "Narsingdi", pricePerKg: 25, marketPrice: 55, surplus: true },
  { id: 12, uid: "MF-112", name: "কুমিল্লার লাউ (Bottle Gourd)", key: "লাউ", aliasesText: "কদু / কদ্দু", emoji: "🫛", category: "Vegetable", sourceDistrict: "Cumilla", pricePerKg: 23, marketPrice: 55, surplus: true },
  { id: 13, uid: "MF-113", name: "ঢেঁড়স (Okra)", key: "ঢেঁড়স", aliasesText: "ভেন্ডি / ভিন্ডি", emoji: "🥬", category: "Vegetable", sourceDistrict: "Manikganj", pricePerKg: 28, marketPrice: 65, surplus: true },
  { id: 14, uid: "MF-114", name: "পটল (Pointed Gourd)", key: "পটল", aliasesText: "পটোল", emoji: "🥒", category: "Vegetable", sourceDistrict: "Bogura", pricePerKg: 30, marketPrice: 60, surplus: false },
  { id: 15, uid: "MF-115", name: "শসা (Cucumber)", key: "শসা", aliasesText: "খিরা", emoji: "🥒", category: "Vegetable", sourceDistrict: "Cumilla", pricePerKg: 24, marketPrice: 50, surplus: true },
  { id: 16, uid: "MF-116", name: "মিষ্টি কুমড়া (Pumpkin)", key: "মিষ্টি কুমড়া", aliasesText: "মিঠা কদু / মিষ্টি লাউ", emoji: "🎃", category: "Vegetable", sourceDistrict: "Rangpur", pricePerKg: 20, marketPrice: 42, surplus: true },
  { id: 17, uid: "MF-117", name: "রসুন (Garlic)", key: "রসুন", aliasesText: "রশুন", emoji: "🧄", category: "Spice", sourceDistrict: "Pabna", pricePerKg: 110, marketPrice: 155, surplus: true },
  { id: 18, uid: "MF-118", name: "আদা (Ginger)", key: "আদা", aliasesText: "দেশি আদা", emoji: "🫚", category: "Spice", sourceDistrict: "Dinajpur", pricePerKg: 125, marketPrice: 175, surplus: false },
  { id: 19, uid: "MF-119", name: "পেঁপে (Papaya)", key: "পেঁপে", aliasesText: "পৈপা / কাইশা", emoji: "🍈", category: "Fruit", sourceDistrict: "Jashore", pricePerKg: 20, marketPrice: 40, surplus: false },
  { id: 20, uid: "MF-120", name: "সাগর কলা (Banana)", key: "কলা", aliasesText: "কেলা", emoji: "🍌", category: "Fruit", sourceDistrict: "Narsingdi", pricePerKg: 35, marketPrice: 58, surplus: true },
  { id: 21, uid: "MF-121", name: "আম (Mango)", key: "আম", aliasesText: "রাজশাহীর আম", emoji: "🥭", category: "Fruit", sourceDistrict: "Rajshahi", pricePerKg: 65, marketPrice: 105, surplus: true }
];

const HUB_FORECASTS = [
  { hub: "Dhaka", product: "দেশি আলু (MF-101)", emoji: "🥔", avgDailyKg: 420, predictedMinKg: 380, stockedKg: 380, source: "মুন্সিগঞ্জ", status: "প্রি-স্টকড সম্পন্ন" },
  { hub: "Dhaka", product: "মিনিকেট চাল (MF-201)", emoji: "🌾", avgDailyKg: 650, predictedMinKg: 600, stockedKg: 600, source: "দিনাজপুর", status: "প্রি-স্টকড সম্পন্ন" },
  { hub: "Sylhet", product: "বগুড়ার আলু (MF-102)", emoji: "🥔", avgDailyKg: 210, predictedMinKg: 185, stockedKg: 140, source: "বগুড়া", status: "সংগ্রহ চলমান" },
  { hub: "Sylhet", product: "কুমিল্লার লাউ (MF-112)", emoji: "🫛", avgDailyKg: 140, predictedMinKg: 110, stockedKg: 110, source: "কুমিল্লা", status: "প্রি-স্টকড সম্পন্ন" },
  { hub: "Chattogram", product: "পাবনার পেঁয়াজ (MF-104)", emoji: "🧅", avgDailyKg: 310, predictedMinKg: 280, stockedKg: 280, source: "পাবনা", status: "প্রি-স্টকড সম্পন্ন" },
  { hub: "Rajshahi", product: "দিনাজপুরী টমেটো (MF-107)", emoji: "🍅", avgDailyKg: 160, predictedMinKg: 130, stockedKg: 95, source: "দিনাজপুর", status: "সংগ্রহ চলমান" }
];

const ORDER_STEPS = [
  { title: "অর্ডার গৃহীত", desc: "অর্ডার সিস্টেমে কনফার্ম হয়েছে।" },
  { title: "মাঠ থেকে সংগ্রহ", desc: "অথরিটি সরাসরি কৃষকের কাছ থেকে সংগ্রহ করেছে।" },
  { title: "প্যাকিং সম্পন্ন", desc: "মান যাচাই ও ওজন অনুযায়ী প্যাকিং শেষ।" },
  { title: "পরিবহনে আছে", desc: "গন্তব্য জেলার উদ্দেশ্যে রওনা হয়েছে।" },
  { title: "ডেলিভারি সম্পন্ন", desc: "পণ্য ডেলিভারি ও COD পেমেন্ট সম্পন্ন।" }
];

let buyerDistrict = "Dhaka";
let cart = [];
let currentUser = null;
let lastCreatedOrderId = "MF-ORD-1001";

let orders = [
  {
    id: "MF-ORD-1001",
    customerName: "রাকিব হাসান",
    destDistrict: "Dhaka",
    items: [
      { uid: "MF-201", name: "মিনিকেট চাল", qty: 1 },
      { uid: "MF-202", name: "নাজিরশাইল চাল", qty: 1 },
      { uid: "MF-204", name: "বিআর-২৮ চাল", qty: 1 }
    ],
    itemsSummary: "মিনিকেট চাল [MF-201] (১ কেজি), নাজিরশাইল চাল [MF-202] (১ কেজি), বিআর-২৮ চাল [MF-204] (১ কেজি)",
    totalWeight: 3,
    totalAmount: 257,
    currentStep: 4,
    updatedAt: "সকাল ১০:১৫"
  },
  {
    id: "MF-ORD-1002",
    customerName: "তানজিলা আক্তার",
    destDistrict: "Sylhet",
    items: [
      { uid: "MF-108", name: "বেগুন", qty: 2 },
      { uid: "MF-113", name: "ঢেঁড়স", qty: 3 }
    ],
    itemsSummary: "বেগুন [MF-108] (২ কেজি), ঢেঁড়স [MF-113] (৩ কেজি)",
    totalWeight: 5,
    totalAmount: 213,
    currentStep: 2,
    updatedAt: "সকাল ১১:০০"
  }
];
let selectedOrderId = "MF-ORD-1001";

// DOM References
const toastContainer = document.getElementById("toastContainer");
const buyerDistrictSelect = document.getElementById("buyerDistrict");
const selectedDestLabel = document.getElementById("selectedDestLabel");
const productSearchInput = document.getElementById("productSearchInput");
const sourceDistrictFilter = document.getElementById("sourceDistrictFilter");
const categoryFilter = document.getElementById("categoryFilter");
const productGrid = document.getElementById("productGrid");
const productCountLabel = document.getElementById("productCountLabel");

const bulkOrderForm = document.getElementById("bulkOrderForm");
const bulkProductIdInput = document.getElementById("bulkProductIdInput");
const bulkQtyInput = document.getElementById("bulkQtyInput");

const cartOverlay = document.getElementById("cartOverlay");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartCount = document.getElementById("cartCount");
const cartWeightBadge = document.getElementById("cartWeightBadge");
const cartItemsContainer = document.getElementById("cartItemsContainer");

const savingsBanner = document.getElementById("savingsBanner");
const summarySavings = document.getElementById("summarySavings");
const summaryDistrict = document.getElementById("summaryDistrict");
const summaryWeight = document.getElementById("summaryWeight");
const summarySubtotal = document.getElementById("summarySubtotal");
const summaryDelivery = document.getElementById("summaryDelivery");
const summaryTotal = document.getElementById("summaryTotal");

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

const checkoutForm = document.getElementById("checkoutForm");
const orderModal = document.getElementById("orderModal");
const orderModalText = document.getElementById("orderModalText");
const closeModalBtn = document.getElementById("closeModalBtn");
const goToTrackBtn = document.getElementById("goToTrackBtn");

const ordersListEl = document.getElementById("ordersList");
const trackerDetailCard = document.getElementById("trackerDetailCard");
const trackSearchForm = document.getElementById("trackSearchForm");
const trackOrderInput = document.getElementById("trackOrderInput");

const hubSelectFilter = document.getElementById("hubSelectFilter");
const hubKpiRow = document.getElementById("hubKpiRow");
const hubForecastGrid = document.getElementById("hubForecastGrid");

const authTabBtn = document.getElementById("authTabBtn");
const userBadge = document.getElementById("userBadge");
const userAvatarInitial = document.getElementById("userAvatarInitial");
const userBadgeName = document.getElementById("userBadgeName");
const logoutBtn = document.getElementById("logoutBtn");
const loginFormPanel = document.getElementById("loginFormPanel");
const registerFormPanel = document.getElementById("registerFormPanel");
const demoLoginBtn = document.getElementById("demoLoginBtn");

// Toast Notification Helper
function showToast(message, type = "success") {
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 250);
  }, 3000);
}

// Tab Switching
window.switchTab = function (tabId) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === tabId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => window.switchTab(btn.dataset.tab));
});

// Auth Sub-Tabs
document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".auth-form").forEach((f) => f.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.auth).classList.add("active");
  });
});

function setLoggedInUser(user) {
  currentUser = user;
  buyerDistrict = user.district;
  buyerDistrictSelect.value = user.district;
  selectedDestLabel.textContent = DISTRICT_LABELS[user.district];

  userAvatarInitial.textContent = user.name.charAt(0);
  userBadgeName.textContent = user.name;
  userBadge.classList.remove("hidden");
  authTabBtn.classList.add("hidden");

  document.getElementById("customerName").value = user.name;
  document.getElementById("customerPhone").value = user.phone;
  document.getElementById("customerAddress").value = user.address || "";

  renderProducts();
  updateCartUI();
  showToast(`স্বাগতম, ${user.name}! লগইন সম্পন্ন হয়েছে।`);
  window.switchTab("marketplaceView");
}

logoutBtn.addEventListener("click", () => {
  currentUser = null;
  userBadge.classList.add("hidden");
  authTabBtn.classList.remove("hidden");
  checkoutForm.reset();
  showToast("সফলভাবে লগআউট করা হয়েছে।");
});

loginFormPanel.addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.getElementById("loginPhone").value.trim();
  const saved = JSON.parse(localStorage.getItem("mf_user") || "null");
  if (saved && saved.phone === phone) {
    setLoggedInUser(saved);
  } else {
    setLoggedInUser({
      name: "রাকিব হাসান",
      phone,
      district: buyerDistrict,
      address: `${DISTRICT_LABELS[buyerDistrict]} সদর`
    });
  }
});

demoLoginBtn.addEventListener("click", () => {
  setLoggedInUser({
    name: "রাকিব হাসান",
    phone: "01711000000",
    district: "Dhaka",
    address: "মিরপুর-১০, ঢাকা"
  });
});

registerFormPanel.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = {
    name: document.getElementById("regName").value.trim(),
    phone: document.getElementById("regPhone").value.trim(),
    district: document.getElementById("regDistrict").value,
    address: document.getElementById("regAddress").value.trim()
  };
  localStorage.setItem("mf_user", JSON.stringify(user));
  setLoggedInUser(user);
});

function getRouteInfo(source, dest) {
  return ROUTE_MATRIX[source]?.[dest] || { km: 200, hrs: "৬–৮ ঘণ্টা" };
}

function calculateDeliveryFee(totalWeightKg, items) {
  if (totalWeightKg === 0 || items.length === 0) return 0;
  const maxKm = Math.max(...items.map((item) => getRouteInfo(item.sourceDistrict, buyerDistrict).km));
  const baseFee = maxKm <= 120 ? 35 : maxKm <= 280 ? 55 : 75;
  return Math.round(baseFee + totalWeightKg * 6);
}

function resolveSearchTerm(rawTerm) {
  const q = rawTerm.trim();
  if (!q) return "";
  for (const entry of REGIONAL_ALIASES) {
    if (entry.aliases.some((alias) => q.includes(alias))) {
      return entry.standard;
    }
  }
  return q;
}

function renderProducts() {
  const srcFilter = sourceDistrictFilter.value;
  const catFilter = categoryFilter.value;
  const rawSearch = productSearchInput.value.trim();
  const upperSearch = rawSearch.toUpperCase();
  const normalizedSearch = resolveSearchTerm(rawSearch);

  const filtered = PRODUCTS.filter((p) => {
    const matchSrc = srcFilter === "ALL" || p.sourceDistrict === srcFilter;
    const matchCat = catFilter === "ALL" || p.category === catFilter;
    const matchSearch =
      !rawSearch ||
      p.uid.toUpperCase().includes(upperSearch) ||
      p.name.toLowerCase().includes(rawSearch.toLowerCase()) ||
      p.key.includes(normalizedSearch) ||
      p.aliasesText.includes(rawSearch);
    return matchSrc && matchCat && matchSearch;
  });

  productCountLabel.textContent = filtered.length;

  if (filtered.length === 0) {
    productGrid.innerHTML = `<div class="surface-card" style="grid-column:1/-1; text-align:center; color:#475569;">এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি। অন্য নাম বা জেলা দিয়ে চেষ্টা করুন।</div>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map((p) => {
      const route = getRouteInfo(p.sourceDistrict, buyerDistrict);
      const srcBn = DISTRICT_LABELS[p.sourceDistrict];
      return `
        <article class="product-card">
          <div class="card-head">
            <div class="item-thumb">${p.emoji}</div>
            <div class="card-badges">
              <span class="uid-pill">ID: ${p.uid}</span>
              ${p.surplus ? `<span class="surplus-pill">উদ্বৃত্ত · ${srcBn}</span>` : ""}
            </div>
          </div>
          <h3>${p.name}</h3>
          <div class="alias-line">আঞ্চলিক নাম: ${p.aliasesText}</div>
          <div class="delivery-meta">
            <span>উৎস জেলা: <strong>${srcBn}</strong> (${route.km} কি.মি.)</span>
            <span>ডেলিভারি সময়: <strong>${route.hrs}</strong></span>
          </div>
          <div class="price-row">
            <div class="price-tag">৳ ${p.pricePerKg} / কেজি</div>
            <span class="market-compare">বাজার দর ৳${p.marketPrice}</span>
          </div>
          <div class="card-footer">
            <select class="qty-picker" id="qty-${p.id}" aria-label="পরিমাণ">
              <option value="1">১ কেজি (স্যাম্পল)</option>
              <option value="2">২ কেজি (স্যাম্পল)</option>
              <option value="5">৫ কেজি</option>
              <option value="10">১০ কেজি</option>
              <option value="25">২৫ কেজি</option>
              <option value="50">৫০ কেজি</option>
              <option value="100">১০০ কেজি</option>
            </select>
            <button type="button" class="btn-primary" style="flex:1;" onclick="addToCart(${p.id})">কার্টে যোগ করুন</button>
          </div>
        </article>
      `;
    })
    .join("");
}

bulkOrderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const uidQuery = bulkProductIdInput.value.trim().toUpperCase();
  const qty = parseInt(bulkQtyInput.value, 10);

  const product = PRODUCTS.find((p) => p.uid.toUpperCase() === uidQuery);
  if (!product) {
    showToast(`"${uidQuery}" আইডির কোনো পণ্য পাওয়া যায়নি। উদাহরণ: MF-201 বা MF-102`, "error");
    return;
  }
  if (!qty || qty <= 0) {
    showToast("সঠিক পরিমাণ (কেজি) লিখুন।", "error");
    return;
  }

  window.addToCart(product.id, qty);
  cartOverlay.classList.remove("hidden");
  bulkProductIdInput.value = "";
});

window.prefillBulkOrder = function (uid) {
  window.switchTab("marketplaceView");
  bulkProductIdInput.value = uid;
  bulkQtyInput.value = 100;
  setTimeout(() => {
    bulkProductIdInput.scrollIntoView({ behavior: "smooth", block: "center" });
    bulkProductIdInput.focus();
  }, 150);
};

window.addToCart = function (productId, customQty = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const qtySelect = document.getElementById(`qty-${productId}`);
  const qty = customQty || (qtySelect ? parseInt(qtySelect.value, 10) : 1);

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }
  updateCartUI();
  showToast(`${product.key} (${qty} কেজি) কার্টে যোগ হয়েছে।`);
};

window.changeCartQty = function (productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  updateCartUI();
};

window.removeFromCart = function (productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartUI();
};

function updateCartUI() {
  const totalItems = cart.length;
  const totalWeight = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.pricePerKg * item.qty, 0);
  const marketSubtotal = cart.reduce((sum, item) => sum + (item.marketPrice || item.pricePerKg) * item.qty, 0);
  const delivery = calculateDeliveryFee(totalWeight, cart);
  const total = subtotal + delivery;
  const netSavings = Math.max(0, marketSubtotal - total);

  cartCount.textContent = totalItems;
  cartWeightBadge.textContent = totalWeight;
  summaryDistrict.textContent = DISTRICT_LABELS[buyerDistrict];
  summaryWeight.textContent = totalWeight;
  summarySubtotal.textContent = subtotal;
  summaryDelivery.textContent = delivery;
  summaryTotal.textContent = total;

  if (netSavings > 0) {
    summarySavings.textContent = netSavings;
    savingsBanner.classList.remove("hidden");
  } else {
    savingsBanner.classList.add("hidden");
  }

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="color:#64748b; text-align:center; padding:36px 0;">আপনার কার্টটি বর্তমানে খালি।</p>`;
  } else {
    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-row">
          <div>
            <strong>${item.emoji} ${item.name}</strong> <span class="uid-pill">${item.uid}</span>
            <div style="font-size:0.8rem; color:#475569; margin-top:3px;">
              উৎস: ${DISTRICT_LABELS[item.sourceDistrict]} · ৳${item.pricePerKg}/কেজি · মোট <strong>৳${item.qty * item.pricePerKg}</strong>
            </div>
            <div class="qty-bar">
              <button type="button" class="qty-step" onclick="changeCartQty(${item.id}, -1)">-</button>
              <span style="font-size:0.84rem; font-weight:600;">${item.qty} কেজি</span>
              <button type="button" class="qty-step" onclick="changeCartQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <button type="button" class="remove-btn" onclick="removeFromCart(${item.id})">বাদ দিন</button>
        </div>
      `
      )
      .join("");
  }
}

// Simulated Buyer-Side AI Cost-Proximity Optimizer
function runMockAiOptimizer(queryText) {
  let targetDest = buyerDistrict;
  if (queryText.includes("সিলেট")) targetDest = "Sylhet";
  else if (queryText.includes("ঢাকা")) targetDest = "Dhaka";
  else if (queryText.includes("চট্টগ্রাম")) targetDest = "Chattogram";
  else if (queryText.includes("রাজশাহী")) targetDest = "Rajshahi";
  else if (queryText.includes("খুলনা")) targetDest = "Khulna";

  buyerDistrict = targetDest;
  buyerDistrictSelect.value = targetDest;
  selectedDestLabel.textContent = DISTRICT_LABELS[targetDest];
  renderProducts();
  updateCartUI();

  const requested = [];
  const translations = [];

  REGIONAL_ALIASES.forEach((entry) => {
    const matchedAlias = entry.aliases.find((alias) => queryText.includes(alias));
    if (matchedAlias) {
      const regex = new RegExp(`([০-৯0-9]+)\\s*কেজি\\s*${matchedAlias}`);
      const match = queryText.match(regex);
      let qty = entry.defaultQty;
      if (match) {
        const bnToEn = match[1].replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d));
        qty = parseInt(bnToEn, 10) || entry.defaultQty;
      }
      if (!requested.some((r) => r.key === entry.standard)) {
        requested.push({ key: entry.standard, qty });
        if (matchedAlias !== entry.standard) {
          translations.push(`"${matchedAlias}" → <strong>${entry.standard}</strong>`);
        }
      }
    }
  });

  if (requested.length === 0) {
    requested.push({ key: "আলু", qty: 3 }, { key: "টমেটো", qty: 2 });
  }

  const recommendations = requested.map((req) => {
    const candidates = PRODUCTS.filter((p) => p.key === req.key);
    let best = candidates[0];
    let bestScore = Infinity;

    candidates.forEach((cand) => {
      const route = getRouteInfo(cand.sourceDistrict, targetDest);
      const score = cand.pricePerKg * req.qty + route.km * 0.15;
      if (score < bestScore) {
        bestScore = score;
        best = cand;
      }
    });

    return { product: best, qty: req.qty, route: getRouteInfo(best.sourceDistrict, targetDest) };
  });

  const totalWeight = recommendations.reduce((s, r) => s + r.qty, 0);
  const productCost = recommendations.reduce((s, r) => s + r.product.pricePerKg * r.qty, 0);
  const marketCost = recommendations.reduce((s, r) => s + r.product.marketPrice * r.qty, 0);
  const deliveryCost = calculateDeliveryFee(
    totalWeight,
    recommendations.map((r) => r.product)
  );
  const totalCost = productCost + deliveryCost;
  const savings = Math.max(0, marketCost - totalCost);

  return { targetDest, translations, recommendations, totalWeight, productCost, deliveryCost, totalCost, savings };
}

function appendChatMessage(html, isUser = false) {
  const div = document.createElement("div");
  div.className = `chat-msg ${isUser ? "user" : "bot"}`;
  div.innerHTML = html;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

function handleAiQuery(queryText) {
  appendChatMessage(`<p>${queryText}</p>`, true);
  const typingBubble = appendChatMessage(`<p style="color:#64748b;">হাব, দূরত্ব ও বাজারদর বিশ্লেষণ করা হচ্ছে...</p>`, false);

  setTimeout(() => {
    typingBubble.remove();
    const res = runMockAiOptimizer(queryText);
    const destBn = DISTRICT_LABELS[res.targetDest];
    const translationHtml =
      res.translations.length > 0
        ? `<div class="dialect-tag">আঞ্চলিক নাম শনাক্তকরণ: ${res.translations.join(", ")}</div>`
        : "";

    const itemsHtml = res.recommendations
      .map(
        (r) =>
          `<li>${r.product.emoji} <strong>${r.product.name}</strong> [<code>${r.product.uid}</code>] (${r.qty} কেজি) — উৎস: <strong>${DISTRICT_LABELS[r.product.sourceDistrict]}</strong> (৳${r.product.pricePerKg}/কেজি, সময়: ${r.route.hrs})</li>`
      )
      .join("");

    const bundlePayload = encodeURIComponent(
      JSON.stringify(res.recommendations.map((r) => ({ id: r.product.id, qty: r.qty })))
    );

    appendChatMessage(`
      ${translationHtml}
      <p><strong>${destBn}</strong> জেলার সাশ্রয়ী হাব:</p>
      <div class="ai-quote-card">
        <ul style="padding-left:16px; margin-bottom:7px;">${itemsHtml}</ul>
        <div>ওজন: <strong>${res.totalWeight} কেজি</strong> · পণ্য: <strong>৳${res.productCost}</strong></div>
        <div>ডেলিভারি: <strong>৳${res.deliveryCost}</strong> · <strong>মোট: ৳${res.totalCost}</strong></div>
        ${res.savings > 0 ? `<div class="ai-quote-savings">✓ সাশ্রয়: ৳${res.savings}</div>` : ""}
        <button type="button" class="ai-quote-btn" onclick="addAiBundle('${bundlePayload}')">কার্টে যোগ করুন</button>
      </div>
    `);
  }, 380);
}

window.addAiBundle = function (encoded) {
  const items = JSON.parse(decodeURIComponent(encoded));
  items.forEach((it) => window.addToCart(it.id, it.qty));
  cartOverlay.classList.remove("hidden");
};

// Hub AI Demand Forecast Render
function renderHubForecasts() {
  const selectedHub = hubSelectFilter.value;
  const list = selectedHub === "ALL" ? HUB_FORECASTS : HUB_FORECASTS.filter((h) => h.hub === selectedHub);

  const totalAvg = list.reduce((s, i) => s + i.avgDailyKg, 0);
  const totalTarget = list.reduce((s, i) => s + i.predictedMinKg, 0);
  const totalStocked = list.reduce((s, i) => s + i.stockedKg, 0);
  const readyPct = totalTarget > 0 ? Math.round((totalStocked / totalTarget) * 100) : 0;

  hubKpiRow.innerHTML = `
    <div class="kpi-card">
      <span>দৈনিক গড় চাহিদা</span>
      <strong>${totalAvg} কেজি</strong>
      <small>নির্বাচিত হাবসমূহের মোট চাহিদা</small>
    </div>
    <div class="kpi-card">
      <span>AI প্রি-স্টক টার্গেট</span>
      <strong>${totalTarget} কেজি</strong>
      <small>ন্যূনতম নিরাপদ মজুত পূর্বাভাস</small>
    </div>
    <div class="kpi-card">
      <span>বর্তমান প্রি-স্টক প্রস্তুতি</span>
      <strong>${readyPct}%</strong>
      <small>${totalStocked} কেজি ইতিমধ্যে সংগৃহীত</small>
    </div>
    <div class="kpi-card">
      <span>সম্ভাব্য অপচয় হ্রাস</span>
      <strong>~৩৫%</strong>
      <small>UN SDG Target 12.3 অনুযায়ী</small>
    </div>
  `;

  hubForecastGrid.innerHTML = list
    .map((item) => {
      const pct = Math.min(100, Math.round((item.stockedKg / item.predictedMinKg) * 100));
      const isDone = item.status === "প্রি-স্টকড সম্পন্ন";
      return `
      <article class="forecast-card">
        <div class="forecast-head">
          <strong>${item.emoji} ${item.product}</strong>
          <span class="surplus-pill ${isDone ? "" : "warn"}">${DISTRICT_LABELS[item.hub]} হাব</span>
        </div>
        <div class="delivery-meta">
          <span>প্রাথমিক উৎস: <strong>${item.source}</strong></span>
          <span>অবস্থা: <strong>${item.status}</strong></span>
        </div>
        <div class="forecast-stats">
          <div class="stat-tile">
            <span>দৈনিক গড় চাহিদা</span>
            <strong>${item.avgDailyKg} কেজি</strong>
          </div>
          <div class="stat-tile">
            <span>AI প্রি-স্টক টার্গেট</span>
            <strong>${item.predictedMinKg} কেজি</strong>
          </div>
        </div>
        <div class="progress-wrap">
          <div class="progress-label">
            <span>সংগ্রহ অগ্রগতি (${item.stockedKg}/${item.predictedMinKg} কেজি)</span>
            <strong>${pct}%</strong>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
        </div>
      </article>
    `;
    })
    .join("");
}

// Order Tracking (Read-Only)
function renderOrdersList() {
  ordersListEl.innerHTML = orders
    .map(
      (ord) => `
      <button type="button" class="order-selector ${ord.id === selectedOrderId ? "active" : ""}" onclick="selectOrder('${ord.id}')">
        <div class="order-sel-top">
          <span>${ord.id}</span>
          <span>৳${ord.totalAmount}</span>
        </div>
        <div class="order-sel-sub">${ord.customerName} · ${DISTRICT_LABELS[ord.destDistrict]}</div>
        <div class="order-sel-sub">ধাপ: ${ORDER_STEPS[ord.currentStep].title}</div>
      </button>
    `
    )
    .join("");
}

window.selectOrder = function (orderId) {
  selectedOrderId = orderId;
  renderOrdersList();
  renderOrderTracker();
};

function renderOrderTracker() {
  const ord = orders.find((o) => o.id === selectedOrderId);
  if (!ord) {
    trackerDetailCard.innerHTML = `<p style="color:#475569;">কোনো অর্ডার পাওয়া যায়নি।</p>`;
    return;
  }

  const stepsHtml = ORDER_STEPS.map((step, idx) => {
    let stateClass = "";
    let icon = idx + 1;
    if (idx < ord.currentStep) {
      stateClass = "done";
      icon = "✓";
    } else if (idx === ord.currentStep) {
      stateClass = ord.currentStep === ORDER_STEPS.length - 1 ? "done" : "current";
      icon = ord.currentStep === ORDER_STEPS.length - 1 ? "✓" : idx + 1;
    }

    return `
      <div class="step-row ${stateClass}">
        <div class="step-dot">${icon}</div>
        <div class="step-text">
          <strong>${step.title}</strong>
          <span>${step.desc}</span>
        </div>
      </div>
    `;
  }).join("");

  const reorderChips = ord.items
    .map(
      (it) =>
        `<button type="button" class="reorder-chip" onclick="prefillBulkOrder('${it.uid}')">${it.name} [${it.uid}] — বড় অর্ডার করুন</button>`
    )
    .join("");

  trackerDetailCard.innerHTML = `
    <div class="tracker-top">
      <div>
        <h3>অর্ডার আইডি: ${ord.id}</h3>
        <p style="font-size:0.86rem; color:#475569; margin-top:4px;">
          ক্রেতা: <strong>${ord.customerName}</strong> · গন্তব্য: <strong>${DISTRICT_LABELS[ord.destDistrict]}</strong><br/>
          পণ্য: ${ord.itemsSummary} (${ord.totalWeight} কেজি · মোট ৳${ord.totalAmount})
        </p>
      </div>
      <span class="surplus-pill">${ORDER_STEPS[ord.currentStep].title}</span>
    </div>

    <div class="stepper">${stepsHtml}</div>

    <div class="reorder-panel">
      <h4>ইউনিক ID দিয়ে বড় অর্ডার (১০০+ কেজি):</h4>
      <div class="reorder-actions">${reorderChips}</div>
    </div>

    <div class="info-callout">
      সর্বশেষ আপডেট: <strong>${ord.updatedAt}</strong> (অথরিটি টিম কর্তৃক)
    </div>
  `;
}

trackSearchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const queryId = trackOrderInput.value.trim().toUpperCase();
  if (!queryId) return;
  const found = orders.find((o) => o.id.toUpperCase() === queryId);
  if (found) {
    selectOrder(found.id);
    showToast(`অর্ডার ${found.id} পাওয়া গেছে।`);
  } else {
    showToast(`"${queryId}" আইডির কোনো অর্ডার পাওয়া যায়নি। উদাহরণ: MF-ORD-1001`, "error");
  }
});

// Event Listeners
buyerDistrictSelect.addEventListener("change", (e) => {
  buyerDistrict = e.target.value;
  selectedDestLabel.textContent = DISTRICT_LABELS[buyerDistrict];
  renderProducts();
  updateCartUI();
  showToast(`ডেলিভারি গন্তব্য ${DISTRICT_LABELS[buyerDistrict]} নির্ধারণ করা হয়েছে।`);
});

productSearchInput.addEventListener("input", renderProducts);
sourceDistrictFilter.addEventListener("change", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
hubSelectFilter.addEventListener("change", renderHubForecasts);

openCartBtn.addEventListener("click", () => cartOverlay.classList.remove("hidden"));
closeCartBtn.addEventListener("click", () => cartOverlay.classList.add("hidden"));
cartOverlay.addEventListener("click", (e) => {
  if (e.target === cartOverlay) cartOverlay.classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    cartOverlay.classList.add("hidden");
    orderModal.classList.add("hidden");
  }
});

document.querySelectorAll(".suggestion-pill").forEach((btn) => {
  btn.addEventListener("click", () => handleAiQuery(btn.dataset.query));
});

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = chatInput.value.trim();
  if (!q) return;
  chatInput.value = "";
  handleAiQuery(q);
});

checkoutForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("অনুগ্রহ করে আগে কার্টে কিছু পণ্য যোগ করুন।", "error");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const totalWeight = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.pricePerKg * i.qty, 0);
  const delivery = calculateDeliveryFee(totalWeight, cart);
  const totalAmount = subtotal + delivery;
  const orderItems = cart.map((i) => ({ uid: i.uid, name: i.key, qty: i.qty }));
  const itemsSummary = cart.map((i) => `${i.key} [${i.uid}] (${i.qty} কেজি)`).join(", ");

  const newOrderId = `MF-ORD-${1001 + orders.length}`;
  orders.unshift({
    id: newOrderId,
    customerName: name,
    destDistrict: buyerDistrict,
    items: orderItems,
    itemsSummary,
    totalWeight,
    totalAmount,
    currentStep: 0,
    updatedAt: "এইমাত্র"
  });
  lastCreatedOrderId = newOrderId;
  selectedOrderId = newOrderId;

  orderModalText.textContent = `ধন্যবাদ ${name}! আপনার অর্ডার আইডি: ${newOrderId}। মোট ৳${totalAmount} (Cash on Delivery) অর্ডারটি কনফার্ম হয়েছে।`;

  cart = [];
  updateCartUI();
  renderOrdersList();
  renderOrderTracker();

  cartOverlay.classList.add("hidden");
  orderModal.classList.remove("hidden");
  if (!currentUser) checkoutForm.reset();
});

goToTrackBtn.addEventListener("click", () => {
  orderModal.classList.add("hidden");
  selectOrder(lastCreatedOrderId);
  window.switchTab("trackingView");
});

closeModalBtn.addEventListener("click", () => orderModal.classList.add("hidden"));

// Initial Render
renderProducts();
updateCartUI();
renderOrdersList();
renderOrderTracker();
renderHubForecasts();
