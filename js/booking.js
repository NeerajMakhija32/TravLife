/* ========================================
   TRAVLIFE - BOOKING MANAGEMENT
   Developed by Neeraj Makhija
======================================== */

import { config, getWhatsAppLink } from "./config.js";

import {
    destinations,
    packages,
    categories,
    getPackageById,
    formatPrice
} from "./data.js";

import { saveEnquiry } from "./storage.js";
import { showToast } from "./wishlist.js";

const MAX_TRAVELLERS = Number(config.booking.maxTravellers) || 20;


// ================= TRAVEL DATE =================

export function getMinimumTravelDate() {

    const date = new Date();

    const advanceDays =
        Number(config.booking.advanceBookingDays) || 0;

    date.setDate(
        date.getDate() + Math.max(0, advanceDays)
    );

    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        date.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


export function isValidTravelDate(value) {

    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(value + "T00:00:00");

    if (Number.isNaN(date.getTime())) {
        return false;
    }

    const [year, month, day] = value.split("-").map(Number);

    return date.getFullYear() === year &&
        date.getMonth() + 1 === month &&
        date.getDate() === day &&
        value >= getMinimumTravelDate();

}


function formatTravelDate(value) {

    if (!isValidTravelDate(value)) {
        return "Not selected";
    }

    return new Date(value + "T00:00:00")
        .toLocaleDateString("en-IN", {

            day: "numeric",
            month: "long",
            year: "numeric"

        });

}


// ================= PRICE CALCULATION =================

export function calculateBookingPrice(
    price,
    adults = 1,
    children = 0
) {

    price = Number(price);
    adults = Number(adults);
    children = Number(children);

    if (
        !Number.isFinite(price) ||
        price < 0 ||
        !Number.isInteger(adults) ||
        adults < 1 ||
        !Number.isInteger(children) ||
        children < 0 ||
        adults + children > MAX_TRAVELLERS
    ) {

        return null;

    }

    const adultTotal = price * adults;

    // Estimated child fare: 50% of adult fare.

    const childPrice = price * 0.5;

    const childTotal = childPrice * children;

    return {

        adults,
        children,

        travellers: adults + children,

        adultPrice: price,
        childPrice,

        adultTotal,
        childTotal,

        total: adultTotal + childTotal

    };

}


// ================= FORM VALUES =================

function getFormValues(form) {

    const data = new FormData(form);

    const text = name =>
        String(data.get(name) ?? "").trim();

    function count(name, fallback) {

        const value = data.get(name);

        if (value === null) {
            return fallback;
        }

        return String(value).trim() === ""
            ? NaN
            : Number(value);

    }

    return {

        name: text("name"),

        phone: text("phone"),

        email: text("email"),

        city: text("city"),

        packageId: text("package"),

        travelDate: text("travelDate") || text("date"),

        adults: count("adults", 1),

        children: count("children", 0),

        destination: text("destination"),

        category: text("category"),

        duration: Number(text("duration")),



        hotelType: text("hotelType"),

        requirements: text("requirements") || text("message"),

        consent: data.has("consent")

    };

}


// ================= FORM VALIDATION =================

export function validateBookingDetails(details) {

    const errors = [];

    if (details.name.length < 2 || details.name.length > 100) {

        errors.push("Please enter your full name.");

    }

    const phone = details.phone.replace(/[\s-]/g, "");

    if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(phone)) {

        errors.push("Please enter a valid Indian mobile number.");

    }

    if (
        details.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)
    ) {

        errors.push("Please enter a valid email address.");

    }

    if (!isValidTravelDate(details.travelDate)) {

        errors.push("Please select a valid travel date.");

    }

    if (!Number.isInteger(details.adults) || details.adults < 1) {

        errors.push("At least one adult is required.");

    }

    if (!Number.isInteger(details.children) || details.children < 0) {

        errors.push("Please enter a valid number of children.");

    }

    if (details.adults + details.children > MAX_TRAVELLERS) {

        errors.push(
            `Maximum ${MAX_TRAVELLERS} travellers are allowed.`
        );

    }

    if (details.requirements.length > 1000) {

        errors.push("Special requirements must be under 1000 characters.");

    }

    if (!details.consent) {

        errors.push(
            "Please agree to share your details for this enquiry."
        );

    }

    return errors;

}


