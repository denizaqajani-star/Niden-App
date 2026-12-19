const words = [
    ["Ho\u015f Geldiniz!", "Welcome!", "\u062e\u0648\u0634 \u0622\u0645\u062f\u06cc\u062f!"],
    ["E-posta", "Email", "\u0627\u06cc\u0645\u06cc\u0644"],
    ["\u015eifre", "Password", "\u0631\u0645\u0632 \u0639\u0628\u0648\u0631"],
    ["Giri\u015f Yap", "Sign In", "\u0648\u0631\u0648\u062f"],
    ["Hesap Olu\u015ftur", "Create Account", "\u0633\u0627\u062e\u062a \u062d\u0633\u0627\u0628"],
    ["Misafir Olarak Devam Et",
        "Continue as Guest",
        "\u0627\u062f\u0627\u0645\u0647 \u0628\u0647 \u0639\u0646\u0648\u0627\u0646 \u0645\u0647\u0645\u0627\u0646"],
    ["\u00c7\u0131k\u0131\u015f Yap", "Sign Out", "\u062e\u0631\u0648\u062c"],
    ["veya", "or", "\u06cc\u0627"],
    ["Ana Sayfa", "Home", "\u062e\u0627\u0646\u0647"],
    ["Genel Bak\u0131\u015f", "Overview", "\u0646\u0645\u0627\u06cc \u06a9\u0644\u06cc"],
    ["Profil", "Profile", "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644"],
    ["Sa\u011fl\u0131k & \u0130la\u00e7",
        "Health & Medication",
        "\u0633\u0644\u0627\u0645\u062a \u0648 \u062f\u0627\u0631\u0648"],
    ["Sa\u011fl\u0131k", "Health", "\u0633\u0644\u0627\u0645\u062a"],
    ["Beslenme", "Nutrition", "\u062a\u063a\u0630\u06cc\u0647"],
    ["An\u0131lar", "Memories", "\u062e\u0627\u0637\u0631\u0627\u062a"],
    ["Ma\u011faza", "Shop", "\u0641\u0631\u0648\u0634\u06af\u0627\u0647"],
    ["Bildirimler", "Notifications", "\u0627\u0639\u0644\u0627\u0646\u200c\u0647\u0627"],
    ["Niden\u2019in D\u00fcnyas\u0131",
        "Niden's World",
        "\u062f\u0646\u06cc\u0627\u06cc \u0646\u06cc\u062f\u0646"],
    ["Anne & Baba Profili",
        "Parents' Profiles",
        "\u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u0648\u0627\u0644\u062f\u06cc\u0646"],
    ["Ailem", "My Family", "\u062e\u0627\u0646\u0648\u0627\u062f\u0647 \u0645\u0646"],
    ["D\u00fcnyam", "My World", "\u062f\u0646\u06cc\u0627\u06cc \u0645\u0646"],
    ["Bir \u00f6m\u00fcr birlikte.",
        "A lifetime together.",
        "\u06cc\u06a9 \u0639\u0645\u0631 \u062f\u0631 \u06a9\u0646\u0627\u0631 \u0647\u0645."],
    ["HER PAT\u0130 B\u0130R H\u0130K\u00c2YE",
        "EVERY PAW TELLS A STORY",
        "\u0647\u0631 \u067e\u0646\u062c\u0647 \u06cc\u06a9 \u062f\u0627\u0633\u062a\u0627\u0646"],
    ["Birlikte ge\u00e7irdi\u011finiz her an de\u011ferli.",
        "Every moment together matters.",
        "\u0647\u0631 \u0644\u062d\u0638\u0647 \u062f\u0631 \u06a9\u0646\u0627\u0631 \u0647\u0645 \u0627\u0631\u0632\u0634\u0645\u0646\u062f \u0627\u0633\u062a."],
    ["Profili d\u00fczenle",
        "Edit profile",
        "\u0648\u06cc\u0631\u0627\u06cc\u0634 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644"],
    ["Su kab\u0131n\u0131 kontrol et",
        "Check water bowl",
        "\u0628\u0631\u0631\u0633\u06cc \u0638\u0631\u0641 \u0622\u0628"],
    ["Y\u00fcr\u00fcy\u00fc\u015f",
        "Walk",
        "\u067e\u06cc\u0627\u062f\u0647\u200c\u0631\u0648\u06cc"],
    ["Oyun zaman\u0131", "Playtime", "\u0632\u0645\u0627\u0646 \u0628\u0627\u0632\u06cc"],
    ["Yap\u0131lacak", "To do", "\u0627\u0646\u062c\u0627\u0645 \u0646\u0634\u062f\u0647"],
    ["\u2713 Tamam", "\u2713 Done", "\u2713 \u0627\u0646\u062c\u0627\u0645 \u0634\u062f"],
    ["Yakla\u015fan hat\u0131rlatmalar",
        "Upcoming reminders",
        "\u06cc\u0627\u062f\u0622\u0648\u0631\u06cc\u200c\u0647\u0627\u06cc \u0622\u06cc\u0646\u062f\u0647"],
    ["Dijital kimlik",
        "Digital identity",
        "\u0647\u0648\u06cc\u062a \u062f\u06cc\u062c\u06cc\u062a\u0627\u0644"],
    ["Evcil hayvan\u0131n ad\u0131",
        "Pet name",
        "\u0646\u0627\u0645 \u062d\u06cc\u0648\u0627\u0646 \u062e\u0627\u0646\u06af\u06cc"],
    ["Irk / t\u00fcr", "Breed / species", "\u0646\u0698\u0627\u062f / \u06af\u0648\u0646\u0647"],
    ["Do\u011fum tarihi", "Birth date", "\u062a\u0627\u0631\u06cc\u062e \u062a\u0648\u0644\u062f"],
    ["Do\u011fum Tarihi", "Birth date", "\u062a\u0627\u0631\u06cc\u062e \u062a\u0648\u0644\u062f"],
    ["Cinsiyet", "Gender", "\u062c\u0646\u0633\u06cc\u062a"],
    ["Kilo (kg)", "Weight (kg)", "\u0648\u0632\u0646 (\u06a9\u06cc\u0644\u0648\u06af\u0631\u0645)"],
    ["Boy (cm)",
        "Height (cm)",
        "\u0642\u062f (\u0633\u0627\u0646\u062a\u06cc\u200c\u0645\u062a\u0631)"],
    ["Karakteri ve davran\u0131\u015flar\u0131",
        "Personality and behavior",
        "\u0634\u062e\u0635\u06cc\u062a \u0648 \u0631\u0641\u062a\u0627\u0631"],
    ["Kaydet", "Save", "\u0630\u062e\u06cc\u0631\u0647"],
    ["Sil", "Delete", "\u062d\u0630\u0641"],
    ["Yeni sa\u011fl\u0131k kayd\u0131",
        "New health record",
        "\u062b\u0628\u062a \u0633\u0644\u0627\u0645\u062a \u062c\u062f\u06cc\u062f"],
    ["Kay\u0131t t\u00fcr\u00fc", "Record type", "\u0646\u0648\u0639 \u062b\u0628\u062a"],
    ["\u0130la\u00e7", "Medication", "\u062f\u0627\u0631\u0648"],
    ["A\u015f\u0131", "Vaccination", "\u0648\u0627\u06a9\u0633\u0646"],
    ["Veteriner randevusu",
        "Vet appointment",
        "\u0648\u0642\u062a \u062f\u0627\u0645\u067e\u0632\u0634\u06a9"],
    ["Hastal\u0131k", "Illness", "\u0628\u06cc\u0645\u0627\u0631\u06cc"],
    ["\u00d6l\u00e7\u00fcm",
        "Measurement",
        "\u0627\u0646\u062f\u0627\u0632\u0647\u200c\u06af\u06cc\u0631\u06cc"],
    ["Ba\u015fl\u0131k / ila\u00e7 ad\u0131",
        "Title / medication name",
        "\u0639\u0646\u0648\u0627\u0646 / \u0646\u0627\u0645 \u062f\u0627\u0631\u0648"],
    ["Tarih", "Date", "\u062a\u0627\u0631\u06cc\u062e"],
    ["Saat", "Time", "\u0633\u0627\u0639\u062a"],
    ["Beslenme plan\u0131",
        "Meal plan",
        "\u0628\u0631\u0646\u0627\u0645\u0647 \u063a\u0630\u0627\u06cc\u06cc"],
    ["Mama / \u00f6\u011f\u00fcn", "Food / meal", "\u063a\u0630\u0627 / \u0648\u0639\u062f\u0647"],
    ["\u00d6\u011f\u00fcn saati", "Meal time", "\u0632\u0645\u0627\u0646 \u063a\u0630\u0627"],
    ["\u00d6\u011f\u00fcnler", "Meals", "\u0648\u0639\u062f\u0647\u200c\u0647\u0627"],
    ["Yeni an\u0131", "New memory", "\u062e\u0627\u0637\u0631\u0647 \u062c\u062f\u06cc\u062f"],
    ["An\u0131n\u0131n ad\u0131",
        "Memory title",
        "\u0639\u0646\u0648\u0627\u0646 \u062e\u0627\u0637\u0631\u0647"],
    ["Hik\u00e2yeniz", "Your story", "\u062f\u0627\u0633\u062a\u0627\u0646 \u0634\u0645\u0627"],
    ["An\u0131 defteri",
        "Memory book",
        "\u062f\u0641\u062a\u0631 \u062e\u0627\u0637\u0631\u0627\u062a"],
    ["G\u00fcvenli alan", "Safe zone", "\u0645\u062d\u062f\u0648\u062f\u0647 \u0627\u0645\u0646"],
    ["Pil", "Battery", "\u0628\u0627\u062a\u0631\u06cc"],
    ["Uyar\u0131y\u0131 test et",
        "Test alert",
        "\u0622\u0632\u0645\u0627\u06cc\u0634 \u0647\u0634\u062f\u0627\u0631"],
    ["Loop modelleri",
        "Loop models",
        "\u0645\u062f\u0644\u200c\u0647\u0627\u06cc \u0644\u0648\u067e"],
    ["Sepete ekle",
        "Add to cart",
        "\u0627\u0641\u0632\u0648\u062f\u0646 \u0628\u0647 \u0633\u0628\u062f"],
    ["Sepet", "Cart", "\u0633\u0628\u062f \u062e\u0631\u06cc\u062f"],
    ["Sepetiniz bo\u015f.",
        "Your cart is empty.",
        "\u0633\u0628\u062f \u062e\u0631\u06cc\u062f \u062e\u0627\u0644\u06cc \u0627\u0633\u062a."],
    ["Hat\u0131rlatma merkezi",
        "Reminder center",
        "\u0645\u0631\u06a9\u0632 \u06cc\u0627\u062f\u0622\u0648\u0631\u06cc"],
    ["Tamamland\u0131", "Completed", "\u0627\u0646\u062c\u0627\u0645 \u0634\u062f"],
    ["Zaman\u0131 geldi",
        "Due now",
        "\u0632\u0645\u0627\u0646 \u0627\u0646\u062c\u0627\u0645 \u0631\u0633\u06cc\u062f\u0647"],
    ["Planland\u0131",
        "Scheduled",
        "\u0628\u0631\u0646\u0627\u0645\u0647\u200c\u0631\u06cc\u0632\u06cc \u0634\u062f\u0647"],
    ["Geri al", "Undo", "\u0628\u0627\u0632\u06af\u0631\u062f\u0627\u0646\u06cc"],
    ["Anne", "Mom", "\u0645\u0627\u062f\u0631"],
    ["Baba", "Dad", "\u067e\u062f\u0631"],
    ["Ad Soyad",
        "Full name",
        "\u0646\u0627\u0645 \u0648 \u0646\u0627\u0645 \u062e\u0627\u0646\u0648\u0627\u062f\u06af\u06cc"],
    ["Telefon", "Phone", "\u062a\u0644\u0641\u0646"],
    ["Adres", "Address", "\u0622\u062f\u0631\u0633"],
    ["Meslek", "Occupation", "\u0634\u063a\u0644"],
    ["\u0130la\u00e7 ekle",
        "Add medication",
        "\u0627\u0641\u0632\u0648\u062f\u0646 \u062f\u0627\u0631\u0648"],
    ["A\u015f\u0131 ekle",
        "Add vaccination",
        "\u0627\u0641\u0632\u0648\u062f\u0646 \u0648\u0627\u06a9\u0633\u0646"],
    ["\u00d6\u011f\u00fcn ekle",
        "Add meal",
        "\u0627\u0641\u0632\u0648\u062f\u0646 \u0648\u0639\u062f\u0647"],
    ["An\u0131 ekle",
        "Add memory",
        "\u0627\u0641\u0632\u0648\u062f\u0646 \u062e\u0627\u0637\u0631\u0647"],
    ["G\u00f6nderi ekle", "Add post", "\u0627\u0641\u0632\u0648\u062f\u0646 \u067e\u0633\u062a"],
    ["Hesap Ayarlar\u0131",
        "Account Settings",
        "\u062a\u0646\u0638\u06cc\u0645\u0627\u062a \u062d\u0633\u0627\u0628"],
    ["Giri\u015f Yap / Hesap Olu\u015ftur",
        "Sign In / Create Account",
        "\u0648\u0631\u0648\u062f / \u0633\u0627\u062e\u062a \u062d\u0633\u0627\u0628"],
    ["Y\u00fckleniyor...",
        "Loading...",
        "\u062f\u0631 \u062d\u0627\u0644 \u0628\u0627\u0631\u06af\u0630\u0627\u0631\u06cc..."],
    ["Foto\u011fraf", "Photo", "\u0639\u06a9\u0633"],
    ["Payla\u015f",
        "Share",
        "\u0627\u0634\u062a\u0631\u0627\u06a9\u200c\u06af\u0630\u0627\u0631\u06cc"],
    ["Yorum", "Comment", "\u0646\u0638\u0631"],
    ["Be\u011fen", "Like", "\u067e\u0633\u0646\u062f\u06cc\u062f\u0646"],
    ["Kapat", "Close", "\u0628\u0633\u062a\u0646"]
];
const keys = {
    "welcome": "Ho\u015f Geldiniz!",
    "email": "E-posta",
    "password": "\u015eifre",
    "login": "Giri\u015f Yap",
    "register": "Hesap Olu\u015ftur",
    "guest": "Misafir Olarak Devam Et",
    "logout": "\u00c7\u0131k\u0131\u015f Yap",
    "or": "veya",
    "home": "Ana Sayfa",
    "profile": "Profil",
    "notifications": "Bildirimler",
    "loading": "Y\u00fckleniyor..."
};
const originals = new WeakMap();
let currentLanguage = localStorage.getItem("language") || "tr";
function translate(text) {
    const index = {tr: 0, en: 1, fa: 2}[currentLanguage] || 0;
    const row = words.find(r => r[0] === text.trim());
    if (row) return text.replace(text.trim(), row[index]);
    return text;
}
function updateLanguage() {
    const walker = document.createTreeWalker(
        document.body, NodeFilter.SHOW_TEXT
    );
    let node;
    while (node = walker.nextNode()) {
        const parent = node.parentElement;
        if (!parent || parent.closest(
            "script,style,textarea,option,[contenteditable]"
        )) continue;
        const old = originals.get(node);
        const source = old && node.data === old.last
            ? old.source : node.data;
        const key = parent.dataset.lang;
        const result = translate(keys[key] || source);
        originals.set(node, {source, last: result});
        if (node.data !== result) node.data = result;
    }
    document.querySelectorAll("[placeholder]").forEach(el => {
        const source = el.dataset.originalPlaceholder || el.placeholder;
        el.dataset.originalPlaceholder = source;
        const result = translate(keys[el.dataset.placeholder] || source);
        if (el.placeholder !== result) el.placeholder = result;
    });
}
function setLanguage(lang) {
    currentLanguage = ["tr", "en", "fa"].includes(lang) ? lang : "tr";
    localStorage.setItem("language", currentLanguage);
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === "fa" ? "rtl" : "ltr";
    const label = document.getElementById("languageText");
    if (label) label.textContent = currentLanguage.toUpperCase();
    updateLanguage();
}
function toggleLanguageMenu() {
    const menu = document.getElementById("languageOptions");
    if (menu) menu.style.display = menu.style.display === "block"
        ? "none" : "block";
}
function chooseLanguage(lang) {
    setLanguage(lang);
    const menu = document.getElementById("languageOptions");
    if (menu) menu.style.display = "none";
}
function startLanguage() {
    setLanguage(currentLanguage);
    const observer = new MutationObserver(updateLanguage);
    observer.observe(document.body, {
        childList: true, subtree: true, characterData: true
    });
}
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startLanguage);
} else {
    startLanguage();
    }

    // Add at the END of language.js
