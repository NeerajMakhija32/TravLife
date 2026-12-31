/* ========================================
   TRAVLIFE - CONTACT MANAGEMENT
   Developed by Neeraj Makhija
======================================== */

import {
    config,
    getWhatsAppLink,
    getPhoneLink,
    getEmailLink
} from "./config.js";

import { destinations } from "./data.js";

import { showToast } from "./wishlist.js";


// ================= CONTACT SETTINGS =================

const MAX_MESSAGE_LENGTH = 1000;

const MIN_MESSAGE_LENGTH = 10;

let contactInitialized = false;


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


// ================= CONTACT INFORMATION =================

function initContactInformation() {

    const company = config.company;


    // Phone Number

    const phoneLink = getPhoneLink();

    const phoneElements = document.querySelectorAll(
        ".contact-info-card .company-phone"
    );

    phoneElements.forEach(function (element) {

        if (phoneLink) {

            element.href = phoneLink;

            element.textContent = company.phone;

        } else {

            element.removeAttribute("href");

            element.textContent =
                "Phone number unavailable";

        }

    });


    // WhatsApp Contact

    const whatsappButton = getElement(
        "contact-whatsapp"
    );

    if (whatsappButton) {

        const message =
            `Hello ${company.name}!\n\n` +
            "I would like to know more about your " +
            "tour packages and travel services.";

        const link = getWhatsAppLink(message);

        if (
            config.features.whatsappBooking &&
            link &&
            !config.website.demoMode
        ) {

            whatsappButton.href = link;

            whatsappButton.target = "_blank";

            whatsappButton.rel = "noopener noreferrer";

        } else {

            whatsappButton.removeAttribute("href");

            whatsappButton.textContent =
                "WhatsApp unavailable";

        }

    }


    // Working Hours

    updateText(

        "contact-working-hours",

        company.workingHours || "Contact us for availability"

    );


    // Email Card

    const emailCard = getElement(
        "contact-email-card"
    );

    const emailLink = getEmailLink(
        "TravLife Travel Enquiry"
    );

    if (emailCard) {

        emailCard.hidden = !emailLink;

        const emailElement = emailCard.querySelector(
            ".company-email"
        );

        if (emailElement && emailLink) {

            emailElement.href = emailLink;

            emailElement.textContent = company.email;

        }

    }


    // Hide empty email information

    if (!company.email) {

        document.querySelectorAll(
            ".top-contact .company-email"
        ).forEach(function (element) {

            element.style.display = "none";

        });

        document.querySelectorAll(
            ".footer-contact .company-email"
        ).forEach(function (element) {

            const parent = element.closest(
                ".contact-item"
            );

            if (parent) {

                parent.style.display = "none";

            }

        });

    }

}


// ================= DESTINATION DROPDOWN =================

function populateDestinations() {

    const select = getElement(
        "contact-destination"
    );

    if (!select) return;

    select.replaceChildren(

        new Option(
            "Select a destination",
            ""
        )

    );

    destinations.forEach(function (destination) {

        const option = document.createElement("option");

        option.value = String(destination.id);

        option.textContent = destination.name;

        select.appendChild(option);

    });


    // Other Destination

    select.appendChild(

        new Option(
            "Other Indian Destination",
            "other"
        )

    );


    // Not Decided

    select.appendChild(

        new Option(
            "Not Decided Yet",
            "undecided"
        )

    );


    // Read Destination From URL

    const params = new URLSearchParams(
        window.location.search
    );

    const destination = params.get("destination");

    if (
        destination &&
        Array.from(select.options).some(

            option => option.value === destination

        )
    ) {

        select.value = destination;

    }

}


// ================= CHARACTER COUNTER =================

function initCharacterCounter() {

    const message = getElement("contact-message");

    const count = getElement("message-count");

    if (!message || !count) return;

    const counter = count.closest(
        ".contact-character-count"
    );

    function updateCounter() {

        const length = message.value.length;

        count.textContent = length;

        if (counter) {

            counter.classList.toggle(

                "warning",

                length >= MAX_MESSAGE_LENGTH * 0.9

            );

        }

    }

    message.addEventListener(
        "input",
        updateCounter
    );

    updateCounter();

}