// ================= COMMON HELPERS =================

function updateText(id, value) {

    const element = document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}


function generateEnquiryReference() {

    const year = new Date().getFullYear();

    const random = Math.random()
        .toString(36)
        .slice(2, 10)
        .toUpperCase();

    return `TL-${year}-${random}`;

}


function findPackage(id) {

    if (!id) return null;

    return getPackageById(id) ||
        packages.find(
            item => String(item.id) === String(id)
        ) ||
        null;

}


function saveTripInfo(trip) {

    try {

        saveEnquiry(trip);

    } catch (error) {

        console.warn(
            "Unable to save trip information:",
            error
        );

    }

}


// ================= PACKAGE DROPDOWN =================

function populateBookingPackages(select) {

    select.replaceChildren(
        new Option("Select a tour package", "")
    );

    packages.forEach(tourPackage => {

        const label =
            `${tourPackage.name} - ${formatPrice(tourPackage.price)}`;

        select.appendChild(
            new Option(label, String(tourPackage.id))
        );

    });

}


// ================= PACKAGE PREVIEW =================

function renderBookingSummary(tourPackage) {

    const container = document.getElementById(
        "booking-package-preview"
    );

    if (!container) return;

    container.replaceChildren();

    if (!tourPackage) {

        const paragraph = document.createElement("p");

        paragraph.textContent =
            "Select a tour package to view its details.";

        container.appendChild(paragraph);

        updateText("booking-price", formatPrice(0));

        return;

    }

    const image = document.createElement("img");

    image.src = tourPackage.image;

    image.alt = tourPackage.name;

    image.addEventListener(
        "error",
        () => image.remove(),
        { once: true }
    );

    const title = document.createElement("h3");

    title.textContent = tourPackage.name;

    const description = document.createElement("p");

    description.textContent =
        `${tourPackage.destinationName} · ${tourPackage.duration}`;

    container.append(image, title, description);

    updateText(
        "booking-price",
        formatPrice(tourPackage.price)
    );

}


// ================= TRAVELLER LIMITS =================

function updateTravellerLimits(form) {

    const adults = form.elements.namedItem("adults");

    const children = form.elements.namedItem("children");

    if (!adults || !children) return;

    const adultCount = Number(adults.value);

    const childCount = Number(children.value);

    const validAdults =
        Number.isInteger(adultCount) && adultCount >= 1;

    const validChildren =
        Number.isInteger(childCount) && childCount >= 0;

    adults.max = Math.max(
        1,
        MAX_TRAVELLERS - (validChildren ? childCount : 0)
    );

    children.max = Math.max(
        0,
        MAX_TRAVELLERS - (validAdults ? adultCount : 1)
    );

}


// ================= LIVE BOOKING SUMMARY =================

function updateBookingPrice(form, tourPackage) {

    const details = getFormValues(form);

    updateText(

        "summary-adults",

        Number.isInteger(details.adults)
            ? details.adults
            : "—"

    );

    updateText(

        "summary-children",

        Number.isInteger(details.children)
            ? details.children
            : "—"

    );

    const price = calculateBookingPrice(

        tourPackage ? tourPackage.price : 0,

        details.adults,

        details.children

    );

    updateText(

        "booking-total",

        price
            ? formatPrice(price.total)
            : "Invalid selection"

    );

    return price;

}


// ================= WHATSAPP BOOKING MESSAGE =================

