/* ========================================
   TRAVLIFE - PREMIUM UI POLISHING
   Developed by Neeraj Makhija
======================================== */

import {
    config,
    getWhatsAppLink,
    getPhoneLink
} from "./config.js";


// ================= SETTINGS =================

const PRELOADER_KEY = "travlife_preloader_seen";

const MAX_LOADING_TIME = 4000;

const MOBILE_BREAKPOINT = 1150;

let polishInitialized = false;


// ================= LOAD POLISH CSS =================

function loadPolishCSS() {

    return new Promise(function (resolve) {

        const existingStyle = document.getElementById(
            "travlife-polish-css"
        );

        if (existingStyle) {

            if (existingStyle.sheet) {

                resolve(true);

            } else {

                existingStyle.addEventListener(
                    "load",
                    () => resolve(true),
                    { once: true }
                );

                existingStyle.addEventListener(
                    "error",
                    () => resolve(false),
                    { once: true }
                );

            }

            return;

        }

        const stylesheet = document.createElement("link");

        stylesheet.id = "travlife-polish-css";

        stylesheet.rel = "stylesheet";

        stylesheet.href = new URL(

            "../css/polish.css",

            import.meta.url

        ).href;

        stylesheet.addEventListener(

            "load",

            function () {

                resolve(true);

            },

            { once: true }

        );

        stylesheet.addEventListener(

            "error",

            function () {

                console.warn(
                    "TravLife polishing CSS could not load."
                );

                resolve(false);

            },

            { once: true }

        );

        document.head.appendChild(stylesheet);

    });

}


// ================= CHECK PRELOADER =================

function hasSeenPreloader() {

    try {

        return sessionStorage.getItem(
            PRELOADER_KEY
        ) === "true";

    } catch (error) {

        return false;

    }

}


// ================= SAVE PRELOADER STATUS =================

function savePreloaderStatus() {

    try {

        sessionStorage.setItem(
            PRELOADER_KEY,
            "true"
        );

    } catch (error) {

        console.warn(
            "Unable to save preloader preference."
        );

    }

}


// ================= REDUCED MOTION =================

function prefersReducedMotion() {

    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

}


// ================= WEBSITE LOGO =================

function getWebsiteLogo() {

    return new URL(

        "../images/favicon.svg",

        import.meta.url

    ).href;

}


// ========================================
// CREATE WEBSITE PRELOADER
// ========================================

function createPreloader() {

    const loader = document.createElement("div");

    loader.id = "travlife-preloader";

    loader.className = "travlife-preloader";

    loader.setAttribute("role", "status");

    loader.setAttribute("aria-live", "polite");


    loader.innerHTML = `

        <div class="travlife-loader-content">

            <div class="travlife-loader-compass"
                aria-hidden="true">

                <div class="travlife-loader-ring"></div>

                <div class="travlife-loader-inner-ring"></div>

                <img
                    src="${getWebsiteLogo()}"
                    alt=""
                    class="travlife-loader-logo"
                >

            </div>

            <div class="travlife-loader-title">

                Trav<span>Life.</span>

            </div>

            <p class="travlife-loader-tagline">

                EXPLORE INCREDIBLE INDIA

            </p>

            <div class="travlife-loader-track"
                aria-hidden="true">

                <div class="travlife-loader-progress"></div>

            </div>

            <p class="travlife-loader-message">

                Preparing your journey...

            </p>

        </div>

    `;

    return loader;

}


// ================= INITIALIZE PRELOADER =================

function initPreloader() {

    if (
        document.getElementById("travlife-preloader")
    ) {

        return;

    }

    if (
        !config.features.animations ||
        prefersReducedMotion()
    ) {

        return;

    }

    if (hasSeenPreloader()) {

        return;

    }

    if (document.readyState === "complete") {

        savePreloaderStatus();

        return;

    }


    const loader = createPreloader();

    document.body.prepend(loader);

    savePreloaderStatus();

    let removed = false;


    function hidePreloader() {

        if (removed) return;

        removed = true;

        clearTimeout(safetyTimer);

        window.removeEventListener(
            "load",
            hidePreloader
        );

        loader.classList.add("loader-hidden");

        loader.setAttribute(
            "aria-hidden",
            "true"
        );

        setTimeout(function () {

            loader.remove();

        }, 700);

    }


    const safetyTimer = setTimeout(

        hidePreloader,

        MAX_LOADING_TIME

    );


    window.addEventListener(

        "load",

        hidePreloader,

        { once: true }

    );


    window.addEventListener(

        "pageshow",

        function (event) {

            if (event.persisted) {

                hidePreloader();

            }

        },

        { once: true }

    );

}


