
/* ========================================
   TRAVLIFE - WISHLIST MANAGEMENT
   Developed by Neeraj Makhija
======================================== */

import { config } from "./config.js";

import { packages, getPackageById } from "./data.js";

import {

    getWishlist,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
    isInWishlist,
    updateWishlistCount

} from "./storage.js";

import { renderPackages } from "./packages.js";


// ================= TOAST NOTIFICATION =================

export function showToast(message, type = "success") {

    let container = document.getElementById("toast-container");

    if (!container) {

        container = document.createElement("div");

        container.id = "toast-container";

        container.className = "toast-container";

        document.body.appendChild(container);

    }

    const toast = document.createElement("div");

    toast.className = `toast ${type}`;

    toast.setAttribute("role", "status");

    const icon = document.createElement("i");

    icon.className = type === "success"
        ? "fa-solid fa-circle-check"
        : "fa-solid fa-circle-exclamation";

    const text = document.createElement("span");

    text.textContent = message;

    const closeButton = document.createElement("button");

    closeButton.type = "button";

    closeButton.className = "toast-close";

    closeButton.setAttribute("aria-label", "Close notification");

    closeButton.innerHTML = `
        <i class="fa-solid fa-xmark"></i>
    `;

    toast.append(icon, text, closeButton);

    container.appendChild(toast);

    closeButton.addEventListener("click", function () {

        toast.remove();

    });

    setTimeout(function () {

        toast.remove();

    }, 3500);

}


// ================= UPDATE HEART BUTTONS =================

export function updateWishlistButtons() {

    const buttons = document.querySelectorAll(
        ".package-wishlist[data-package-id]"
    );

    buttons.forEach(function (button) {

        const packageId = button.dataset.packageId;

        const saved = isInWishlist(packageId);

        button.classList.toggle("active", saved);

        button.setAttribute("aria-pressed", String(saved));

        button.setAttribute(
            "aria-label",
            saved ? "Remove from wishlist" : "Add to wishlist"
        );

        button.title = saved
            ? "Remove from wishlist"
            : "Add to wishlist";

        button.innerHTML = `
            <i class="${saved ? "fa-solid" : "fa-regular"} fa-heart"></i>
        `;

    });

}


// ================= HANDLE WISHLIST CLICK =================

function handleWishlistClick(packageId) {

    const tourPackage = getPackageById(packageId);

    if (!tourPackage) {

        showToast("Package not found.", "error");

        return;

    }

    const result = toggleWishlist(packageId);

    if (!result.success) {

        showToast(
            "Unable to update wishlist. Please try again.",
            "error"
        );

        return;

    }

    if (result.added) {

        showToast("Package added to your wishlist.");

    } else {

        showToast("Package removed from your wishlist.");

    }

    updateWishlistCount();

    updateWishlistButtons();

    renderWishlistPage();

}


// ================= GET SAVED PACKAGES =================

export function getWishlistPackages() {

    const savedIds = getWishlist();

    return savedIds.map(function (id) {

        return packages.find(function (item) {

            return item.id === id;

        });

    }).filter(Boolean);

}


// ================= REMOVE SAVED PACKAGE =================

export function removeWishlistPackage(packageId) {

    const success = removeFromWishlist(packageId);

    if (!success) {

        showToast("Unable to remove package.", "error");

        return;

    }

    updateWishlistCount();

    updateWishlistButtons();

    renderWishlistPage();

    showToast("Package removed from your wishlist.");

}


// ================= EMPTY WISHLIST =================

function renderEmptyWishlist(container) {

    container.innerHTML = `

        <div class="empty-state" style="grid-column: 1 / -1;">

            <div class="empty-state-icon">

                <i class="fa-regular fa-heart"></i>

            </div>

            <h2>Your Wishlist is Empty</h2>

            <p>
                Save your favourite travel packages and
                plan your next adventure with TravLife.
            </p>

            <a href="packages.html" class="btn btn-primary">

                Explore Tour Packages

                <i class="fa-solid fa-arrow-right"></i>

            </a>

        </div>

    `;

}


// ================= RENDER WISHLIST PAGE =================

export function renderWishlistPage() {

    const container = document.getElementById("wishlist-packages");

    if (!container) {

        return;

    }

    const savedPackages = getWishlistPackages();

    const totalCount = document.getElementById("wishlist-total");

    const clearButton = document.getElementById("clear-wishlist");

    if (totalCount) {

        totalCount.textContent = savedPackages.length === 1
            ? "1 Saved Package"
            : `${savedPackages.length} Saved Packages`;

    }

    if (clearButton) {

        clearButton.hidden = savedPackages.length === 0;

        clearButton.disabled = savedPackages.length === 0;

    }

    if (savedPackages.length === 0) {

        renderEmptyWishlist(container);

        return;

    }

    renderPackages("wishlist-packages", savedPackages);

    updateWishlistButtons();

}


// ================= CLEAR ALL WISHLIST =================

function handleClearWishlist() {

    if (getWishlist().length === 0) {

        return;

    }

    const confirmed = window.confirm(
        "Are you sure you want to remove all saved packages?"
    );

    if (!confirmed) {

        return;

    }

    const success = clearWishlist();

    if (!success) {

        showToast("Unable to clear wishlist.", "error");

        return;

    }

    updateWishlistCount();

    updateWishlistButtons();

    renderWishlistPage();

    showToast("Your wishlist has been cleared.");

}


// ================= INITIALIZE WISHLIST =================

let wishlistInitialized = false;

export function initWishlist() {

    if (wishlistInitialized) {

        return;

    }

    if (!config.features.wishlist) {

        document.querySelectorAll(
            ".wishlist-btn, .package-wishlist"
        ).forEach(function (element) {

            element.hidden = true;

        });

        return;

    }

    wishlistInitialized = true;

    updateWishlistCount();

    updateWishlistButtons();

    renderWishlistPage();


    // Event delegation for dynamic package cards

    document.addEventListener("click", function (event) {

        if (!(event.target instanceof Element)) {

            return;

        }

        const button = event.target.closest(
            ".package-wishlist[data-package-id]"
        );

        if (button) {

            event.preventDefault();

            const packageId = button.dataset.packageId;

            handleWishlistClick(packageId);

            return;

        }

        const clearButton = event.target.closest(
            "#clear-wishlist"
        );

        if (clearButton) {

            event.preventDefault();

            handleClearWishlist();

        }

    });


    // Synchronize wishlist between browser tabs

    window.addEventListener("storage", function (event) {

        if (
            event.key === config.storage.wishlist ||
            event.key === null
        ) {

            updateWishlistCount();

            updateWishlistButtons();

            renderWishlistPage();

        }

    });

}
