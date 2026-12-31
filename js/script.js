/* ========================================
   TRAVLIFE - MAIN JAVASCRIPT
   Developed by Neeraj Makhija
======================================== */

import { config } from "./config.js";
import "./polish.js";

import {
    renderFeaturedDestinations,
    renderFeaturedPackages,
    initHomePackageFilters,
    initPackagesPage,
    initDestinationsPage,
    initPackageDetailsPage
} from "./packages.js";

import {
    initWishlist,
    showToast
} from "./wishlist.js";

import {
    initBookingPage,
    initCustomTripPage,
    getMinimumTravelDate
} from "./booking.js";

import {
    initGalleryPage
} from "./gallery.js";


// ================= INITIALIZE WEBSITE =================

document.addEventListener("DOMContentLoaded", function () {

    // Common Website Functions

    initFooterPolicies();

    initAnimations();

    initMobileMenu();

    initCompanyDetails();

    initFooterYear();

    initBackToTop();

    initTripSearch();

    initNewsletter();

    initTestimonials();

    initActiveNavigation();


    // Homepage

    renderFeaturedDestinations();

    renderFeaturedPackages();

    initHomePackageFilters();


    // Package and Destination Pages

    initPackagesPage();

    initDestinationsPage();

    initPackageDetailsPage();


    // Wishlist

    initWishlist();


    // Booking System

    initBookingPage();

    initCustomTripPage();


    // Gallery

    initGalleryPage();


    // Refresh Animations

    if (
        config.features.animations &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        typeof AOS !== "undefined"
    ) {

        AOS.refreshHard();

    }

    console.log("TravLife initialized successfully.");

});


// ================= AOS ANIMATIONS =================

function initAnimations() {

    if (
        config.features.animations &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        typeof AOS !== "undefined"
    ) {

        AOS.init({

            duration: 800,

            once: true,

            offset: 60,

            disable: function () {

                return window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

            }

        });

    } else {

        document.querySelectorAll("[data-aos]")
            .forEach(function (element) {

                element.removeAttribute("data-aos");

            });

    }

}


// ================= MOBILE MENU =================

