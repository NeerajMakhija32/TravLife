
/* ========================================
   TRAVLIFE - LOCAL STORAGE MANAGEMENT
   Developed by Neeraj Makhija
======================================== */

import { config } from "./config.js";


// ================= STORAGE KEYS =================

const WISHLIST_KEY = config.storage.wishlist;

const ENQUIRIES_KEY = config.storage.enquiries;

const PREFERENCES_KEY = config.storage.preferences;


// ================= GET STORAGE DATA =================

export function getStorage(key, defaultValue = null) {

    try {

        const data = localStorage.getItem(key);

        if (data === null) {
            return defaultValue;
        }

        return JSON.parse(data);

    } catch (error) {

        console.error("Storage read error:", error);

        return defaultValue;

    }

}


// ================= SAVE STORAGE DATA =================

export function setStorage(key, value) {

    try {

        localStorage.setItem(key, JSON.stringify(value));

        return true;

    } catch (error) {

        console.error("Storage save error:", error);

        return false;

    }

}


// ================= REMOVE STORAGE DATA =================

export function removeStorage(key) {

    try {

        localStorage.removeItem(key);

        return true;

    } catch (error) {

        console.error("Storage remove error:", error);

        return false;

    }

}


// ================= GET WISHLIST =================

export function getWishlist() {

    const wishlist = getStorage(WISHLIST_KEY, []);

    return Array.isArray(wishlist)
        ? wishlist.filter(item => typeof item === "string")
        : [];

}


// ================= ADD TO WISHLIST =================

export function addToWishlist(packageId) {

    if (typeof packageId !== "string" || !packageId.trim()) {
        return false;
    }

    const wishlist = getWishlist();

    if (wishlist.includes(packageId)) {
        return true;
    }

    wishlist.push(packageId);

    return setStorage(WISHLIST_KEY, wishlist);

}


// ================= REMOVE FROM WISHLIST =================

export function removeFromWishlist(packageId) {

    const wishlist = getWishlist();

    const updatedWishlist = wishlist.filter(function (id) {

        return id !== packageId;

    });

    return setStorage(WISHLIST_KEY, updatedWishlist);

}


// ================= CHECK WISHLIST =================

export function isInWishlist(packageId) {

    return getWishlist().includes(packageId);

}


// ================= TOGGLE WISHLIST =================

export function toggleWishlist(packageId) {

    if (isInWishlist(packageId)) {

        const success = removeFromWishlist(packageId);

        return {
            success: success,
            added: false,
            count: getWishlistCount()
        };

    }

    const success = addToWishlist(packageId);

    return {
        success: success,
        added: success,
        count: getWishlistCount()
    };

}


// ================= WISHLIST COUNT =================

export function getWishlistCount() {

    return getWishlist().length;

}


// ================= CLEAR WISHLIST =================

export function clearWishlist() {

    return removeStorage(WISHLIST_KEY);

}


// ================= UPDATE WISHLIST BADGE =================

export function updateWishlistCount() {

    const count = getWishlistCount();

    const badges = document.querySelectorAll(
        "#wishlist-count, [data-wishlist-count]"
    );

    badges.forEach(function (badge) {

        badge.textContent = count;

    });

    return count;

}


// ================= GET ENQUIRIES =================

export function getEnquiries() {

    const enquiries = getStorage(ENQUIRIES_KEY, []);

    return Array.isArray(enquiries) ? enquiries : [];

}


// ================= SAVE ENQUIRY =================

// Only non-personal trip information is saved.
// Customer names, phone numbers and emails are not stored.

export function saveEnquiry(enquiry) {

    if (!enquiry || typeof enquiry !== "object") {
        return null;
    }

    const enquiries = getEnquiries();

    const newEnquiry = {

        id: typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : `TL-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,

        packageId: enquiry.packageId || "",

        destination: enquiry.destination || "",

        category: enquiry.category || "",

        travelDate: enquiry.travelDate || "",

        travellers: Number(enquiry.travellers) || 1,

        estimatedPrice: Number(enquiry.estimatedPrice) || 0,

        createdAt: new Date().toISOString(),

        status: "draft"

    };

    enquiries.unshift(newEnquiry);

    // Keep only the latest 20 enquiry drafts.

    const success = setStorage(
        ENQUIRIES_KEY,
        enquiries.slice(0, 20)
    );

    return success ? newEnquiry : null;

}


// ================= GET SINGLE ENQUIRY =================

export function getEnquiryById(enquiryId) {

    return getEnquiries().find(function (enquiry) {

        return enquiry.id === enquiryId;

    });

}


// ================= DELETE ENQUIRY =================

export function deleteEnquiry(enquiryId) {

    const enquiries = getEnquiries().filter(function (enquiry) {

        return enquiry.id !== enquiryId;

    });

    return setStorage(ENQUIRIES_KEY, enquiries);

}


// ================= CLEAR ENQUIRIES =================

export function clearEnquiries() {

    return removeStorage(ENQUIRIES_KEY);

}


// ================= GET PREFERENCES =================

export function getPreferences() {

    const preferences = getStorage(PREFERENCES_KEY, {});

    if (
        !preferences ||
        typeof preferences !== "object" ||
        Array.isArray(preferences)
    ) {
        return {};
    }

    return preferences;

}


// ================= SAVE PREFERENCE =================

export function savePreference(key, value) {

    const preferences = getPreferences();

    preferences[key] = value;

    return setStorage(PREFERENCES_KEY, preferences);

}


// ================= GET SINGLE PREFERENCE =================

export function getPreference(key, defaultValue = null) {

    const preferences = getPreferences();

    return preferences[key] ?? defaultValue;

}


// ================= RESET PREFERENCES =================

export function clearPreferences() {

    return removeStorage(PREFERENCES_KEY);

}
