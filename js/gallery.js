/* ========================================
   TRAVLIFE - GALLERY MANAGEMENT
   Developed by Neeraj Makhija
======================================== */

import { config } from "./config.js";

import { destinations } from "./data.js";


// ================= GALLERY SETTINGS =================

const INITIAL_IMAGES = 9;

const LOAD_MORE_COUNT = 9;

const SWIPE_DISTANCE = 60;

const STORAGE_KEY = "travlife-gallery-view";


// ================= GALLERY DATA =================

const galleryImages = [

    {
        id: 1,
        title: "Dal Lake",
        location: "Kashmir",
        destination: "kashmir",
        image: "images/gallery/kashmir-1.jpg"
    },

    {
        id: 2,
        title: "Manali Valley",
        location: "Himachal Pradesh",
        destination: "himachal",
        image: "images/gallery/himachal-1.jpg"
    },

    {
        id: 3,
        title: "Pangong Lake",
        location: "Ladakh",
        destination: "ladakh",
        image: "images/gallery/ladakh-1.jpg"
    },

    {
        id: 4,
        title: "Hawa Mahal",
        location: "Rajasthan",
        destination: "rajasthan",
        image: "images/gallery/rajasthan-1.jpg"
    },

    {
        id: 5,
        title: "Palolem Beach",
        location: "Goa",
        destination: "goa",
        image: "images/gallery/goa-1.jpg"
    },

    {
        id: 6,
        title: "Alleppey Backwaters",
        location: "Kerala",
        destination: "kerala",
        image: "images/gallery/kerala-1.jpg"
    },

    {
        id: 7,
        title: "Gulmarg Mountains",
        location: "Kashmir",
        destination: "kashmir",
        image: "images/gallery/kashmir-2.jpg"
    },

    {
        id: 8,
        title: "Spiti Valley",
        location: "Himachal Pradesh",
        destination: "himachal",
        image: "images/gallery/himachal-2.jpg"
    },

    {
        id: 9,
        title: "Nubra Valley",
        location: "Ladakh",
        destination: "ladakh",
        image: "images/gallery/ladakh-2.jpg"
    },

    {
        id: 10,
        title: "Lake Pichola",
        location: "Rajasthan",
        destination: "rajasthan",
        image: "images/gallery/rajasthan-2.jpg"
    },

    {
        id: 11,
        title: "Goa Sunset",
        location: "Goa",
        destination: "goa",
        image: "images/gallery/goa-2.jpg"
    },

    {
        id: 12,
        title: "Munnar Tea Gardens",
        location: "Kerala",
        destination: "kerala",
        image: "images/gallery/kerala-2.jpg"
    },

    {
        id: 13,
        title: "Pahalgam Valley",
        location: "Kashmir",
        destination: "kashmir",
        image: "images/gallery/kashmir-3.jpg"
    },

    {
        id: 14,
        title: "Shimla Hills",
        location: "Himachal Pradesh",
        destination: "himachal",
        image: "images/gallery/himachal-3.jpg"
    },

    {
        id: 15,
        title: "Leh Monastery",
        location: "Ladakh",
        destination: "ladakh",
        image: "images/gallery/ladakh-3.jpg"
    },

    {
        id: 16,
        title: "Thar Desert",
        location: "Rajasthan",
        destination: "rajasthan",
        image: "images/gallery/rajasthan-3.jpg"
    },

    {
        id: 17,
        title: "Aguada Fort",
        location: "Goa",
        destination: "goa",
        image: "images/gallery/goa-3.jpg"
    },

    {
        id: 18,
        title: "Varkala Beach",
        location: "Kerala",
        destination: "kerala",
        image: "images/gallery/kerala-3.jpg"
    }

];


// ================= GALLERY VARIABLES =================

let currentImages = [...galleryImages];

let currentIndex = 0;

let visibleCount = INITIAL_IMAGES;

let activeFilter = "all";

let currentView = "masonry";

let galleryInitialized = false;

let previousFocus = null;

let isZoomed = false;

let touchStartX = 0;

let touchStartY = 0;

let touchActive = false;

let imageRequestId = 0;

let galleryFullscreen = false;

let lightbox = null;


// ================= COMMON HELPERS =================

function getElement(id) {

    return document.getElementById(id);

}