function initMobileMenu() {

    const menuToggle = document.getElementById(
        "menu-toggle"
    );

    const navMenu = document.getElementById(
        "nav-menu"
    );

    if (!menuToggle || !navMenu) {

        return;

    }


    function closeMenu() {

        navMenu.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

        menuToggle.innerHTML = `
            <i class="fa-solid fa-bars"></i>
        `;

    }


    // Toggle Mobile Menu

    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle(
            "active"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(

            "aria-label",

            isOpen
                ? "Close navigation"
                : "Open navigation"

        );

        menuToggle.innerHTML = isOpen

            ? '<i class="fa-solid fa-xmark"></i>'

            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close Menu When Link Clicked

    navMenu.querySelectorAll("a")
        .forEach(function (link) {

            link.addEventListener(
                "click",
                closeMenu
            );

        });


    // Escape Key

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            navMenu.classList.contains("active")
        ) {

            closeMenu();

            menuToggle.focus();

        }

    });


    // Outside Click

    document.addEventListener("click", function (event) {

        if (
            navMenu.classList.contains("active") &&
            !navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // Desktop Resize

    window.addEventListener("resize", function () {

        if (
            window.innerWidth > 1150 &&
            navMenu.classList.contains("active")
        ) {

            closeMenu();

        }

    });

}


// ================= CURRENT PAGE =================

function getCurrentPage() {

    const page = window.location.pathname
        .split("/")
        .filter(Boolean)
        .pop();

    if (!page) {

        return "index.html";

    }

    return page.endsWith(".html")
        ? page
        : `${page}.html`;

}


// ================= ACTIVE NAVIGATION =================

function initActiveNavigation() {

    const currentPage = getCurrentPage();

    const relatedPages = {

        "package-details.html": "packages.html",

        "booking.html": "packages.html"

    };

    const activePage = relatedPages[currentPage]
        || currentPage;


    document.querySelectorAll(".nav-link")
        .forEach(function (link) {

            const href = link.getAttribute("href");

            if (!href) return;

            const linkPage = href
                .split("?")[0]
                .split("#")[0]
                .split("/")
                .pop();

            const isActive =
                linkPage === activePage;

            link.classList.toggle(
                "active",
                isActive
            );

            if (linkPage === currentPage) {

                link.setAttribute(
                    "aria-current",
                    "page"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

}


// ================= COMPANY DETAILS =================

function initCompanyDetails() {

    const company = config.company;


    // Phone Number

    document.querySelectorAll(".company-phone")
        .forEach(function (element) {

            const text = element.querySelector("span")
                || element;

            if (company.phone) {

                text.textContent = company.phone;

                const phone = company.phone.replace(
                    /[^\d+]/g,
                    ""
                );

                element.setAttribute(
                    "href",
                    `tel:${phone}`
                );

            } else {

                text.textContent = "Phone coming soon";

                element.removeAttribute("href");

            }

        });


    // Email Address

    document.querySelectorAll(".company-email")
        .forEach(function (element) {

            const text = element.querySelector("span")
                || element;

            if (company.email) {

                text.textContent = company.email;

                element.setAttribute(
                    "href",
                    `mailto:${company.email}`
                );

                element.style.removeProperty("display");

            } else {

                element.removeAttribute("href");

                const contactItem =
                    element.closest(".contact-item");

                if (contactItem) {

                    contactItem.style.display = "none";

                } else {

                    element.style.display = "none";

                }

            }

        });


    // Company Address

    document.querySelectorAll(".company-address")
        .forEach(function (element) {

            element.textContent = company.address
                || "India";

        });


    // Working Hours

    document.querySelectorAll(".company-hours")
        .forEach(function (element) {

            element.textContent = company.workingHours
                || "Contact us for availability";

        });


    // WhatsApp and Social Links

    initWhatsApp();

    initSocialLinks();

}


// ================= WHATSAPP BUTTON =================

function initWhatsApp() {

    const button = document.getElementById(
        "whatsapp-btn"
    );

    if (!button) return;

    const number = String(
        config.company.whatsapp || ""
    ).replace(/\D/g, "");

    if (
        !config.features.whatsappBooking ||
        config.website.demoMode ||
        !/^[1-9]\d{7,14}$/.test(number)
    ) {

        button.hidden = true;

        return;

    }

    const message = `Hello ${config.company.name}!

I would like to know more about your tour packages.`;

    button.href =
        `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

    button.target = "_blank";

    button.rel = "noopener noreferrer";

    button.hidden = false;

}


// ================= SOCIAL MEDIA LINKS =================

function initSocialLinks() {

    const container = document.getElementById(
        "footer-social-links"
    );

    if (!container) return;

    const socialIcons = {

        instagram: "fa-instagram",

        facebook: "fa-facebook-f",

        youtube: "fa-youtube",

        linkedin: "fa-linkedin-in"

    };

    container.replaceChildren();

    Object.entries(config.social || {})
        .forEach(function ([platform, url]) {

            if (
                !url ||
                !/^https:\/\//i.test(url) ||
                !socialIcons[platform]
            ) {

                return;

            }

            const link = document.createElement("a");

            link.href = url;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.setAttribute(
                "aria-label",
                platform
            );

            const icon = document.createElement("i");

            icon.className =
                `fa-brands ${socialIcons[platform]}`;

            link.appendChild(icon);

            container.appendChild(link);

        });

    container.hidden =
        container.children.length === 0;

}


// ================= FOOTER YEAR =================

function initFooterYear() {

    const year = document.getElementById(
        "current-year"
    );

    if (year) {

        year.textContent = new Date().getFullYear();

    }

}


// ========================================
// AUTOMATIC FOOTER POLICY LINKS
// ========================================

function initFooterPolicies() {

    const footer = document.querySelector(".footer");

    if (!footer) return;


    // Prevent Duplicate Policy Navigation

    if (footer.querySelector(".footer-policy-section")) {

        return;

    }


    // Legal Pages

    const policies = [

        {
            title: "Privacy Policy",
            url: "privacy-policy.html",
            icon: "fa-shield-halved"
        },

        {
            title: "Terms & Conditions",
            url: "terms-conditions.html",
            icon: "fa-file-lines"
        },

        {
            title: "Cancellation & Refund Policy",
            url: "cancellation-policy.html",
            icon: "fa-rotate-left"
        }

    ];


    const currentPage = getCurrentPage();


    // Create Policy Section

    const section = document.createElement("div");

    section.className = "footer-policy-section";


    // Create Container

    const container = document.createElement("div");

    container.className =
        "container footer-policy-container";


    // Create Policy Navigation

    const navigation = document.createElement("nav");

    navigation.className = "footer-policy-links";

    navigation.setAttribute(
        "aria-label",
        "Legal and policy information"
    );


    // Generate Policy Links

    policies.forEach(function (policy) {

        const link = document.createElement("a");

        link.href = policy.url;

        link.className = "footer-policy-link";


        // Create Icon

        const icon = document.createElement("i");

        icon.className =
            `fa-solid ${policy.icon}`;

        icon.setAttribute("aria-hidden", "true");


        // Create Link Text

        const text = document.createElement("span");

        text.textContent = policy.title;


        // Active Policy Page

        if (currentPage === policy.url) {

            link.classList.add("active");

            link.setAttribute(
                "aria-current",
                "page"
            );

        }


        link.append(icon, text);

        navigation.appendChild(link);

    });


    container.appendChild(navigation);

    section.appendChild(container);


    // Insert Above Copyright Section

    const footerBottom = footer.querySelector(
        ".footer-bottom"
    );

    if (footerBottom) {

        footerBottom.before(section);

    } else {

        footer.appendChild(section);

    }

}


// ================= BACK TO TOP =================

function initBackToTop() {

    const button = document.getElementById(
        "back-to-top"
    );

    if (!button) return;

    if (!config.features.backToTop) {

        button.hidden = true;

        return;

    }

    function updateButton() {

        button.hidden = window.scrollY < 500;

    }

    window.addEventListener(

        "scroll",

        updateButton,

        { passive: true }

    );

    button.addEventListener("click", function (event) {

        event.preventDefault();

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({

            top: 0,

            behavior: reduceMotion
                ? "auto"
                : "smooth"

        });

    });

    updateButton();

}


// ================= HOMEPAGE TRIP SEARCH =================

function initTripSearch() {

    const form = document.getElementById(
        "trip-search-form"
    );

    const dateInput = document.getElementById(
        "search-date"
    );

    if (!form) return;

    if (dateInput) {

        dateInput.min = getMinimumTravelDate();

    }

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.reportValidity()) {

            return;

        }

        const formData = new FormData(form);

        const params = new URLSearchParams();

        formData.forEach(function (value, key) {

            if (value && value !== "all") {

                params.set(key, value);

            }

        });

        const query = params.toString();

        window.location.href = query

            ? `packages.html?${query}`

            : "packages.html";

    });

}


// ================= NEWSLETTER =================

function initNewsletter() {

    const form = document.getElementById(
        "newsletter-form"
    );

    const message = document.getElementById(
        "newsletter-message"
    );

    if (!form) return;

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.reportValidity()) {

            return;

        }

        const text =
            "Newsletter subscriptions are not available yet.";

        if (message) {

            message.textContent = text;

        }

        showToast(text, "error");

    });

}


// ================= TESTIMONIAL SLIDER =================

function initTestimonials() {

    if (!config.features.testimonials) {

        return;

    }

    const slider = document.getElementById(
        "testimonial-slider"
    );

    if (!slider || typeof Swiper === "undefined") {

        return;

    }

    const slides = slider.querySelectorAll(
        ".swiper-slide"
    );

    if (slides.length < 2) {

        return;

    }

    new Swiper("#testimonial-slider", {

        slidesPerView: 1,

        spaceBetween: 24,

        loop: false,

        grabCursor: true,

        keyboard: {

            enabled: true

        },

        pagination: {

            el: slider.querySelector(
                ".swiper-pagination"
            ),

            clickable: true

        },

        breakpoints: {

            768: {

                slidesPerView: 2

            },

            1200: {

                slidesPerView: 3

            }

        }

    });

}













// ========================================
// TRAVLIFE - WEBSITE BRANDING
// ========================================

function initWebsiteBranding() {

    // Website Favicon

    let favicon = document.querySelector(
        'link[rel="icon"]'
    );

    if (!favicon) {

        favicon = document.createElement("link");

        favicon.rel = "icon";

        document.head.appendChild(favicon);

    }

    favicon.type = "image/svg+xml";

    favicon.href = new URL(
        "../images/favicon.svg",
        import.meta.url
    ).href;


    // Mobile Browser Theme Color

    let themeColor = document.querySelector(
        'meta[name="theme-color"]'
    );

    if (!themeColor) {

        themeColor = document.createElement("meta");

        themeColor.name = "theme-color";

        document.head.appendChild(themeColor);

    }

    themeColor.content = "#183D32";


    // Application Name

    let appName = document.querySelector(
        'meta[name="application-name"]'
    );

    if (!appName) {

        appName = document.createElement("meta");

        appName.name = "application-name";

        document.head.appendChild(appName);

    }

    appName.content = config.company.name;

}


// Initialize Website Branding

initWebsiteBranding();