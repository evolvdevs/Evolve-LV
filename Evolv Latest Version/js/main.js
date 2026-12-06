
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navOverlay = document.getElementById("navOverlay");

/* ==============================
   EVOLV - THEME & LANGUAGE
================================ */

const rootEl = document.documentElement;
const AR = window.EVOLV_AR || {};

const UI_TEXT = {
    en: {
        openMenu: "Open navigation menu",
        closeMenu: "Close navigation menu",
        langLabel: "\u0639\u0631\u0628\u064A",
        langAria: "Switch to Arabic",
        toDark: "Switch to dark mode",
        toLight: "Switch to light mode"
    },
    ar: {
        openMenu: "\u0641\u062A\u062D \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0646\u0642\u0644",
        closeMenu: "\u0625\u063A\u0644\u0627\u0642 \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062A\u0646\u0642\u0644",
        langLabel: "EN",
        langAria: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629",
        toDark: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A",
        toLight: "\u0627\u0644\u062A\u0628\u062F\u064A\u0644 \u0625\u0644\u0649 \u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0646\u0647\u0627\u0631\u064A"
    }
};

function saveSetting(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
}

function currentLang() {
    return rootEl.lang === "ar" ? "ar" : "en";
}

function currentTheme() {
    return rootEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function normalizeHtml(html) {
    return html
        .replace(/\s+/g, " ")
        .trim()
        .replace(/(<span id="currentYear">)\d*(<\/span>)/, "$1$2");
}

function updateYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

function updateMenuLabel() {
    if (!menuToggle || !navLinks) return;
    const open = navLinks.classList.contains("active");
    const t = UI_TEXT[currentLang()];
    menuToggle.setAttribute("aria-label", open ? t.closeMenu : t.openMenu);
}

function updateToolLabels() {
    const t = UI_TEXT[currentLang()];
    const dark = currentTheme() === "dark";

    document.querySelectorAll("[data-lang-label]").forEach(el => {
        el.textContent = t.langLabel;
    });
    document.querySelectorAll("[data-lang-toggle]").forEach(btn => {
        btn.setAttribute("aria-label", t.langAria);
    });
    document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
        btn.setAttribute("aria-label", dark ? t.toLight : t.toDark);
    });
}

function applyLang(lang) {
    rootEl.lang = lang;
    rootEl.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(el => {
        if (el.dataset.en === undefined) {
            el.dataset.en = normalizeHtml(el.innerHTML);
        }
        const text = lang === "ar" && AR[el.dataset.en] !== undefined
            ? AR[el.dataset.en]
            : el.dataset.en;

        if (el.tagName === "TITLE") {
            document.title = text;
        } else {
            el.innerHTML = text;
        }
    });

    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
        if (el.dataset.en === undefined) {
            el.dataset.en = el.getAttribute("placeholder");
        }
        el.setAttribute(
            "placeholder",
            lang === "ar" && AR[el.dataset.en] !== undefined ? AR[el.dataset.en] : el.dataset.en
        );
    });

    document.querySelectorAll("[data-i18n-content]").forEach(el => {
        if (el.dataset.en === undefined) {
            el.dataset.en = el.getAttribute("content");
        }
        el.setAttribute(
            "content",
            lang === "ar" && AR[el.dataset.en] !== undefined ? AR[el.dataset.en] : el.dataset.en
        );
    });

    updateYear();
    updateMenuLabel();
    updateToolLabels();
}

function applyTheme(theme) {
    if (theme === "dark") {
        rootEl.setAttribute("data-theme", "dark");
    } else {
        rootEl.removeAttribute("data-theme");
    }
    updateToolLabels();
}

document.querySelectorAll("[data-lang-toggle]").forEach(btn => {
    btn.addEventListener("click", () => {
        const next = currentLang() === "ar" ? "en" : "ar";
        saveSetting("evolv-lang", next);
        applyLang(next);
    });
});

document.querySelectorAll("[data-theme-toggle]").forEach(btn => {
    btn.addEventListener("click", () => {
        const next = currentTheme() === "dark" ? "light" : "dark";
        saveSetting("evolv-theme", next);
        applyTheme(next);
    });
});

/* ==============================
   EVOLV - MOBILE MENU
================================ */

function closeMenu() {
    if (!menuToggle || !navLinks || !navOverlay) return;
    navLinks.classList.remove("active");
    navOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
    updateMenuLabel();
}

function openMenu() {
    if (!menuToggle || !navLinks || !navOverlay) return;
    navLinks.classList.add("active");
    navOverlay.classList.add("active");
    document.body.classList.add("menu-open");

    menuToggle.setAttribute("aria-expanded", "true");
    updateMenuLabel();
}

if (menuToggle && navLinks && navOverlay) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navOverlay.addEventListener("click", closeMenu);

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});

/* ==============================
   EVOLV - SCROLL REVEAL
================================ */

const revealElements = document.querySelectorAll(
    ".reveal"
);

const observer = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);
            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {
    observer.observe(element);
});

/* Apply saved language (theme is already applied by theme-init.js) */
applyLang(currentLang());