function createBookingMessage(
    details,
    tourPackage,
    price,
    reference
) {

    return [

        `Hello ${config.company.name}!`,

        "",

        "*TOUR BOOKING ENQUIRY*",

        `Reference: ${reference}`,

        "",

        `Package: ${tourPackage.name}`,

        `Destination: ${tourPackage.destinationName}`,

        `Duration: ${tourPackage.duration}`,

        `Travel Date: ${formatTravelDate(details.travelDate)}`,

        "",

        "*Traveller Details*",

        `Adults: ${details.adults}`,

        `Children: ${details.children}`,

        `Total Travellers: ${price.travellers}`,

        "",

        "*Customer Details*",

        `Name: ${details.name}`,

        `Mobile: ${details.phone}`,

        `Email: ${details.email || "Not provided"}`,

        `Departure City: ${details.city || "Not specified"}`,

        "",

        "*Estimated Price*",

        `Estimated Adult Fare: ${formatPrice(price.adultTotal)}`,

        `Estimated Child Fare: ${formatPrice(price.childTotal)}`,

        `Estimated Total: ${formatPrice(price.total)}`,

        "Child fare is estimated at 50% of the adult rate. Final fares and additional charges are subject to confirmation.",

        "",

        "*Special Requirements*",

        details.requirements || "None",

        "",

        "Please confirm availability, final pricing and booking terms.",

        "Thank you!"

    ].join("\n");

}


// ================= WHATSAPP LINK =================

function getEnquiryLink(message) {

    if (
        !config.features.whatsappBooking ||
        config.website?.demoMode
    ) {

        return null;

    }

    return getWhatsAppLink(message) || null;

}


function openWhatsAppEnquiry(message, trip) {

    const link = getEnquiryLink(message);

    if (!link) {

        showToast(
            "WhatsApp enquiries are currently disabled or not configured.",
            "error"
        );

        return false;

    }

    saveTripInfo(trip);

    window.location.assign(link);

    return true;

}


// ================= DEMO BOOKING PREVIEW =================

function showBookingPreview(message) {

    const status = document.getElementById("booking-status");

    if (!status) return;

    let preview = document.getElementById(
        "booking-message-preview"
    );

    if (!preview) {

        preview = document.createElement("pre");

        preview.id = "booking-message-preview";

        preview.style.cssText =
            "white-space:pre-wrap;overflow-wrap:anywhere;padding:15px;" +
            "background:#f5f3eb;border-radius:8px;font:inherit;font-size:13px;";

        status.after(preview);

    }

    preview.textContent = message;

    preview.hidden = false;

    status.textContent =
        "Demo preview only. No WhatsApp message was sent.";

}


// ================= INITIALIZE BOOKING PAGE =================