function updateText(id, value) {

    const element = getElement(id);

    if (element) {

        element.textContent = value;

    }

}


function prefersReducedMotion() {

    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

}


// ================= GET DESTINATION IMAGE =================

function getDestinationImage(destinationId) {

    const destination = destinations.find(
        function (item) {

            return String(item.id) === String(destinationId);

        }
    );

    return destination?.image || "";

}


// ================= IMAGE FALLBACK =================

function loadGalleryImage(
    image,
    item,
    onSuccess,
    onFailure
) {

    const fallback = getDestinationImage(
        item.destination
    );

    const sources = [
        ...new Set(
            [item.image, fallback].filter(Boolean)
        )
    ];

    let sourceIndex = 0;

    function loadNextSource() {

        if (sourceIndex >= sources.length) {

            image.onload = null;

            image.onerror = null;

            image.hidden = true;

            if (onFailure) {

                onFailure();

            }

            return;

        }

        const source = sources[sourceIndex];

        const isFallback = sourceIndex > 0;

        sourceIndex++;

        image.onload = function () {

            image.hidden = false;

            image.onload = null;

            image.onerror = null;

            image.alt = isFallback

                ? `${item.location} destination preview`

                : `${item.title}, ${item.location}`;

            if (onSuccess) {

                onSuccess(source, isFallback);

            }

        };

        image.onerror = loadNextSource;

        image.src = source;

    }

    loadNextSource();

}


// ================= CREATE GALLERY CARD =================

function createGalleryCard(item, index) {

    const card = document.createElement("button");

    card.type = "button";

    card.className = "gallery-item";

    card.dataset.galleryIndex = String(index);

    card.setAttribute(
        "aria-label",
        `View ${item.title}, ${item.location}`
    );

    if (
        config.features.animations &&
        !prefersReducedMotion()
    ) {

        card.style.animationDelay =
            `${(index % 9) * 0.05}s`;

    } else {

        card.style.animation = "none";

    }


    // Image

    const image = document.createElement("img");

    image.alt = `${item.title}, ${item.location}`;

    image.loading = index < 3 ? "eager" : "lazy";

    image.decoding = "async";


    // Overlay

    const overlay = document.createElement("span");

    overlay.className = "gallery-item-overlay";

    overlay.innerHTML = `

        <span class="gallery-expand-icon">

            <i class="fa-solid fa-expand"></i>

        </span>

        <span class="gallery-item-info">

            <span class="gallery-item-location">

                <i class="fa-solid fa-location-dot"></i>

                ${item.location}

            </span>

            <span class="gallery-item-title">

                ${item.title}

            </span>

        </span>

    `;

    card.append(image, overlay);


    // Image Loading

    loadGalleryImage(

        image,

        item,

        function (source, isFallback) {

            if (isFallback) {

                const title = overlay.querySelector(
                    ".gallery-item-title"
                );

                title.textContent =
                    `${item.location} Preview`;

                card.setAttribute(
                    "aria-label",
                    `View ${item.location} destination preview`
                );

            }

        },

        function () {

            card.classList.add("gallery-image-missing");

            image.style.display = "none";

            card.style.minHeight = "200px";

            card.style.background = "#e5ece4";

            const placeholder = document.createElement(
                "span"
            );

            placeholder.style.cssText = `
                display:flex;
                flex-direction:column;
                align-items:center;
                justify-content:center;
                gap:12px;
                min-height:200px;
                padding:20px;
                color:#183d32;
                text-align:center;
                font-size:14px;
            `;

            placeholder.innerHTML = `

                <i class="fa-regular fa-image"
                    style="font-size:30px"></i>

                <span>Image unavailable</span>

            `;

            card.prepend(placeholder);

        }

    );

    return card;

}


// ================= RENDER GALLERY =================

