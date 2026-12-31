
/* ========================================
   TRAVLIFE - PACKAGE MANAGEMENT
   Developed by Neeraj Makhija
======================================== */

import {
    destinations,
    packages,
    categories,
    getPackageById,
    getFeaturedDestinations,
    formatPrice
} from "./data.js";

import { config } from "./config.js";

import { isInWishlist } from "./storage.js";


// ================= EMPTY STATE =================

function showEmptyState(container, message) {

    container.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
            <i class="fa-solid fa-magnifying-glass"></i>
            <h3>No Results Found</h3>
            <p>${message}</p>
        </div>
    `;

}


// ================= IMAGE ERROR HANDLING =================

function handleImageErrors(container) {

    container.querySelectorAll("img").forEach(function (image) {

        image.addEventListener("error", function () {

            image.style.visibility = "hidden";

            if (image.parentElement) {
                image.parentElement.style.backgroundColor = "#183d32";
            }

        }, { once: true });

    });

}


// ================= DESTINATION CARD =================

export function createDestinationCard(destination) {

    const totalPackages = packages.filter(function (item) {

        return item.destination === destination.id;

    }).length;

    return `
        <a href="packages.html?destination=${destination.id}"
           class="destination-card"
           data-aos="fade-up">

            <img
                src="${destination.image}"
                alt="${destination.name}"
                class="destination-image"
                loading="lazy"
            >

            <span class="destination-badge">
                ${totalPackages} Packages
            </span>

            <div class="destination-content">

                <h3>${destination.name}</h3>

                <p>${destination.tagline}</p>

            </div>

            <span class="destination-arrow">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </span>

        </a>
    `;

}


// ================= RENDER DESTINATIONS =================

export function renderDestinations(
    containerId,
    destinationList = destinations
) {

    const container = document.getElementById(containerId);

    if (!container) {
        return;
    }

    if (destinationList.length === 0) {

        showEmptyState(container, "Try searching for another destination.");

        return;

    }

    container.innerHTML = destinationList.map(function (destination) {

        return createDestinationCard(destination);

    }).join("");

    handleImageErrors(container);

    refreshAnimations();

}


// ================= FEATURED DESTINATIONS =================

export function renderFeaturedDestinations() {

    const featured = getFeaturedDestinations().slice(
        0,
        config.website.featuredDestinationsLimit
    );

    renderDestinations("featured-destinations", featured);

}


// ================= PACKAGE CARD =================

// Keep the chosen departure date through search, details and enquiry.
function travelDateQuery() {
    const date = new URLSearchParams(window.location.search).get("date");
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? "&amp;date=" + date : "";
}

export function createPackageCard(tourPackage) {

    const saved = isInWishlist(tourPackage.id);

    return `
        <article class="package-card" data-aos="fade-up">

            <div class="package-image">

                <a href="package-details.html?id=${tourPackage.id}${travelDateQuery()}">

                    <img
                        src="${tourPackage.image}"
                        alt="${tourPackage.name}"
                        loading="lazy"
                    >

                </a>

                <span class="package-badge">
                    ${tourPackage.badge}
                </span>

                <button
                    type="button"
                    class="package-wishlist ${saved ? "active" : ""}"
                    data-package-id="${tourPackage.id}"
                    aria-label="${saved ? "Remove from wishlist" : "Add to wishlist"}"
                    aria-pressed="${saved}"
                >

                    <i class="${saved ? "fa-solid" : "fa-regular"} fa-heart"></i>

                </button>

            </div>

            <div class="package-content">

                <div class="package-location">

                    <i class="fa-solid fa-location-dot"></i>

                    ${tourPackage.destinationName}

                </div>

                <h3>${tourPackage.name}</h3>

                <div class="package-meta">

                    <span>
                        <i class="fa-regular fa-clock"></i>
                        ${tourPackage.duration}
                    </span>

                    <span>
                        <i class="fa-solid fa-users"></i>
                        ${tourPackage.categoryName}
                    </span>

                </div>

                <div class="package-inclusions">

                    <span>
                        <i class="fa-solid fa-hotel"></i>
                        Hotel
                    </span>

                    <span>
                        <i class="fa-solid fa-utensils"></i>
                        Breakfast
                    </span>

                    <span>
                        <i class="fa-solid fa-car"></i>
                        Transport
                    </span>

                </div>

                <div class="package-footer">

                    <div class="package-price">

                        <small>
                            ${config.website.demoMode
                                ? "Indicative price"
                                : "Starting from"}
                        </small>

                        <strong>
                            ${formatPrice(tourPackage.price)}
                        </strong>

                        <small>/ person</small>

                    </div>

                    <a
                        href="package-details.html?id=${tourPackage.id}${travelDateQuery()}"
                        class="btn btn-primary"
                    >
                        View Details
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>

                </div>

            </div>

        </article>
    `;

}


// ================= RENDER PACKAGES =================

export function renderPackages(
    containerId,
    packageList = packages
) {

    const container = document.getElementById(containerId);

    if (!container) {
        return;
    }

    if (packageList.length === 0) {

        showEmptyState(
            container,
            "Try changing your destination, category or budget."
        );

        return;

    }

    container.innerHTML = packageList.map(function (tourPackage) {

        return createPackageCard(tourPackage);

    }).join("");

    handleImageErrors(container);

    refreshAnimations();

}


// ================= FEATURED PACKAGES =================

export function renderFeaturedPackages(category = "all") {

    let featured = packages.filter(function (tourPackage) {

        if (category === "all") {
            return tourPackage.featured;
        }

        return tourPackage.category === category;

    });

    featured = featured.slice(
        0,
        config.website.featuredPackagesLimit
    );

    renderPackages("featured-packages", featured);

}


// ================= HOMEPAGE FILTERS =================

export function initHomePackageFilters() {

    const filterContainer = document.getElementById(
        "home-package-filters"
    );

    if (!filterContainer) {
        return;
    }

    const buttons = filterContainer.querySelectorAll(".filter-btn");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            buttons.forEach(function (item) {

                item.classList.remove("active");

                item.setAttribute("aria-pressed", "false");

            });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            const category = button.dataset.category || "all";

            renderFeaturedPackages(category);

        });

    });

}


// ================= DESTINATION SEARCH =================

export function searchDestinations(searchText = "") {

    const query = searchText.toLowerCase().trim();

    return destinations.filter(function (destination) {

        return (

            destination.name.toLowerCase().includes(query) ||

            destination.location.toLowerCase().includes(query) ||

            destination.description.toLowerCase().includes(query)

        );

    });

}


// ================= FILTER PACKAGES =================

export function filterPackages(filters = {}) {

    let filteredPackages = [...packages];

    const search = String(filters.search || "")
        .toLowerCase()
        .trim();

    const destination = filters.destination || "all";

    const category = filters.category || "all";

    const budget = Number(filters.budget);

    const duration = Number(filters.duration);

    const sort = filters.sort || "default";


    // Search filter

    if (search) {

        filteredPackages = filteredPackages.filter(function (item) {

            return (

                item.name.toLowerCase().includes(search) ||

                item.destinationName.toLowerCase().includes(search) ||

                item.categoryName.toLowerCase().includes(search)

            );

        });

    }


    // Destination filter

    if (destination !== "all") {

        filteredPackages = filteredPackages.filter(function (item) {

            return item.destination === destination;

        });

    }


    // Category filter

    if (category !== "all") {

        filteredPackages = filteredPackages.filter(function (item) {

            return item.category === category;

        });

    }


    // Maximum budget per person

    if (Number.isFinite(budget) && budget > 0) {

        filteredPackages = filteredPackages.filter(function (item) {

            return item.price <= budget;

        });

    }


    // Maximum trip duration

    if (Number.isFinite(duration) && duration > 0) {

        filteredPackages = filteredPackages.filter(function (item) {

            return item.days <= duration;

        });

    }


    // Sorting

    switch (sort) {

        case "price-low":

            filteredPackages.sort(function (a, b) {
                return a.price - b.price;
            });

            break;


        case "price-high":

            filteredPackages.sort(function (a, b) {
                return b.price - a.price;
            });

            break;


        case "duration-short":

            filteredPackages.sort(function (a, b) {
                return a.days - b.days;
            });

            break;


        case "duration-long":

            filteredPackages.sort(function (a, b) {
                return b.days - a.days;
            });

            break;


        case "name":

            filteredPackages.sort(function (a, b) {
                return a.name.localeCompare(b.name);
            });

            break;


        default:

            break;

    }

    return filteredPackages;

}


// ================= URL PARAMETERS =================

export function getFiltersFromURL() {

    const params = new URLSearchParams(window.location.search);

    return {

        search: params.get("search") || "",

        destination: params.get("destination") || "all",

        category: params.get("category") || "all",

        budget: params.get("budget") || "",

        duration: params.get("duration") || "",

        date: params.get("date") || "",

        sort: params.get("sort") || "default"

    };

}


// ================= UPDATE FILTER URL =================

export function updateFilterURL(filters) {

    const url = new URL(window.location.href);

    const keys = [
        "search",
        "destination",
        "category",
        "budget",
        "duration",
        "date",
        "sort"
    ];

    keys.forEach(function (key) {

        const value = filters[key];

        if (
            value &&
            value !== "all" &&
            value !== "default"
        ) {

            url.searchParams.set(key, value);

        } else {

            url.searchParams.delete(key);

        }

    });

    window.history.replaceState({}, "", url.toString());

}


// ================= DROPDOWN OPTIONS =================

export function populateDestinationOptions(selectId) {

    const select = document.getElementById(selectId);

    if (!select) {
        return;
    }

    select.innerHTML = `
        <option value="all">All Destinations</option>
    `;

    destinations.forEach(function (destination) {

        const option = document.createElement("option");

        option.value = destination.id;

        option.textContent = destination.name;

        select.appendChild(option);

    });

}


export function populateCategoryOptions(selectId) {

    const select = document.getElementById(selectId);

    if (!select) {
        return;
    }

    select.innerHTML = `
        <option value="all">All Categories</option>
    `;

    categories.filter(function (category) {

        return category.id !== "custom";

    }).forEach(function (category) {

        const option = document.createElement("option");

        option.value = category.id;

        option.textContent = category.name;

        select.appendChild(option);

    });

}


// ================= PACKAGES PAGE =================

export function initPackagesPage() {

    const container = document.getElementById("all-packages");

    if (!container) {
        return;
    }

    populateDestinationOptions("filter-destination");

    populateCategoryOptions("filter-category");

    const filters = getFiltersFromURL();

    const searchInput = document.getElementById("filter-search");

    const destinationInput = document.getElementById("filter-destination");

    const categoryInput = document.getElementById("filter-category");

    const budgetInput = document.getElementById("filter-budget");

    const durationInput = document.getElementById("filter-duration");

    const sortInput = document.getElementById("filter-sort");

    const resetButton = document.getElementById("reset-filters");

    const resultCount = document.getElementById("package-result-count");


    // Apply filters from homepage search

    if (searchInput) {
        searchInput.value = filters.search;
    }

    if (destinationInput) {
        destinationInput.value = filters.destination;
    }

    if (categoryInput) {
        categoryInput.value = filters.category;
    }

    if (budgetInput) {
        budgetInput.value = filters.budget;
    }

    if (durationInput) {
        durationInput.value = filters.duration;
    }

    if (sortInput) {
        sortInput.value = filters.sort;
    }


    function applyFilters() {

        filters.search = searchInput?.value || "";

        filters.destination = destinationInput?.value || "all";

        filters.category = categoryInput?.value || "all";

        filters.budget = budgetInput?.value || "";

        filters.duration = durationInput?.value || "";

        filters.sort = sortInput?.value || "default";

        const results = filterPackages(filters);

        updateFilterURL(filters);
        renderPackages("all-packages", results);

        if (resultCount) {

            resultCount.textContent =
                `${results.length} Packages Found`;

        }



    }


    // Search input

    if (searchInput) {

        searchInput.addEventListener("input", applyFilters);

    }


    // Dropdown filters

    [
        destinationInput,
        categoryInput,
        budgetInput,
        durationInput,
        sortInput

    ].forEach(function (input) {

        if (input) {

            input.addEventListener("change", applyFilters);

        }

    });


    // Reset all filters

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            if (searchInput) searchInput.value = "";

            if (destinationInput) destinationInput.value = "all";

            if (categoryInput) categoryInput.value = "all";

            if (budgetInput) budgetInput.value = "";

            if (durationInput) durationInput.value = "";

            if (sortInput) sortInput.value = "default";

            filters.date = "";

            applyFilters();

        });

    }

    applyFilters();

}


// ================= DESTINATIONS PAGE =================

export function initDestinationsPage() {

    const container = document.getElementById("all-destinations");

    if (!container) {
        return;
    }

    renderDestinations("all-destinations");

    const searchInput = document.getElementById("destination-search");

    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const results = searchDestinations(searchInput.value);

            renderDestinations("all-destinations", results);

        });

    }

}


// ================= PACKAGE DETAILS PAGE =================

export function initPackageDetailsPage() {

    const container = document.getElementById("package-details");

    if (!container) {
        return;
    }

    const params = new URLSearchParams(window.location.search);

    const packageId = params.get("id");

    const tourPackage = getPackageById(packageId);

    if (!tourPackage) {

        container.innerHTML = `
            <div class="empty-state">

                <i class="fa-solid fa-suitcase"></i>

                <h3>Package Not Found</h3>

                <p>The selected package is not available.</p>

                <a href="packages.html" class="btn btn-primary">
                    Explore Packages
                </a>

            </div>
        `;

        return;

    }

    document.title = `${tourPackage.name} | TravLife`;

    const saved = isInWishlist(tourPackage.id);

    const itineraryHTML = tourPackage.itinerary.map(function (item) {

        return `
            <div class="itinerary-item">

                <span class="itinerary-day">
                    Day ${item.day}
                </span>

                <div class="itinerary-content">

                    <h4>${item.title}</h4>

                </div>

            </div>
        `;

    }).join("");


    document.title = tourPackage.name + " | " + config.company.name;

    const inclusionsHTML = tourPackage.inclusions.map(function (item) {

        return `
            <li>
                <i class="fa-solid fa-circle-check"></i>
                ${item}
            </li>
        `;

    }).join("");


    const exclusionsHTML = tourPackage.exclusions.map(function (item) {

        return `
            <li>
                <i class="fa-solid fa-circle-xmark"></i>
                ${item}
            </li>
        `;

    }).join("");


    container.innerHTML = `

        <div class="package-details-grid">

            <div class="package-details-main">

                <div class="package-details-image">

                    <img
                        src="${tourPackage.image}"
                        alt="${tourPackage.name}"
                    >

                </div>

                <div class="package-overview">

                    <span class="section-tag">
                        ${tourPackage.categoryName}
                    </span>

                    <h2>${tourPackage.name}</h2>

                    <div class="package-meta">

                        <span>
                            <i class="fa-solid fa-location-dot"></i>
                            ${tourPackage.destinationName}
                        </span>

                        <span>
                            <i class="fa-regular fa-clock"></i>
                            ${tourPackage.duration}
                        </span>

                    </div>

                    <p>${tourPackage.description}</p>

                </div>


                <div class="details-section">

                    <h2>Day-wise Itinerary</h2>

                    <div class="itinerary-list">

                        ${itineraryHTML}

                    </div>

                </div>


                <div class="details-benefits">

    <div class="details-section">

        <h2>What's Included</h2>

        <ul class="inclusions-list">
            ${inclusionsHTML}
        </ul>

    </div>

    <div class="details-section">

        <h2>What's Not Included</h2>

        <ul class="exclusions-list">
            ${exclusionsHTML}
        </ul>

    </div>

</div>


            <aside class="package-booking-sidebar">

                <div class="form-card">

                    <span class="section-tag">
                        Plan Your Journey
                    </span>

                    <div class="package-price">

                        <small>
                            ${config.website.demoMode
                                ? "Indicative price"
                                : "Starting from"}
                        </small>

                        <strong>
                            ${formatPrice(tourPackage.price)}
                        </strong>

                        <small>Per person</small>

                    </div>

                    <p>${tourPackage.duration}</p>

                    <a
                        href="booking.html?id=${tourPackage.id}${travelDateQuery()}"
                        class="btn btn-primary"
                    >
                        Send Booking Enquiry
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>

                    <button
                        type="button"
                        class="btn btn-outline package-wishlist ${saved ? "active" : ""}"
                        data-package-id="${tourPackage.id}"
                        aria-pressed="${saved}"
                        aria-label="${saved ? "Remove from wishlist" : "Add to wishlist"}"
                    >

                        <i class="${saved ? "fa-solid" : "fa-regular"} fa-heart"></i>

                    </button>

                    <p class="booking-note">

                        Prices and availability are subject
                        to confirmation by the travel agency.

                    </p>

                </div>

            </aside>

        </div>

    `;

    handleImageErrors(container);

    renderRelatedPackages(tourPackage);

    refreshAnimations();

}


// ================= RELATED PACKAGES =================

export function renderRelatedPackages(currentPackage) {

    const related = packages.filter(function (item) {

        return (

            item.id !== currentPackage.id &&

            (
                item.destination === currentPackage.destination ||

                item.category === currentPackage.category
            )

        );

    }).slice(0, 3);

    renderPackages("related-packages", related);

}


// ================= REFRESH ANIMATIONS =================

function refreshAnimations() {
    if (!config.features.animations || typeof AOS === "undefined" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.querySelectorAll("[data-aos]").forEach(el => el.removeAttribute("data-aos"));
        return;
    }

    if (
        typeof AOS !== "undefined" &&
        typeof AOS.refreshHard === "function"
    ) {

        AOS.refreshHard();

    }

}
