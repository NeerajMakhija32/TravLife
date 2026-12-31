/* ========================================
   TRAVLIFE - WEBSITE CONFIGURATION
   Developed by Neeraj Makhija
======================================== */


export const config = {

    // ================= COMPANY DETAILS =================

    company: {

        name: "TravLife",

        tagline: "Explore India. Create Memories.",

        description: "Discover incredible India with thoughtfully planned travel experiences.",

        phone: "+91 6377545998",

        whatsapp: "916377545998",

        email: "",

        address: "India",

        workingHours: "Monday - Saturday, 9 AM - 7 PM",

        establishedYear: null

    },


    // ================= SOCIAL MEDIA =================

    social: {

        instagram: "",

        facebook: "",

        youtube: "",

        linkedin: ""

    },


    // ================= WEBSITE SETTINGS =================

    website: {

        currency: "INR",

        locale: "en-IN",

        country: "India",

        featuredDestinationsLimit: 8,

        featuredPackagesLimit: 6,

        demoMode: false

    },


    // ================= BOOKING SETTINGS =================

    booking: {

        minTravellers: 1,

        maxTravellers: 20,

        advanceBookingDays: 1,

        onlinePayment: false,

        confirmationRequired: true

    },


    // ================= FEATURE SETTINGS =================

    features: {

        wishlist: true,

        customTrip: true,

        whatsappBooking: true,

        newsletter: false,

        gallery: true,

        testimonials: false,

        backToTop: true,

        animations: true

    },


    // ================= LOCAL STORAGE KEYS =================

    storage: {

        wishlist: "travlife_wishlist",

        enquiries: "travlife_enquiries",

        preferences: "travlife_preferences"

    },


    // ================= DEFAULT IMAGES =================

    images: {

        hero: "images/hero.jpg",

        aboutMain: "images/about-main.jpg",

        aboutSmall: "images/about-small.jpg",

        customTrip: "images/custom-trip.jpg",

        fallback: "images/hero.jpg"

    },


    // ================= DEVELOPER DETAILS =================

    developer: {

        name: "Neeraj Makhija",

        github: "https://github.com/NeerajMakhija32"

    }

};


// ================= WHATSAPP LINK =================

export function getWhatsAppLink(message = "") {

    if (!config.features.whatsappBooking) {

        return null;

    }

    const number = String(
        config.company.whatsapp || ""
    ).replace(/\D/g, "");

    if (!/^[1-9]\d{7,14}$/.test(number)) {

        return null;

    }

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

}


// ================= PHONE LINK =================

export function getPhoneLink() {

    const phone = String(
        config.company.phone || ""
    ).trim();

    if (!phone) {

        return null;

    }

    const formattedPhone = phone.replace(
        /[^\d+]/g,
        ""
    );

    if (!/^\+?[1-9]\d{7,14}$/.test(formattedPhone)) {

        return null;

    }

    return `tel:${formattedPhone}`;

}


// ================= EMAIL LINK =================

export function getEmailLink(
    subject = "",
    body = ""
) {

    const email = String(
        config.company.email || ""
    ).trim();

    if (!email) {

        return null;

    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        return null;

    }

    return `mailto:${email}?subject=${encodeURIComponent(
        subject
    )}&body=${encodeURIComponent(body)}`;

}


// ================= FEATURE CHECK =================

export function isFeatureEnabled(featureName) {

    return config.features[featureName] === true;

}