export function renderGallery(destination = "all") {

    const container = getElement("gallery-grid");

    if (!container || !config.features.gallery) {

        return;

    }

    activeFilter = destination;

    visibleCount = INITIAL_IMAGES;

    currentImages = destination === "all"

        ? [...galleryImages]

        : galleryImages.filter(function (item) {

            return item.destination === destination;

        });

    container.replaceChildren();

    const visibleImages = currentImages.slice(
        0,
        visibleCount
    );

    const fragment = document.createDocumentFragment();

    visibleImages.forEach(function (item, index) {

        fragment.appendChild(
            createGalleryCard(item, index)
        );

    });

    container.appendChild(fragment);


    // Empty State

    const emptyState = getElement("gallery-empty");

    if (emptyState) {

        emptyState.hidden = currentImages.length > 0;

    }

    container.hidden = currentImages.length === 0;


    // Update Interface

    updateGalleryCount();

    updateFilterButtons();

    updateLoadMoreButton();

}


// ================= UPDATE PHOTO COUNT =================

function updateGalleryCount() {

    const total = currentImages.length;

    const visible = Math.min(
        visibleCount,
        total
    );

    if (total === 0) {

        updateText(
            "gallery-count",
            "No photos found"
        );

        return;

    }

    updateText(

        "gallery-count",

        `Showing ${visible} of ${total} Photos`

    );

}


// ================= UPDATE FILTER BUTTONS =================

function updateFilterButtons() {

    const buttons = document.querySelectorAll(
        "#gallery-filters .gallery-filter"
    );

    buttons.forEach(function (button) {

        const selected =
            button.dataset.filter === activeFilter;

        button.classList.toggle(
            "active",
            selected
        );

        button.setAttribute(
            "aria-pressed",
            String(selected)
        );

    });

}


// ================= INITIALIZE FILTERS =================

function initGalleryFilters() {

    const buttons = document.querySelectorAll(
        "#gallery-filters .gallery-filter"
    );

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const destination = button.dataset.filter;

            if (destination === activeFilter) {

                return;

            }

            renderGallery(destination);

            button.scrollIntoView({

                behavior: prefersReducedMotion()
                    ? "auto"
                    : "smooth",

                block: "nearest",

                inline: "center"

            });


            // Update URL without refreshing page

            const url = new URL(window.location.href);

            if (destination === "all") {

                url.searchParams.delete("destination");

            } else {

                url.searchParams.set(
                    "destination",
                    destination
                );

            }

            window.history.replaceState(
                null,
                "",
                url
            );

        });

    });


    // Reset Filter

    const resetButton = getElement("gallery-reset");

    if (resetButton) {

        resetButton.addEventListener("click", function () {

            renderGallery("all");

            const url = new URL(window.location.href);

            url.searchParams.delete("destination");

            window.history.replaceState(
                null,
                "",
                url
            );

        });

    }

}


// ================= LOAD MORE BUTTON =================

function updateLoadMoreButton() {

    const wrapper = getElement(
        "gallery-load-more-wrapper"
    );

    if (!wrapper) return;

    wrapper.hidden =
        visibleCount >= currentImages.length;

    updateText(

        "gallery-progress",

        `${Math.min(visibleCount, currentImages.length)}
        of ${currentImages.length} photos`

    );

}


// ================= LOAD MORE PHOTOS =================

function loadMoreImages() {

    const container = getElement("gallery-grid");

    if (!container) return;

    const previousCount = visibleCount;

    visibleCount = Math.min(

        visibleCount + LOAD_MORE_COUNT,

        currentImages.length

    );

    const fragment = document.createDocumentFragment();

    for (
        let index = previousCount;
        index < visibleCount;
        index++
    ) {

        const card = createGalleryCard(
            currentImages[index],
            index
        );

        fragment.appendChild(card);

    }

    container.appendChild(fragment);

    updateGalleryCount();

    updateLoadMoreButton();

}


// ================= CHANGE GALLERY VIEW =================

function changeGalleryView(view) {

    if (view !== "grid" && view !== "masonry") {

        return;

    }

    const container = getElement("gallery-grid");

    if (!container) return;

    currentView = view;

    container.classList.remove(
        "grid-view",
        "masonry-view"
    );

    container.classList.add(
        `${currentView}-view`
    );

    const buttons = document.querySelectorAll(
        ".gallery-view-btn"
    );

    buttons.forEach(function (button) {

        const selected =
            button.dataset.view === currentView;

        button.classList.toggle(
            "active",
            selected
        );

        button.setAttribute(
            "aria-pressed",
            String(selected)
        );

    });


    // Save Layout Preference

    try {

        localStorage.setItem(
            STORAGE_KEY,
            currentView
        );

    } catch (error) {

        console.warn(
            "Unable to save gallery preference."
        );

    }

}