// ================= GET FORM VALUES =================

function getContactDetails(form) {

    const formData = new FormData(form);

    function getValue(name) {

        return String(
            formData.get(name) || ""
        ).trim();

    }

    return {

        name: getValue("name"),

        phone: getValue("phone"),

        email: getValue("email"),

        subject: getValue("subject"),

        destination: getValue("destination"),

        message: getValue("message"),

        consent: formData.has("consent")

    };

}


// ================= SHOW FIELD ERROR =================

function showFieldError(input, message) {

    if (!input) return;

    const group = input.closest(".form-group");

    if (!group) return;

    input.classList.add("input-error");

    input.classList.remove("input-success");

    input.setAttribute("aria-invalid", "true");

    let error = group.querySelector(
        ".contact-field-error"
    );

    if (!error) {

        error = document.createElement("small");

        error.className = "contact-field-error";

        error.id = `${input.id}-error`;

        group.appendChild(error);

    }

    error.textContent = message;

    input.setAttribute(
        "aria-describedby",
        error.id
    );

}


// ================= CLEAR FIELD ERROR =================

function clearFieldError(input) {

    if (!input) return;

    const group = input.closest(".form-group");

    input.classList.remove("input-error");

    input.removeAttribute("aria-invalid");

    input.removeAttribute("aria-describedby");

    if (!group) return;

    const error = group.querySelector(
        ".contact-field-error"
    );

    if (error) {

        error.remove();

    }

}


// ================= FIELD SUCCESS =================

function showFieldSuccess(input) {

    clearFieldError(input);

    if (input.type !== "checkbox") {

        input.classList.add("input-success");

    }

}


// ================= VALIDATE INDIVIDUAL FIELD =================