export function initBookingPage() {

    const form = document.getElementById("booking-form");

    if (!form || form.dataset.bookingInitialized) {
        return;
    }

    const packageSelect = document.getElementById(
        "booking-package"
    );

    const dateInput = document.getElementById(
        "booking-date"
    );

    const submit = document.getElementById(
        "booking-submit"
    );

    if (!packageSelect || !dateInput || !submit) {
        return;
    }

    form.dataset.bookingInitialized = "true";


    // Automatically update summary labels

    const totalLabel = document.querySelector(
        "#booking-summary .booking-total span"
    );

    const bookingNote = document.querySelector(
        "#booking-summary .booking-note"
    );

    if (totalLabel) {

        totalLabel.textContent = "Estimated Total";

    }

    if (bookingNote) {

        bookingNote.textContent =
            "Child fare is estimated at 50% of the adult rate. " +
            "Final fares, availability and any additional charges will be confirmed by the travel team. " +
            "This enquiry is not a confirmed reservation.";

    }


    populateBookingPackages(packageSelect);


    // Read Package ID from URL

    const params = new URLSearchParams(
        window.location.search
    );

    const initialPackage = findPackage(
        params.get("id")
    );

    if (initialPackage) {

        packageSelect.value = String(initialPackage.id);

    }


    // Set Minimum Date

    dateInput.min = getMinimumTravelDate();

    const selectedDate = params.get("date");

    if (isValidTravelDate(selectedDate)) {

        dateInput.value = selectedDate;

    }


    // Detect Demo Mode

    const demo = !getEnquiryLink("TravLife booking enquiry");

    if (demo) {

        submit.textContent = "Preview Enquiry (Demo)";

    }

    let lastPackageId;


    // Update Booking Interface

    function refresh() {

        const tourPackage = findPackage(packageSelect.value);

        if (lastPackageId !== packageSelect.value) {

            renderBookingSummary(tourPackage);

            lastPackageId = packageSelect.value;

        }

        updateTravellerLimits(form);

        const price = updateBookingPrice(form, tourPackage);

        const preview = document.getElementById(
            "booking-message-preview"
        );

        if (preview) {

            preview.hidden = true;

            preview.textContent = "";

        }

        submit.disabled = !tourPackage || !price;

        if (!tourPackage) {

            updateText(
                "booking-status",
                "Please select a tour package."
            );

        } else if (!price) {

            updateText(
                "booking-status",
                `At least 1 adult and maximum ${MAX_TRAVELLERS} travellers are allowed.`
            );

        } else {

            updateText(

                "booking-status",

                demo
                    ? "Demo mode: preview your enquiry without sending it."
                    : "Review your details before continuing to WhatsApp."

            );

        }

    }

    form.addEventListener("input", refresh);

    form.addEventListener("change", refresh);

    refresh();


    // ================= FORM SUBMISSION =================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.reportValidity()) {

            return;

        }

        const details = getFormValues(form);

        const tourPackage = findPackage(details.packageId);

        if (!tourPackage) {

            showToast(
                "Please select a valid tour package.",
                "error"
            );

            return;

        }

        const errors = validateBookingDetails(details);

        if (errors.length) {

            showToast(errors[0], "error");

            updateText("booking-status", errors[0]);

            return;

        }

        const price = calculateBookingPrice(

            tourPackage.price,

            details.adults,

            details.children

        );

        if (!price) {

            showToast(
                "Please check traveller selection.",
                "error"
            );

            return;

        }

        const reference = generateEnquiryReference();

        const message = createBookingMessage(

            details,

            tourPackage,

            price,

            reference

        );

        if (!getEnquiryLink(message)) {

            showBookingPreview(message);

            return;

        }


        // Save Only Non-Personal Trip Information

        openWhatsAppEnquiry(message, {

            packageId: tourPackage.id,

            destination: tourPackage.destination,

            category: tourPackage.category,

            travelDate: details.travelDate,

            travellers: price.travellers,

            estimatedPrice: price.total

        });

    });

}