// ================= LOAD SAVED VIEW =================

function loadSavedGalleryView() {

    try {

        const savedView = localStorage.getItem(
            STORAGE_KEY
        );

        if (
            savedView === "grid" ||
            savedView === "masonry"
        ) {

            changeGalleryView(savedView);

        }

    } catch (error) {

        console.warn(
            "Unable to load gallery preference."
        );

    }

}


// ================= INITIALIZE VIEW BUTTONS =================

function initGalleryViews() {

    const buttons = document.querySelectorAll(
        ".gallery-view-btn"
    );

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            changeGalleryView(
                button.dataset.view
            );

        });

    });

    loadSavedGalleryView();

}


// ================= OPEN LIGHTBOX =================

export function openLightbox(index) {

    if (
        !lightbox ||
        !Number.isInteger(index) ||
        index < 0 ||
        index >= currentImages.length
    ) {

        return;

    }

    currentIndex = index;

    if (!lightbox.open) {

        previousFocus = document.activeElement;

        lightbox.showModal();

    }

    document.body.classList.add("gallery-open");

    renderThumbnails();

    updateLightboxImage();

    getElement("lightbox-close")?.focus();

}


// ================= CLOSE LIGHTBOX =================

export function closeLightbox() {

    if (!lightbox || !lightbox.open) {

        return;

    }

    lightbox.close();

}


// ================= CLEANUP LIGHTBOX =================

function cleanupLightbox() {

    imageRequestId++;

    document.body.classList.remove("gallery-open");

    resetZoom();

    touchActive = false;

    const image = getElement("lightbox-image");

    const loader = getElement("lightbox-loader");

    if (image) {

        image.removeAttribute("src");

    }

    if (loader) {

        loader.hidden = true;

    }

    if (
        galleryFullscreen &&
        document.fullscreenElement === document.documentElement
    ) {

        document.exitFullscreen().catch(function () {

            console.warn("Unable to exit fullscreen.");

        });

    }

    galleryFullscreen = false;

    if (previousFocus && previousFocus.isConnected) {

        previousFocus.focus({
            preventScroll: true
        });

    }

}


// ================= UPDATE LIGHTBOX IMAGE =================

function updateLightboxImage() {

    const item = currentImages[currentIndex];

    if (!item || !lightbox?.open) return;

    const image = getElement("lightbox-image");

    const loader = getElement("lightbox-loader");

    const wrapper = getElement(
        "lightbox-image-wrapper"
    );

    if (!image || !wrapper) return;

    const requestId = ++imageRequestId;

    resetZoom();

    image.style.visibility = "hidden";

    image.removeAttribute("src");

    if (loader) {

        loader.hidden = false;

    }

    const previousError = wrapper.querySelector(
        ".lightbox-error"
    );

    if (previousError) {

        previousError.remove();

    }


    // Image Preloading

    const preview = new Image();

    loadGalleryImage(

        preview,

        item,

        function (source, isFallback) {

            if (
                requestId !== imageRequestId ||
                !lightbox.open
            ) {

                return;

            }

            image.src = source;

            image.alt = isFallback

                ? `${item.location} destination preview`

                : `${item.title}, ${item.location}`;

            image.style.visibility = "visible";

            updateText(

                "lightbox-title",

                isFallback
                    ? `${item.location} Preview`
                    : item.title

            );

            if (loader) {

                loader.hidden = true;

            }

        },

        function () {

            if (
                requestId !== imageRequestId ||
                !lightbox.open
            ) {

                return;

            }

            if (loader) {

                loader.hidden = true;

            }

            const error = document.createElement("p");

            error.className = "lightbox-error";

            error.textContent =
                "This photograph is currently unavailable.";

            error.style.cssText = `
                position:absolute;
                color:#ffffff;
                text-align:center;
                padding:20px;
            `;

            wrapper.appendChild(error);

        }

    );


    // Update Photo Details

    updateText(
        "lightbox-title",
        item.title
    );

    updateText(
        "lightbox-location",
        item.location
    );

    updateText(

        "lightbox-counter",

        `${currentIndex + 1} / ${currentImages.length}`

    );


    // Explore Destination

    const exploreButton = getElement(
        "lightbox-explore"
    );

    if (exploreButton) {

        exploreButton.href =
            `packages.html?destination=${encodeURIComponent(
                item.destination
            )}`;

    }


    // Navigation Buttons

    const previous = getElement("lightbox-prev");

    const next = getElement("lightbox-next");

    if (previous) {

        previous.hidden = currentImages.length <= 1;

    }

    if (next) {

        next.hidden = currentImages.length <= 1;

    }

    updateActiveThumbnail();

}