words.push(
  [
    "NIDEN / YA\u015eAM AS\u0130STANI",
    "NIDEN / LIFE ASSISTANT",
    "\u0646\u06cc\u062f\u0646 / \u062f\u0633\u062a\u06cc\u0627\u0631 \u0632\u0646\u062f\u06af\u06cc"
  ],
  [
    "Sa\u011fl\u0131k Takibi",
    "Health Tracking",
    "\u067e\u06cc\u06af\u06cc\u0631\u06cc \u0633\u0644\u0627\u0645\u062a"
  ],
  [
    "A\u015f\u0131lar ve ila\u00e7lar",
    "Vaccines and medications",
    "\u0648\u0627\u06a9\u0633\u0646\u200c\u0647\u0627 \u0648 \u062f\u0627\u0631\u0648\u0647\u0627"
  ],
  [
    "Birlikte g\u00fczel anlar",
    "Beautiful moments together",
    "\u0644\u062d\u0638\u0647\u200c\u0647\u0627\u06cc \u0632\u06cc\u0628\u0627\u06cc \u0628\u0627 \u0647\u0645"
  ],
  [
    "G\u00fcnl\u00fck \u00f6\u011f\u00fcnler",
    "Daily meals",
    "\u0648\u0639\u062f\u0647\u200c\u0647\u0627\u06cc \u0631\u0648\u0632\u0627\u0646\u0647"
  ],
  [
    "Konum ve g\u00fcvenli alan",
    "Location and safe zone",
    "\u0645\u0648\u0642\u0639\u06cc\u062a \u0648 \u0645\u062d\u062f\u0648\u062f\u0647 \u0627\u0645\u0646"
  ],
  ["Kilo", "Weight", "\u0648\u0632\u0646"],
  ["Boy", "Height", "\u0642\u062f"],
  [
    "Sa\u011fl\u0131k kay\u0131tlar\u0131",
    "Health records",
    "\u0633\u0648\u0627\u0628\u0642 \u0633\u0644\u0627\u0645\u062a"
  ],
  [
    "G\u00fcnl\u00fck bak\u0131m",
    "Daily care",
    "\u0645\u0631\u0627\u0642\u0628\u062a \u0631\u0648\u0632\u0627\u0646\u0647"
  ],
  [
    "Sa\u011fl\u0131k b\u00f6l\u00fcm\u00fcnden hat\u0131rlatma ekle.",
    "Add a reminder from Health.",
    "\u0627\u0632 \u0628\u062e\u0634 \u0633\u0644\u0627\u0645\u062a \u06cc\u0627\u062f\u0622\u0648\u0631\u06cc \u0627\u0636\u0627\u0641\u0647 \u06a9" +
    "\u0646\u06cc\u062f."
  ],
  [
    "Sevgin hep yan\u0131nda.",
    "Your love is always nearby.",
    "\u0639\u0634\u0642\u062a \u0647\u0645\u06cc\u0634\u0647 \u06a9\u0646\u0627\u0631\u062a \u0627\u0633\u062a."
  ],
  [
    "Konum ekran\u0131",
    "Location screen",
    "\u0635\u0641\u062d\u0647 \u0645\u0648\u0642\u0639\u06cc\u062a"
  ],
  [
    "Sevdi\u011fi oyunlar, oyuncaklar ve aktiviteler",
    "Favorite games, toys and activities",
    "\u0628\u0627\u0632\u06cc\u200c\u0647\u0627\u060c \u0627\u0633\u0628\u0627\u0628\u200c\u0628\u0627\u0632\u06cc\u200c\u0647\u0627 \u0648 \u0641\u0639\u0627" +
    "\u0644\u06cc\u062a\u200c\u0647\u0627\u06cc \u0645\u062d\u0628\u0648\u0628"
  ],
  [
    "Alerjiler ve \u00f6zel ihtiya\u00e7lar",
    "Allergies and special needs",
    "\u062d\u0633\u0627\u0633\u06cc\u062a\u200c\u0647\u0627 \u0648 \u0646\u06cc\u0627\u0632\u0647\u0627\u06cc \u0648\u06cc\u0698\u0647"
  ],
  [
    "Profil foto\u011fraf\u0131",
    "Profile photo",
    "\u0639\u06a9\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644"
  ],
  [
    "Veterinerin talimat\u0131, doz veya notlar",
    "Vet instructions, dosage or notes",
    "\u062f\u0633\u062a\u0648\u0631 \u062f\u0627\u0645\u067e\u0632\u0634\u06a9\u060c \u062f\u0648\u0632 \u06cc\u0627 \u06cc\u0627\u062f\u062f\u0627\u0634" +
    "\u062a\u200c\u0647\u0627"
  ],
  [
    "Re\u00e7ete / belge (en fazla 1 MB)",
    "Prescription / document (max 1 MB)",
    "\u0646\u0633\u062e\u0647 \u06cc\u0627 \u0645\u062f\u0631\u06a9 (\u062d\u062f\u0627\u06a9\u062b\u0631 \u06f1 \u0645\u06af\u0627\u0628\u0627" +
    "\u06cc\u062a)"
  ],
  [
    "Sa\u011fl\u0131k ge\u00e7mi\u015fi",
    "Health history",
    "\u0633\u0627\u0628\u0642\u0647 \u0633\u0644\u0627\u0645\u062a"
  ],
  [
    "Hen\u00fcz kay\u0131t yok.",
    "No records yet.",
    "\u0647\u0646\u0648\u0632 \u0633\u0627\u0628\u0642\u0647\u200c\u0627\u06cc \u062b\u0628\u062a \u0646\u0634\u062f\u0647 \u0627\u0633\u062a."
  ],
  [
    "\u0130la\u00e7 ve a\u015f\u0131 plan\u0131n\u0131 veterine" +
    "rinizin talimatlar\u0131na g\u00f6re g" +
    "irin. Hat\u0131rlatmalar uygulama" +
    " a\u00e7\u0131kken \u00e7al\u0131\u015f\u0131r.",
    "Follow your vet's instructions for medication and vaccines. Reminders work while the app is open.",
    "\u0628\u0631\u0646\u0627\u0645\u0647 \u062f\u0627\u0631\u0648 \u0648 \u0648\u0627\u06a9\u0633\u0646 \u0631\u0627 \u0637\u0628\u0642 \u062f" +
    "\u0633\u062a\u0648\u0631 \u062f\u0627\u0645\u067e\u0632\u0634\u06a9 \u0648\u0627\u0631\u062f \u06a9\u0646\u06cc\u062f. \u06cc\u0627\u062f\u0622" +
    "\u0648\u0631\u06cc\u200c\u0647\u0627 \u0647\u0646\u06af\u0627\u0645 \u0628\u0627\u0632 \u0628\u0648\u062f\u0646 \u0628\u0631\u0646\u0627\u0645\u0647" +
    " \u0641\u0639\u0627\u0644 \u0647\u0633\u062a\u0646\u062f."
  ],
  [
    "Miktar, sevdi\u011fi veya ka\u00e7\u0131nmas\u0131 gereken yiyecekler",
    "Amount, favorite foods or foods to avoid",
    "\u0645\u0642\u062f\u0627\u0631\u060c \u063a\u0630\u0627\u0647\u0627\u06cc \u0645\u062d\u0628\u0648\u0628 \u06cc\u0627 \u0645\u0645\u0646\u0648\u0639"
  ],
  [
    "Foto\u011fraf (1 MB)",
    "Photo (1 MB)",
    "\u0639\u06a9\u0633 (\u06f1 \u0645\u06af\u0627\u0628\u0627\u06cc\u062a)"
  ],
  [
    "\u0130lk an\u0131n\u0131z\u0131 ekleyin.",
    "Add your first memory.",
    "\u0627\u0648\u0644\u06cc\u0646 \u062e\u0627\u0637\u0631\u0647 \u0631\u0627 \u0627\u0636\u0627\u0641\u0647 \u06a9\u0646\u06cc\u062f."
  ],
  [
    "Niden Loop \u00b7 Konum \u00f6nizlemesi",
    "Niden Loop - Location preview",
    "\u0646\u06cc\u062f\u0646 \u0644\u0648\u067e - \u067e\u06cc\u0634\u200c\u0646\u0645\u0627\u06cc\u0634 \u0645\u0648\u0642\u0639\u06cc\u062a"
  ],
  [
    "DEMO \u00b7 Ger\u00e7ek GPS ba\u011flant\u0131s\u0131 yok",
    "DEMO - No real GPS connection",
    "\u0622\u0632\u0645\u0627\u06cc\u0634\u06cc - \u0628\u062f\u0648\u0646 \u0627\u062a\u0635\u0627\u0644 \u0648\u0627\u0642\u0639\u06cc \u062c" +
    "\u06cc\u200c\u067e\u06cc\u200c\u0627\u0633"
  ],
  ["G\u00fcvenli alan", "Safe zone", "\u0645\u062d\u062f\u0648\u062f\u0647 \u0627\u0645\u0646"],
  [
    "Ev \u00e7evresi \u00b7 \u00d6rnek 200 m",
    "Around home - Sample 200 m",
    "\u0627\u0637\u0631\u0627\u0641 \u062e\u0627\u0646\u0647 - \u0646\u0645\u0648\u0646\u0647 \u06f2\u06f0\u06f0 \u0645\u062a\u0631"
  ],
  ["Pil", "Battery", "\u0628\u0627\u062a\u0631\u06cc"],
  [
    "%82 \u00b7 \u00d6rnek veri",
    "82% - Sample data",
    "\u06f8\u06f2\u066a - \u062f\u0627\u062f\u0647 \u0646\u0645\u0648\u0646\u0647"
  ],
  [
    "Uyar\u0131y\u0131 test et",
    "Test alert",
    "\u0622\u0632\u0645\u0627\u06cc\u0634 \u0647\u0634\u062f\u0627\u0631"
  ],
  [
    "Loop modelleri",
    "Loop models",
    "\u0645\u062f\u0644\u200c\u0647\u0627\u06cc \u0644\u0648\u067e"
  ],
  [
    "Niden Loop \u2014 tak\u0131 zarafetind" +
    "e ak\u0131ll\u0131 takip konsepti. Sat" +
    "\u0131\u015f ve \u00f6deme demo ama\u00e7l\u0131d\u0131r.",
    "Niden Loop - Elegant smart tracking concept. Sales and payments are demos.",
    "\u0646\u06cc\u062f\u0646 \u0644\u0648\u067e - \u0637\u0631\u062d \u0631\u062f\u06cc\u0627\u0628 \u0647\u0648\u0634\u0645\u0646\u062f " +
    "\u0648 \u0638\u0631\u06cc\u0641. \u0641\u0631\u0648\u0634 \u0648 \u067e\u0631\u062f\u0627\u062e\u062a \u0622\u0632\u0645\u0627\u06cc\u0634" +
    "\u06cc \u0627\u0633\u062a."
  ],
  [
    "Yumu\u015fak, ayarlanabilir ak\u0131ll\u0131 bant konsepti.",
    "Soft, adjustable smart band concept.",
    "\u0637\u0631\u062d \u062f\u0633\u062a\u0628\u0646\u062f \u0647\u0648\u0634\u0645\u0646\u062f \u0646\u0631\u0645 \u0648 \u0642\u0627\u0628\u0644" +
    " \u062a\u0646\u0638\u06cc\u0645."
  ],
  [
    "Sepete ekle",
    "Add to cart",
    "\u0627\u0641\u0632\u0648\u062f\u0646 \u0628\u0647 \u0633\u0628\u062f"
  ],
  ["Sepet", "Cart", "\u0633\u0628\u062f \u062e\u0631\u06cc\u062f"],
  [
    "Sepetiniz bo\u015f.",
    "Your cart is empty.",
    "\u0633\u0628\u062f \u062e\u0631\u06cc\u062f \u062e\u0627\u0644\u06cc \u0627\u0633\u062a."
  ],
  [
    "Taray\u0131c\u0131 bildirimlerine izin ver",
    "Allow browser notifications",
    "\u0627\u062c\u0627\u0632\u0647 \u0627\u0639\u0644\u0627\u0646\u200c\u0647\u0627\u06cc \u0645\u0631\u0648\u0631\u06af\u0631"
  ],
  [
    "Uygulama a\u00e7\u0131kken zaman\u0131 gelen kay\u0131tlar bildirilir.",
    "Due reminders appear while the app is open.",
    "\u06cc\u0627\u062f\u0622\u0648\u0631\u06cc\u200c\u0647\u0627 \u0647\u0646\u06af\u0627\u0645 \u0628\u0627\u0632 \u0628\u0648\u062f\u0646 \u0628\u0631" +
    "\u0646\u0627\u0645\u0647 \u0646\u0645\u0627\u06cc\u0634 \u062f\u0627\u062f\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f."
  ],
  ["Tamamland\u0131", "Completed", "\u0627\u0646\u062c\u0627\u0645 \u0634\u062f"],
  [
    "Zaman\u0131 geldi",
    "Due now",
    "\u0632\u0645\u0627\u0646 \u0627\u0646\u062c\u0627\u0645 \u0631\u0633\u06cc\u062f\u0647"
  ],
  [
    "Planland\u0131",
    "Scheduled",
    "\u0628\u0631\u0646\u0627\u0645\u0647\u200c\u0631\u06cc\u0632\u06cc \u0634\u062f\u0647"
  ],
  ["Geri al", "Undo", "\u0628\u0627\u0632\u06af\u0631\u062f\u0627\u0646\u06cc"],
  ["Tamamla", "Complete", "\u062a\u06a9\u0645\u06cc\u0644"],
  [
    "NIDEN'\u0130N A\u0130LES\u0130",
    "NIDEN'S FAMILY",
    "\u062e\u0627\u0646\u0648\u0627\u062f\u0647 \u0646\u06cc\u062f\u0646"
  ],
  [
    "Bir \u00f6m\u00fcr birlikte, bir aile olarak.",
    "A lifetime together, as a family.",
    "\u06cc\u06a9 \u0639\u0645\u0631 \u062f\u0631 \u06a9\u0646\u0627\u0631 \u0647\u0645\u060c \u06cc\u06a9 \u062e\u0627\u0646\u0648\u0627\u062f" +
    "\u0647."
  ],
  [
    "\u0130sterseniz yaln\u0131zca bir profil doldurabilirsiniz.",
    "You can fill in just one profile.",
    "\u0645\u06cc\u200c\u062a\u0648\u0627\u0646\u06cc\u062f \u0641\u0642\u0637 \u06cc\u06a9 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 \u062a\u06a9\u0645" +
    "\u06cc\u0644 \u06a9\u0646\u06cc\u062f."
  ],
  [
    "Profil foto\u011fraf\u0131 (en fazla 1 MB)",
    "Profile photo (max 1 MB)",
    "\u0639\u06a9\u0633 \u067e\u0631\u0648\u0641\u0627\u06cc\u0644 (\u062d\u062f\u0627\u06a9\u062b\u0631 \u06f1 \u0645\u06af\u0627\u0628\u0627\u06cc" +
    "\u062a)"
  ],
  ["Foto\u011fraf\u0131 kald\u0131r", "Remove photo", "\u062d\u0630\u0641 \u0639\u06a9\u0633"],
  [
    "Bu bilgiler yaln\u0131zca bu tara" +
    "y\u0131c\u0131da saklan\u0131r; herkese a\u00e7\u0131" +
    "k de\u011fildir.",
    "This information is stored in this browser and is not public.",
    "\u0627\u06cc\u0646 \u0627\u0637\u0644\u0627\u0639\u0627\u062a \u062f\u0631 \u0647\u0645\u06cc\u0646 \u0645\u0631\u0648\u0631\u06af\u0631 \u0630" +
    "\u062e\u06cc\u0631\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f \u0648 \u0639\u0645\u0648\u0645\u06cc \u0646\u06cc\u0633\u062a\u0646\u062f."
  ],
  [
    "BEN\u0130M K\u00dc\u00c7\u00dcK D\u00dcNYAM",
    "MY LITTLE WORLD",
    "\u062f\u0646\u06cc\u0627\u06cc \u06a9\u0648\u0686\u06a9 \u0645\u0646"
  ],
  [
    "Her g\u00fcn yeni bir pati hik\u00e2yesi.",
    "A new paw story every day.",
    "\u0647\u0631 \u0631\u0648\u0632 \u06cc\u06a9 \u062f\u0627\u0633\u062a\u0627\u0646 \u062a\u0627\u0632\u0647 \u0627\u0632 \u067e\u0646\u062c" +
    "\u0647\u200c\u0647\u0627."
  ],
  [
    "Profil a\u00e7\u0131klamas\u0131",
    "Profile description",
    "\u062a\u0648\u0636\u06cc\u062d\u0627\u062a \u067e\u0631\u0648\u0641\u0627\u06cc\u0644"
  ],
  ["Biyografi", "Biography", "\u0628\u06cc\u0648\u06af\u0631\u0627\u0641\u06cc"],
  ["Yeni g\u00f6nderi", "New post", "\u067e\u0633\u062a \u062c\u062f\u06cc\u062f"],
  ["A\u00e7\u0131klama", "Caption", "\u062a\u0648\u0636\u06cc\u062d\u0627\u062a"],
  [
    "Foto\u011fraf (en fazla 1 MB)",
    "Photo (max 1 MB)",
    "\u0639\u06a9\u0633 (\u062d\u062f\u0627\u06a9\u062b\u0631 \u06f1 \u0645\u06af\u0627\u0628\u0627\u06cc\u062a)"
  ],
  [
    "Ki\u015fisel g\u00fcnl\u00fck \u00b7 G\u00f6nderiler " +
    "bu taray\u0131c\u0131da saklan\u0131r; herk" +
    "ese a\u00e7\u0131k de\u011fildir.",
    "Personal diary - Posts are stored in this browser and are not public.",
    "\u062f\u0641\u062a\u0631\u0686\u0647 \u0634\u062e\u0635\u06cc - \u067e\u0633\u062a\u200c\u0647\u0627 \u062f\u0631 \u0647\u0645\u06cc\u0646" +
    " \u0645\u0631\u0648\u0631\u06af\u0631 \u0630\u062e\u06cc\u0631\u0647 \u0645\u06cc\u200c\u0634\u0648\u0646\u062f \u0648 \u0639\u0645\u0648\u0645" +
    "\u06cc \u0646\u06cc\u0633\u062a\u0646\u062f."
  ],
  ["Yorum yaz", "Write a comment", "\u0646\u0648\u0634\u062a\u0646 \u0646\u0638\u0631"],
  ["G\u00f6nder", "Send", "\u0627\u0631\u0633\u0627\u0644"]
);
const previousTranslate = translate;
translate = function(text) {
  const lang = currentLanguage;
  if (lang !== "tr") {
    const t = text.trim();
    const post = t.match(/^(\d+) g\u00f6nderi$/);
    if (post) return text.replace(t, post[1] +
      (lang === "en" ? " posts" : " \u067e\u0633\u062a"));
    if (t.startsWith("Merhaba, ")) return text.replace(
      "Merhaba, ", lang === "en" ? "Hello, " : "\u0633\u0644\u0627\u0645\u060c ");
  }
  return previousTranslate(text);
};
const previousUpdate = updateLanguage;
updateLanguage = function() {
  previousUpdate();
  document.querySelectorAll("select option").forEach(o => {
    if (!o.hasAttribute("value")) o.value = o.textContent;
    const source = o.dataset.nidenSource || o.textContent;
    o.dataset.nidenSource = source;
    const result = translate(source);
    if (o.textContent !== result) o.textContent = result;
  });
};
new MutationObserver(updateLanguage).observe(document.body, {
  childList: true, subtree: true, characterData: true
});
updateLanguage();