// ========================================
// PREMIUM HEADER SCROLL EFFECT
// ========================================

function initPremiumHeader() {

    const header = document.getElementById(
        "header"
    );

    if (!header) return;


    function updateHeader() {

        header.classList.toggle(

            "header-scrolled",

            window.scrollY > 45

        );

    }

    window.addEventListener(

        "scroll",

        updateHeader,

        { passive: true }

    );

    updateHeader();

}


// ================= GET CURRENT PAGE =================

function getNavigationPage() {

    const path = window.location.pathname;

    if (path.endsWith("/")) {

        return "index.html";

    }

    const page = path.split("/").pop();

    if (!page) {

        return "index.html";

    }

    return page.endsWith(".html")

        ? page

        : `${page}.html`;

}


// ========================================
// PREMIUM MOBILE NAVIGATION
// ========================================

function initPremiumMobileMenu() {

    const header = document.getElementById(
        "header"
    );

    const originalToggle = document.getElementById(
        "menu-toggle"
    );

    const desktopMenu = document.getElementById(
        "nav-menu"
    );

    if (
        !header ||
        !originalToggle ||
        !desktopMenu
    ) {

        return;

    }


    // Prevent Duplicate Sidebar

    if (
        document.getElementById("tl-mobile-drawer")
    ) {

        return;

    }


    // Check Dialog Support

    if (
        typeof HTMLDialogElement === "undefined" ||
        typeof HTMLDialogElement.prototype.showModal !== "function"
    ) {

        return;

    }


    // ================= HAMBURGER BUTTON =================

    const toggle = document.createElement("button");

    toggle.type = "button";

    toggle.id = "tl-menu-toggle";

    toggle.className = "tl-menu-toggle";

    toggle.setAttribute(
        "aria-controls",
        "tl-mobile-drawer"
    );

    toggle.setAttribute(
        "aria-expanded",
        "false"
    );

    toggle.setAttribute(
        "aria-label",
        "Open navigation"
    );

    toggle.setAttribute(
        "aria-haspopup",
        "dialog"
    );

    toggle.innerHTML = `

        <span class="tl-hamburger"
            aria-hidden="true">

            <span></span>

            <span></span>

            <span></span>

        </span>

    `;


    // ================= CREATE SIDEBAR =================

    const drawer = document.createElement("dialog");

    drawer.id = "tl-mobile-drawer";

    drawer.className = "tl-mobile-drawer";

    drawer.setAttribute(
        "aria-label",
        "TravLife mobile navigation"
    );


    drawer.innerHTML = `

        <div class="tl-drawer-header">

            <a href="index.html"
                class="tl-drawer-brand">

                <img
                    src="${getWebsiteLogo()}"
                    alt=""
                >

                <div class="tl-drawer-brand-text">

                    <strong>Trav<span>Life.</span></strong>

                    <small>
                        EXPLORE INCREDIBLE INDIA
                    </small>

                </div>

            </a>


            <button type="button"
                class="tl-drawer-close"
                id="tl-drawer-close"
                aria-label="Close navigation"
                autofocus>

                <i class="fa-solid fa-xmark"></i>

            </button>

        </div>


        <div class="tl-drawer-body">

            <p class="tl-drawer-label">

                Explore TravLife

            </p>

            <nav class="tl-drawer-nav"
                id="tl-drawer-nav"
                aria-label="Mobile navigation">

            </nav>


            <div class="tl-drawer-divider"></div>


            <div class="tl-drawer-actions">

            </div>

        </div>


        <div class="tl-drawer-footer">

            <p>Need help planning your journey?</p>

        </div>

    `;


    // ================= NAVIGATION ICONS =================

    const icons = {

        "index.html": "fa-house",

        "about.html": "fa-circle-info",

        "destinations.html": "fa-location-dot",

        "packages.html": "fa-suitcase-rolling",

        "gallery.html": "fa-images",

        "contact.html": "fa-headset",

        "wishlist.html": "fa-heart",

        "custom-trip.html": "fa-route"

    };


    // ================= ACTIVE PAGE =================

    const currentPage = getNavigationPage();

    const relatedPages = {

        "package-details.html": "packages.html",

        "booking.html": "packages.html"

    };

    const activePage =
        relatedPages[currentPage] || currentPage;


    // ================= CREATE NAVIGATION LINKS =================

    const drawerNav = drawer.querySelector(
        "#tl-drawer-nav"
    );


    function createDrawerLink(href, title) {

        const link = document.createElement("a");

        link.href = href;

        link.className = "tl-drawer-link";

        const page = href
            .split("?")[0]
            .split("#")[0]
            .split("/")
            .pop();


        const icon = document.createElement("i");

        icon.className =
            `fa-solid ${icons[page] || "fa-compass"}`;

        icon.setAttribute(
            "aria-hidden",
            "true"
        );


        const text = document.createElement("span");

        text.textContent = title;


        const arrow = document.createElement("i");

        arrow.className =
            "fa-solid fa-chevron-right";

        arrow.setAttribute(
            "aria-hidden",
            "true"
        );


        link.append(icon, text);


        // Wishlist Counter

        if (page === "wishlist.html") {

            const count = document.createElement(
                "span"
            );

            count.className = "tl-drawer-count";

            count.id = "tl-drawer-wishlist-count";

            count.textContent = "0";

            link.appendChild(count);

        }


        link.appendChild(arrow);


        // Active Navigation Highlight

        if (page === activePage) {

            link.classList.add("active");

        }

        if (page === currentPage) {

            link.setAttribute(
                "aria-current",
                "page"
            );

        }

        drawerNav.appendChild(link);

    }


    // ================= COPY EXISTING LINKS =================

    const existingLinks = desktopMenu.querySelectorAll(
        "a[href]"
    );

    existingLinks.forEach(function (link) {

        const href = link.getAttribute("href");

        const title = link.textContent.trim();

        if (!href || !title) return;

        if (
            href === "gallery.html" &&
            !config.features.gallery
        ) {

            return;

        }

        if (
            href === "wishlist.html" &&
            !config.features.wishlist
        ) {

            return;

        }

        createDrawerLink(href, title);

    });


    // ================= WISHLIST LINK =================

    if (
        config.features.wishlist &&
        !drawerNav.querySelector(
            'a[href="wishlist.html"]'
        )
    ) {

        createDrawerLink(

            "wishlist.html",

            "My Wishlist"

        );

    }


    // ================= ACTION BUTTONS =================

    const actions = drawer.querySelector(
        ".tl-drawer-actions"
    );


    // Plan My Trip Button

    if (config.features.customTrip) {

        const planButton = document.createElement("a");

        planButton.href = "custom-trip.html";

        planButton.className =
            "tl-drawer-action tl-drawer-plan";

        planButton.innerHTML = `

            <i class="fa-solid fa-route"></i>

            Plan My Trip

            <i class="fa-solid fa-arrow-right"></i>

        `;

        actions.appendChild(planButton);

    }


    // WhatsApp Button

    const message =

        `Hello ${config.company.name}!\n\n` +

        "I would like to know more about " +

        "your holiday packages.";


    const whatsappLink = getWhatsAppLink(message);


    if (
        config.features.whatsappBooking &&
        !config.website.demoMode &&
        whatsappLink
    ) {

        const whatsapp = document.createElement("a");

        whatsapp.className =
            "tl-drawer-action tl-drawer-whatsapp";

        whatsapp.href = whatsappLink;

        whatsapp.target = "_blank";

        whatsapp.rel = "noopener noreferrer";

        whatsapp.innerHTML = `

            <i class="fa-brands fa-whatsapp"></i>

            Chat on WhatsApp

        `;

        actions.appendChild(whatsapp);

    }


    // Remove Empty Action Section

    if (!actions.children.length) {

        drawer.querySelector(
            ".tl-drawer-divider"
        )?.remove();

        actions.remove();

    }


    // ================= PHONE NUMBER =================

    const footer = drawer.querySelector(
        ".tl-drawer-footer"
    );

    const phoneLink = getPhoneLink();

    if (phoneLink) {

        const phone = document.createElement("a");

        phone.className = "tl-drawer-phone";

        phone.href = phoneLink;

        const phoneIcon = document.createElement("i");

        phoneIcon.className = "fa-solid fa-phone";

        const phoneText = document.createElement("span");

        phoneText.textContent = config.company.phone;

        phone.append(phoneIcon, phoneText);

        footer.appendChild(phone);

    } else {

        footer.remove();

    }


    // ================= ADD SIDEBAR TO WEBSITE =================

    document.body.appendChild(drawer);

    originalToggle.after(toggle);


    // ================= UPDATE WISHLIST COUNT =================

    function updateDrawerWishlist() {

        const originalCount = document.getElementById(
            "wishlist-count"
        );

        const drawerCount = document.getElementById(
            "tl-drawer-wishlist-count"
        );

        if (originalCount && drawerCount) {

            drawerCount.textContent =
                originalCount.textContent.trim() || "0";

        }

    }


    // Live Wishlist Counter

    const mainWishlistCount = document.getElementById(
        "wishlist-count"
    );

    if (
        mainWishlistCount &&
        config.features.wishlist
    ) {

        const observer = new MutationObserver(
            updateDrawerWishlist
        );

        observer.observe(mainWishlistCount, {

            childList: true,

            characterData: true,

            subtree: true

        });

        updateDrawerWishlist();

    }


    // ================= OPEN SIDEBAR =================

    let closeTimer = null;


    function openDrawer() {

        if (
            drawer.open ||
            window.innerWidth > MOBILE_BREAKPOINT
        ) {

            return;

        }

        clearTimeout(closeTimer);

        desktopMenu.classList.remove("active");

        drawer.classList.remove("tl-closing");

        updateDrawerWishlist();

        drawer.showModal();

        document.body.classList.add(
            "tl-menu-open"
        );

        document.documentElement.classList.add(
            "tl-menu-open"
        );

        toggle.setAttribute(
            "aria-expanded",
            "true"
        );

        toggle.setAttribute(
            "aria-label",
            "Close navigation"
        );


        const drawerBody = drawer.querySelector(
            ".tl-drawer-body"
        );

        if (drawerBody) {

            drawerBody.scrollTop = 0;

        }


        drawer.querySelector(
            "#tl-drawer-close"
        )?.focus();

    }


    // ================= RESET SIDEBAR =================

    function resetDrawer() {

        document.body.classList.remove(
            "tl-menu-open"
        );

        document.documentElement.classList.remove(
            "tl-menu-open"
        );

        toggle.setAttribute(
            "aria-expanded",
            "false"
        );

        toggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

        drawer.classList.remove("tl-closing");

    }


    // ================= CLOSE SIDEBAR =================

    function closeDrawer(immediate = false) {

        if (!drawer.open) {

            resetDrawer();

            return;

        }

        if (
            drawer.classList.contains("tl-closing") &&
            !immediate
        ) {

            return;

        }

        clearTimeout(closeTimer);


        function finishClosing() {

            if (drawer.open) {

                drawer.close();

            }

            resetDrawer();

            if (
                window.innerWidth <= MOBILE_BREAKPOINT
            ) {

                toggle.focus({
                    preventScroll: true
                });

            }

        }


        if (
            immediate ||
            prefersReducedMotion() ||
            !config.features.animations
        ) {

            finishClosing();

            return;

        }


        drawer.classList.add("tl-closing");

        closeTimer = setTimeout(

            finishClosing,

            280

        );

    }


    // ================= HAMBURGER CLICK =================

    toggle.addEventListener(
        "click",
        function () {

            if (drawer.open) {

                closeDrawer();

            } else {

                openDrawer();

            }

        }
    );


    // ================= CLOSE BUTTON =================

    const closeButton = drawer.querySelector(
        "#tl-drawer-close"
    );

    closeButton.addEventListener(
        "click",
        function () {

            closeDrawer();

        }
    );


    // ================= OUTSIDE CLICK =================

    drawer.addEventListener("click", function (event) {

        if (event.target !== drawer) {

            return;

        }

        const rect = drawer.getBoundingClientRect();

        const outside =

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom;

        if (outside) {

            closeDrawer();

        }

    });


    // ================= ESCAPE KEY =================

    drawer.addEventListener(

        "cancel",

        function (event) {

            event.preventDefault();

            closeDrawer();

        }

    );


    // ================= DRAWER CLOSED =================

    drawer.addEventListener("close", function () {

        if (!drawer.open) {

            resetDrawer();

        }

    });


    // ================= NAVIGATION CLICK =================

    drawer.querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(

                "click",

                function () {

                    closeDrawer(true);

                }

            );

        });


    // ================= SCREEN RESIZE =================

    window.addEventListener("resize", function () {

        if (
            window.innerWidth > MOBILE_BREAKPOINT &&
            drawer.open
        ) {

            closeDrawer(true);

        }

    });


    // ================= BROWSER BACK BUTTON =================

    window.addEventListener("pageshow", function () {

        if (drawer.open) {

            closeDrawer(true);

        }

        updateDrawerWishlist();

    });


    // Enable Premium Navigation

    desktopMenu.classList.remove("active");

    originalToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    header.classList.add(
        "tl-navigation-ready"
    );

}


// ========================================
// INITIALIZE WEBSITE POLISHING
// ========================================

export async function initWebsitePolish() {

    if (polishInitialized) return;

    polishInitialized = true;

    const cssLoaded = await loadPolishCSS();

    if (!cssLoaded) {

        return;

    }


    // Website Preloader

    initPreloader();


    // Premium Navbar

    initPremiumHeader();


    // Premium Mobile Sidebar

    initPremiumMobileMenu();


    console.log(
        "TravLife premium UI initialized successfully."
    );

}


// ================= START WEBSITE POLISHING =================

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initWebsitePolish,

        { once: true }

    );

} else {

    initWebsitePolish();

}