// ================= NEXT IMAGE =================

export function nextGalleryImage() {

    if (
        !lightbox?.open ||
        currentImages.length <= 1
    ) {

        return;

    }

    currentIndex =

        (currentIndex + 1) %

        currentImages.length;

    updateLightboxImage();

}


// ================= PREVIOUS IMAGE =================

export function previousGalleryImage() {

    if (
        !lightbox?.open ||
        currentImages.length <= 1
    ) {

        return;

    }

    currentIndex =

        (
            currentIndex -
            1 +
            currentImages.length
        ) %

        currentImages.length;

    updateLightboxImage();

}


// ================= IMAGE ZOOM =================

function toggleZoom() {

    const image = getElement("lightbox-image");

    const button = getElement("lightbox-zoom");

    if (
        !image ||
        !button ||
        image.style.visibility === "hidden"
    ) {

        return;

    }

    isZoomed = !isZoomed;

    image.classList.toggle(
        "zoomed",
        isZoomed
    );

    if (!isZoomed) {

        image.style.transformOrigin = "center";

    }

    button.setAttribute(
        "aria-pressed",
        String(isZoomed)
    );

    button.setAttribute(

        "aria-label",

        isZoomed ? "Zoom out" : "Zoom in"

    );

    button.title = isZoomed
        ? "Zoom Out"
        : "Zoom In";

    button.innerHTML = isZoomed

        ? '<i class="fa-solid fa-magnifying-glass-minus"></i>'

        : '<i class="fa-solid fa-magnifying-glass-plus"></i>';

}


// ================= RESET ZOOM =================

function resetZoom() {

    const image = getElement("lightbox-image");

    const button = getElement("lightbox-zoom");

    isZoomed = false;

    if (image) {

        image.classList.remove("zoomed");

        image.style.transformOrigin = "center";

    }

    if (button) {

        button.setAttribute(
            "aria-pressed",
            "false"
        );

        button.setAttribute(
            "aria-label",
            "Zoom in"
        );

        button.title = "Zoom In";

        button.innerHTML = `
            <i class="fa-solid fa-magnifying-glass-plus"></i>
        `;

    }

}


// ================= ZOOM POSITION =================

function updateZoomPosition(clientX, clientY) {

    if (!isZoomed) return;

    const wrapper = getElement(
        "lightbox-image-wrapper"
    );

    const image = getElement("lightbox-image");

    if (!wrapper || !image) return;

    const rect = wrapper.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const x = Math.min(

        100,

        Math.max(
            0,
            ((clientX - rect.left) / rect.width) * 100
        )

    );

    const y = Math.min(

        100,

        Math.max(
            0,
            ((clientY - rect.top) / rect.height) * 100
        )

    );

    image.style.transformOrigin = `${x}% ${y}%`;

}


// ================= FULLSCREEN MODE =================

async function toggleFullscreen() {

    if (!document.fullscreenEnabled) return;

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

            galleryFullscreen = false;

        } else {

            await document.documentElement
                .requestFullscreen();

            galleryFullscreen = true;

            if (!lightbox?.open) {

                await document.exitFullscreen();

                galleryFullscreen = false;

            }

        }

    } catch (error) {

        console.warn(
            "Fullscreen is unavailable.",
            error
        );

    }

}


// ================= FULLSCREEN ICON =================

function updateFullscreenIcon() {

    const button = getElement(
        "lightbox-fullscreen"
    );

    if (!button) return;

    const fullscreen = Boolean(
        document.fullscreenElement
    );

    if (!fullscreen) {

        galleryFullscreen = false;

    }

    button.innerHTML = fullscreen

        ? '<i class="fa-solid fa-compress"></i>'

        : '<i class="fa-solid fa-expand"></i>';

    button.title = fullscreen

        ? "Exit Full Screen"

        : "Full Screen";

    button.setAttribute(

        "aria-label",

        fullscreen
            ? "Exit fullscreen"
            : "Enter fullscreen"

    );

}