export function initCustomTripPage() {
    // ================= ELEMENTS =================

    const get = id => document.getElementById(id);

    const form = get("trip-planner");
    if (!form || form.dataset.bookingInitialized) return;
    form.dataset.bookingInitialized = "true";

    const field = name =>
        form.elements.namedItem(name);

    const value = name =>
        field(name).value.trim();

    const selected = name => {

        return value(name)

            ? field(name).selectedOptions[0].textContent.trim()

            : "Not selected";

    };

    const status = get("custom-trip-status");

    const preview = get("trip-preview");

    const button = get("custom-trip-submit");

    const limit =
        Number(config.booking.maxTravellers) || 20;


    // ================= DESTINATIONS =================

    destinations.forEach(place => {

        field("destination").add(

            new Option(place.name, place.id)

        );

    });

    field("destination").add(

        new Option("Other Indian Destination", "other")

    );


    // ================= TRIP TYPES =================

    categories.forEach(type => {

        field("category").add(

            new Option(type.name, type.id)

        );

    });


    // ================= MINIMUM DATE =================

    field("travelDate").min = getMinimumTravelDate();


    // ================= DEMO MODE =================

    const demo =

        config.website?.demoMode ||

        !config.features.whatsappBooking ||

        !getWhatsAppLink("Custom trip enquiry");


    // ================= LIVE SUMMARY =================

    function refresh() {

        preview.hidden = true;

        preview.textContent = "";

        const adults = field("adults").valueAsNumber;

        const children = field("children").valueAsNumber;

        const days = field("duration").valueAsNumber;

        const date = value("travelDate");


        // Traveller Limits

        field("adults").max = Math.max(

            1,

            limit - (children || 0)

        );

        field("children").max = Math.max(

            0,

            limit - (adults || 1)

        );


        // Update Destination

        get("trip-place").textContent =
            selected("destination");


        // Update Trip Type

        get("trip-type").textContent =
            selected("category");


        // Update Hotel

        get("trip-hotel").textContent =
            selected("hotelType");


        // Update Travel Date

        get("trip-date").textContent = date

            ? new Date(date + "T00:00:00")
                .toLocaleDateString("en-IN")

            : "Not selected";


        // Update Total Travellers

        const valid =

            field("adults").validity.valid &&

            field("children").validity.valid;

        get("custom-traveller-total").textContent =

            valid

                ? adults + children

                : "Check count";


        // Update Duration

        get("custom-trip-duration").textContent =

            field("duration").validity.valid

                ? days + (days === 1 ? " Day" : " Days")

                : "Check duration";


        // Update Status

        status.textContent = demo

            ? "Preview only. No message will be sent."

            : "Review your enquiry in WhatsApp before sending.";

    }


    // ================= EVENT LISTENERS =================

    form.addEventListener("input", refresh);

    form.addEventListener("change", refresh);


    // ================= FORM SUBMISSION =================

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (!form.reportValidity()) {

            return;

        }


        // Customer Details

        const details = {

            name: value("name"),

            phone: value("phone"),

            email: value("email"),

            travelDate: value("travelDate"),

            adults: Number(value("adults")),

            children: Number(value("children")),

            requirements: value("requirements"),

            consent: field("consent").checked

        };


        // Form Validation

        const errors = validateBookingDetails(details);

        if (errors.length) {

            status.textContent = errors[0];

            return;

        }


        // Generate Enquiry Reference

        const reference = "TL-" + Date.now();


        // WhatsApp Message

        const message = [

            "Hello " + config.company.name + "!",

            "",

            "*CUSTOM TRIP ENQUIRY*",

            "",

            "Reference: " + reference,

            "",

            "*Trip Preferences*",

            "",

            "Destination: " + selected("destination"),

            "Trip Type: " + selected("category"),

            "Departure Date: " +
                get("trip-date").textContent,

            "Departure City: " +
                (value("city") || "Flexible"),

            "Duration: " +
                get("custom-trip-duration").textContent,

            "Hotel Preference: " +
                selected("hotelType"),

            "",

            "*Traveller Details*",

            "",

            "Adults: " + details.adults,

            "Children: " + details.children,

            "Total Travellers: " +
                (details.adults + details.children),

            "",

            "*Customer Details*",

            "",

            "Name: " + details.name,

            "Phone: " + details.phone,

            "Email: " + details.email,

            "",

            "*Additional Requirements*",

            details.requirements || "None",

            "",

            "Please share a personalized itinerary and quotation.",

            "",

            "Thank you!"

        ].join("\n");


        // Generate WhatsApp Link

        const link = demo

            ? null

            : getWhatsAppLink(message);


        // Demo Preview

        if (!link) {

            status.textContent =
                "Preview only. No message was sent.";

            preview.textContent = message;

            preview.hidden = false;

            preview.focus();

            return;

        }


        // Save Trip Information

        try {

            saveEnquiry({

                destination: value("destination"),

                category: value("category"),

                travelDate: details.travelDate,

                travellers:
                    details.adults + details.children

            });

        } catch (error) {

            console.warn(

                "Could not save trip summary.",

                error

            );

        }


        // Open WhatsApp

        window.location.assign(link);

    });


    // ================= INITIALIZATION =================

    button.textContent = demo

        ? "Preview Enquiry"

        : "Continue to WhatsApp";

    refresh();

    button.disabled = false;
}