function validateField(input) {

    if (!input) return true;

    const value = input.value.trim();

    let error = "";

    switch (input.name) {


        // Full Name

        case "name":

            if (!value) {

                error = "Please enter your full name.";

            } else if (
                value.length < 2 ||
                value.length > 100
            ) {

                error =
                    "Name must contain 2 to 100 characters.";

            } else if (
                !/^[\p{L}\p{M} .'-]+$/u.test(value) ||
                !/\p{L}/u.test(value)
            ) {

                error =
                    "Please enter a valid name.";

            }

            break;


        // Mobile Number

        case "phone":

            const phone = value.replace(
                /[\s()-]/g,
                ""
            );

            if (!phone) {

                error =
                    "Please enter your mobile number.";

            } else if (
                !/^(?:\+91|91)?[6-9]\d{9}$/.test(phone)
            ) {

                error =
                    "Please enter a valid Indian mobile number.";

            }

            break;


        // Email Address

        case "email":

            if (
                value &&
                (
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
                    input.validity.typeMismatch ||
                    value.length > 150
                )
            ) {

                error =
                    "Please enter a valid email address.";

            }

            break;


        // Enquiry Type

        case "subject":

            if (!value) {

                error =
                    "Please select an enquiry type.";

            }

            break;


        // Destination

        case "destination":

            if (
                value &&
                value !== "other" &&
                value !== "undecided" &&
                !destinations.some(

                    item => String(item.id) === value

                )
            ) {

                error =
                    "Please select a valid destination.";

            }

            break;


        // Message

        case "message":

            if (!value) {

                error =
                    "Please enter your message.";

            } else if (
                value.length < MIN_MESSAGE_LENGTH
            ) {

                error =
                    "Message must contain at least 10 characters.";

            } else if (
                value.length > MAX_MESSAGE_LENGTH
            ) {

                error =
                    "Message cannot exceed 1000 characters.";

            }

            break;


        // Consent

        case "consent":

            if (!input.checked) {

                error =
                    "Please agree before continuing.";

            }

            break;

    }

    if (error) {

        showFieldError(input, error);

        return false;

    }

    if (value || input.checked) {

        showFieldSuccess(input);

    } else {

        clearFieldError(input);

        input.classList.remove("input-success");

    }

    return true;

}


// ================= VALIDATE COMPLETE FORM =================

function validateContactForm(form) {

    const fields = form.querySelectorAll(
        "input, select, textarea"
    );

    let isValid = true;

    let firstInvalidField = null;

    fields.forEach(function (field) {

        const valid = validateField(field);

        if (!valid) {

            isValid = false;

            if (!firstInvalidField) {

                firstInvalidField = field;

            }

        }

    });

    if (firstInvalidField) {

        firstInvalidField.focus();

    }

    return isValid;

}


// ================= LIVE FORM VALIDATION =================

function initLiveValidation(form) {

    const fields = form.querySelectorAll(
        "input, select, textarea"
    );

    fields.forEach(function (field) {

        field.addEventListener("blur", function () {

            validateField(field);

        });

        field.addEventListener("input", function () {

            if (
                field.classList.contains("input-error") ||
                field.classList.contains("input-success")
            ) {

                validateField(field);

            }

        });

        if (
            field.tagName === "SELECT" ||
            field.type === "checkbox"
        ) {

            field.addEventListener(
                "change",
                function () {

                    validateField(field);

                }
            );

        }

    });

}


// ================= GET DESTINATION NAME =================

function getDestinationName(destinationId) {

    if (!destinationId) {

        return "Not specified";

    }

    if (destinationId === "other") {

        return "Other Indian Destination";

    }

    if (destinationId === "undecided") {

        return "Not Decided Yet";

    }

    const destination = destinations.find(
        function (item) {

            return String(item.id) === destinationId;

        }
    );

    return destination?.name || "Not specified";

}


// ================= ENQUIRY REFERENCE =================

function generateContactReference() {

    const year = new Date().getFullYear();

    const random = Math.random()
        .toString(36)
        .slice(2, 10)
        .toUpperCase();

    return `TL-ENQ-${year}-${random}`;

}


// ================= CREATE WHATSAPP MESSAGE =================

function createContactMessage(details) {

    const reference = generateContactReference();

    const destination = getDestinationName(
        details.destination
    );

    const date = new Date().toLocaleDateString(

        "en-IN",

        {

            day: "numeric",

            month: "long",

            year: "numeric"

        }

    );

    return [

        `Hello ${config.company.name}!`,

        "",

        "I would like to enquire about your travel services.",

        "",

        "*TRAVEL ENQUIRY*",

        "",

        `Reference: ${reference}`,

        `Date: ${date}`,

        "",

        "*Customer Details*",

        "",

        `Name: ${details.name}`,

        `Mobile: ${details.phone}`,

        `Email: ${details.email || "Not provided"}`,

        "",

        "*Travel Preferences*",

        "",

        `Enquiry Type: ${details.subject}`,

        `Destination: ${destination}`,

        "",

        "*Message*",

        "",

        details.message,

        "",

        "Please share the relevant details and availability.",

        "",

        "Thank you!"

    ].join("\n");

}


// ================= FORM STATUS =================

function updateContactStatus(
    message,
    type = ""
) {

    const status = getElement("contact-status");

    if (!status) return;

    status.textContent = message;

    status.classList.remove(
        "success",
        "error"
    );

    if (type) {

        status.classList.add(type);

    }

}


// ================= SUBMIT BUTTON STATE =================

function setButtonLoading(loading) {

    const button = getElement("contact-submit");

    if (!button) return;

    button.disabled = loading;

    button.setAttribute(
        "aria-busy",
        String(loading)
    );

    if (loading) {

        button.innerHTML = `

            <i class="fa-solid fa-spinner fa-spin"></i>

            Preparing Enquiry...

        `;

    } else {

        button.innerHTML = `

            <i class="fa-brands fa-whatsapp"></i>

            Continue to WhatsApp

            <i class="fa-solid fa-arrow-right"></i>

        `;

    }

}


// ================= CONTACT FORM SUBMISSION =================

function initContactForm() {

    const form = getElement("contact-form");

    const submitButton = getElement(
        "contact-submit"
    );

    if (!form || !submitButton) return;


    // Use Custom Validation

    form.noValidate = true;


    // Check WhatsApp Availability

    const whatsappAvailable =

        config.features.whatsappBooking &&

        !config.website.demoMode &&

        Boolean(getWhatsAppLink("Travel enquiry"));


    submitButton.disabled = !whatsappAvailable;


    if (!whatsappAvailable) {

        updateContactStatus(

            "WhatsApp enquiries are currently unavailable.",

            "error"

        );

    }


    // Initialize Validation

    initLiveValidation(form);


    // Clear Old Status

    form.addEventListener("input", function () {

        if (whatsappAvailable) {

            updateContactStatus("");

        }

    });


    // Handle Form Submission

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!whatsappAvailable || submitButton.disabled) {

            return;

        }


        // Validate All Fields

        if (!validateContactForm(form)) {

            updateContactStatus(

                "Please correct the highlighted fields.",

                "error"

            );

            showToast(

                "Please check your enquiry details.",

                "error"

            );

            return;

        }


        // Get Customer Details

        const details = getContactDetails(form);


        // Prepare Message

        const message = createContactMessage(
            details
        );


        // Generate WhatsApp Link

        const link = getWhatsAppLink(message);

        if (!link) {

            updateContactStatus(

                "WhatsApp is currently unavailable.",

                "error"

            );

            showToast(

                "Unable to open WhatsApp.",

                "error"

            );

            return;

        }


        // Update Button

        setButtonLoading(true);

        updateContactStatus(

            "Opening WhatsApp. Review your message before sending.",

            "success"

        );


        // Open WhatsApp

        try {

            window.location.assign(link);

        } catch (error) {

            setButtonLoading(false);

            updateContactStatus(

                "Unable to open WhatsApp. Please try again.",

                "error"

            );

        }


        // Restore Button

        setTimeout(function () {

            setButtonLoading(false);

        }, 2000);

    });


    // Restore Form After Returning From WhatsApp

    window.addEventListener("pageshow", function () {

        if (whatsappAvailable) {

            setButtonLoading(false);

            updateContactStatus("");

        }

    });

}