// ================= CREATE THUMBNAILS =================

function renderThumbnails() {

    const container = getElement(
        "lightbox-thumbnails"
    );

    if (!container) return;

    container.replaceChildren();

    const fragment = document.createDocumentFragment();

    currentImages.forEach(function (item, index) {

        const button = document.createElement("button");

        button.type = "button";

        button.className = "lightbox-thumbnail";

        button.setAttribute(
            "aria-label",
            `View ${item.title}`
        );

        const image = document.createElement("img");

        image.alt = item.title;

        image.loading = "lazy";

        loadGalleryImage(

            image,

            item,

            null,

            function () {

                button.innerHTML = `
                    <i class="fa-regular fa-image"
                        style="color:white"></i>
                `;

            }

        );

        button.appendChild(image);

        button.addEventListener("click", function () {

            currentIndex = index;

            updateLightboxImage();

        });

        fragment.appendChild(button);

    });

    container.appendChild(fragment);

}


// ================= ACTIVE THUMBNAIL =================

function updateActiveThumbnail() {

    const thumbnails = document.querySelectorAll(
        "#lightbox-thumbnails .lightbox-thumbnail"
    );

    thumbnails.forEach(function (thumbnail, index) {

        const selected = index === currentIndex;

        thumbnail.classList.toggle(
            "active",
            selected
        );

        if (selected) {

            thumbnail.setAttribute(
                "aria-current",
                "true"
            );

            thumbnail.scrollIntoView({

                behavior: prefersReducedMotion()
                    ? "auto"
                    : "smooth",

                block: "nearest",

                inline: "center"

            });

        } else {

            thumbnail.removeAttribute(
                "aria-current"
            );

        }

    });

}


// ================= KEYBOARD NAVIGATION =================

function handleKeyboard(event) {

    if (!lightbox?.open) return;

    if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
    ) {

        return;

    }

    switch (event.key) {

        case "ArrowRight":

            event.preventDefault();

            nextGalleryImage();

            break;


        case "ArrowLeft":

            event.preventDefault();

            previousGalleryImage();

            break;


        case "Escape":

            event.preventDefault();

            closeLightbox();

            break;


        case "+":

        case "=":

            event.preventDefault();

            if (!isZoomed) {

                toggleZoom();

            }

            break;


        case "-":

            event.preventDefault();

            resetZoom();

            break;


        case "f":

        case "F":

            if (document.fullscreenEnabled) {

                event.preventDefault();

                toggleFullscreen();

            }

            break;

    }

}


// ================= MOBILE SWIPE START =================

function handleTouchStart(event) {

    if (
        isZoomed ||
        event.touches.length !== 1
    ) {

        touchActive = false;

        return;

    }

    touchActive = true;

    touchStartX = event.touches[0].clientX;

    touchStartY = event.touches[0].clientY;

}


// ================= MOBILE TOUCH MOVE =================

function handleTouchMove(event) {

    if (
        !isZoomed ||
        event.touches.length !== 1
    ) {

        return;

    }

    if (event.cancelable) {

        event.preventDefault();

    }

    updateZoomPosition(

        event.touches[0].clientX,

        event.touches[0].clientY

    );

}


// ================= MOBILE SWIPE END =================

function handleTouchEnd(event) {

    if (
        !touchActive ||
        isZoomed ||
        !event.changedTouches.length
    ) {

        return;

    }

    touchActive = false;

    const touchEndX =
        event.changedTouches[0].clientX;

    const touchEndY =
        event.changedTouches[0].clientY;

    const distanceX = touchStartX - touchEndX;

    const distanceY = touchStartY - touchEndY;

    if (
        Math.abs(distanceX) < SWIPE_DISTANCE ||
        Math.abs(distanceX) < Math.abs(distanceY)
    ) {

        return;

    }

    if (distanceX > 0) {

        nextGalleryImage();

    } else {

        previousGalleryImage();

    }

}


// ================= LIGHTBOX EVENTS =================