// ================= FAQ ACCORDION =================

function initContactFAQ() {

    const questions = document.querySelectorAll(
        ".contact-faq-item"
    );

    if (!questions.length) return;

    questions.forEach(function (question) {

        question.addEventListener(
            "toggle",
            function () {

                if (!question.open) return;

                questions.forEach(function (otherQuestion) {

                    if (otherQuestion !== question) {

                        otherQuestion.open = false;

                    }

                });

            }
        );

    });

}


// ================= IMAGE FALLBACK =================

function initContactImage() {

    const image = document.querySelector(
        ".contact-feature-image img"
    );

    if (!image) return;

    function loadFallback() {

        if (image.dataset.fallbackUsed) {

            image.style.display = "none";

            return;

        }

        image.dataset.fallbackUsed = "true";

        const fallback = config.images?.fallback;

        if (fallback) {

            image.src = fallback;

        } else {

            image.style.display = "none";

        }

    }

    image.addEventListener(
        "error",
        loadFallback
    );

    if (
        image.complete &&
        image.naturalWidth === 0
    ) {

        loadFallback();

    }

}


// ================= INITIALIZE CONTACT PAGE =================

export function initContactPage() {

    const form = getElement("contact-form");

    if (!form || contactInitialized) {

        return;

    }

    contactInitialized = true;

    initContactInformation();

    populateDestinations();

    initCharacterCounter();

    initContactForm();

    initContactFAQ();

    initContactImage();

    console.log(
        "TravLife Contact Page initialized successfully."
    );

}


// ================= START CONTACT PAGE =================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initContactPage
    );

} else {

    initContactPage();

}