function initLightboxEvents() {

    lightbox = getElement("gallery-lightbox");

    if (!lightbox) return;

    const closeButton = getElement("lightbox-close");

    const nextButton = getElement("lightbox-next");

    const previousButton = getElement("lightbox-prev");

    const zoomButton = getElement("lightbox-zoom");

    const fullscreenButton = getElement(
        "lightbox-fullscreen"
    );

    const image = getElement("lightbox-image");

    const wrapper = getElement(
        "lightbox-image-wrapper"
    );


    // Close Button

    closeButton?.addEventListener(
        "click",
        closeLightbox
    );


    // Next Image

    nextButton?.addEventListener(
        "click",
        nextGalleryImage
    );


    // Previous Image

    previousButton?.addEventListener(
        "click",
        previousGalleryImage
    );


    // Zoom Button

    zoomButton?.addEventListener(
        "click",
        toggleZoom
    );

    image?.addEventListener(
        "click",
        toggleZoom
    );


    // Mouse Zoom Position

    wrapper?.addEventListener(
        "mousemove",
        function (event) {

            updateZoomPosition(
                event.clientX,
                event.clientY
            );

        }
    );


    // Fullscreen Button

    if (fullscreenButton) {

        if (
            document.fullscreenEnabled &&
            document.documentElement.requestFullscreen
        ) {

            fullscreenButton.addEventListener(
                "click",
                toggleFullscreen
            );

            document.addEventListener(
                "fullscreenchange",
                updateFullscreenIcon
            );

        } else {

            fullscreenButton.hidden = true;

        }

    }


    // Close Dialog

    lightbox.addEventListener(
        "close",
        cleanupLightbox
    );

    lightbox.addEventListener(
        "cancel",
        function (event) {

            event.preventDefault();

            closeLightbox();

        }
    );


    // Outside Click

    lightbox.addEventListener(
        "click",
        function (event) {

            if (event.target === lightbox) {

                closeLightbox();

            }

        }
    );


    // Keyboard Controls

    document.addEventListener(
        "keydown",
        handleKeyboard
    );


    // Mobile Swipe Controls

    wrapper?.addEventListener(
        "touchstart",
        handleTouchStart,
        { passive: true }
    );

    wrapper?.addEventListener(
        "touchmove",
        handleTouchMove,
        { passive: false }
    );

    wrapper?.addEventListener(
        "touchend",
        handleTouchEnd,
        { passive: true }
    );

    wrapper?.addEventListener(
        "touchcancel",
        function () {

            touchActive = false;

        },
        { passive: true }
    );

}


// ================= URL FILTER =================

function loadDestinationFromURL() {

    const params = new URLSearchParams(
        window.location.search
    );

    const destination = params.get(
        "destination"
    );

    const validDestination = galleryImages.some(
        function (item) {

            return item.destination === destination;

        }
    );

    renderGallery(

        validDestination
            ? destination
            : "all"

    );

}


// ================= INITIALIZE GALLERY PAGE =================

export function initGalleryPage() {

    const container = getElement("gallery-grid");

    if (!container || galleryInitialized) {

        return;

    }

    galleryInitialized = true;


    // Check Gallery Feature

    if (!config.features.gallery) {

        container.textContent =
            "Gallery is currently unavailable.";

        updateText(
            "gallery-count",
            "Gallery unavailable"
        );

        const filters = getElement("gallery-filters");

        const toolbar = document.querySelector(
            ".gallery-toolbar"
        );

        if (filters) {

            filters.hidden = true;

        }

        if (toolbar) {

            toolbar.hidden = true;

        }

        return;

    }


    // Initialize Gallery Features

    initGalleryFilters();

    initGalleryViews();

    initLightboxEvents();

    loadDestinationFromURL();


    // Load More Button

    const loadMoreButton = getElement(
        "gallery-load-more"
    );

    loadMoreButton?.addEventListener(
        "click",
        loadMoreImages
    );


    // Open Image Preview

    container.addEventListener("click", function (event) {

        if (!(event.target instanceof Element)) {

            return;

        }

        const card = event.target.closest(
            "[data-gallery-index]"
        );

        if (!card) return;

        const index = Number(
            card.dataset.galleryIndex
        );

        openLightbox(index);

    });


    console.log("TravLife Gallery initialized successfully.");

}