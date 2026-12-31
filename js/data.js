
/* ========================================
   TRAVLIFE - WEBSITE DATA
   Developed by Neeraj Makhija
======================================== */


// ================= DESTINATIONS =================

export const destinations = [

    {
        id: "kashmir",
        name: "Kashmir",
        location: "Jammu & Kashmir",
        image: "images/kashmir.jpg",
        tagline: "Paradise on Earth",
        description: "Snow-covered mountains, beautiful valleys and peaceful lakes.",
        bestTime: "March to October",
        featured: true
    },

    {
        id: "himachal",
        name: "Himachal Pradesh",
        location: "Himachal Pradesh",
        image: "images/himachal.jpg",
        tagline: "Escape to the Mountains",
        description: "Scenic hill stations, pine forests and mountain adventures.",
        bestTime: "March to June",
        featured: true
    },

    {
        id: "ladakh",
        name: "Leh Ladakh",
        location: "Ladakh",
        image: "images/ladakh.jpg",
        tagline: "Land of High Passes",
        description: "Beautiful mountain roads, blue lakes and ancient monasteries.",
        bestTime: "May to September",
        featured: true
    },

    {
        id: "rajasthan",
        name: "Rajasthan",
        location: "Rajasthan",
        image: "images/rajasthan.jpg",
        tagline: "Experience Royal India",
        description: "Royal palaces, historic forts, colourful markets and golden deserts.",
        bestTime: "October to March",
        featured: true
    },

    {
        id: "goa",
        name: "Goa",
        location: "Goa",
        image: "images/goa.jpg",
        tagline: "Sun, Sand and Serenity",
        description: "Beautiful beaches, Portuguese heritage and relaxing sunsets.",
        bestTime: "November to February",
        featured: true
    },

    {
        id: "kerala",
        name: "Kerala",
        location: "Kerala",
        image: "images/kerala.jpg",
        tagline: "God's Own Country",
        description: "Peaceful backwaters, tea gardens and tropical landscapes.",
        bestTime: "September to March",
        featured: true
    },

    {
        id: "uttarakhand",
        name: "Uttarakhand",
        location: "Uttarakhand",
        image: "images/uttarakhand.jpg",
        tagline: "Discover the Himalayas",
        description: "Sacred rivers, peaceful hill stations and Himalayan views.",
        bestTime: "March to June",
        featured: true
    },

    {
        id: "meghalaya",
        name: "Meghalaya",
        location: "Meghalaya",
        image: "images/meghalaya.jpg",
        tagline: "Abode of Clouds",
        description: "Living root bridges, waterfalls and beautiful green hills.",
        bestTime: "October to April",
        featured: true
    },

    {
        id: "andaman",
        name: "Andaman Islands",
        location: "Andaman & Nicobar Islands",
        image: "images/andaman.jpg",
        tagline: "Island Paradise",
        description: "Crystal-clear waters, tropical islands and white sandy beaches.",
        bestTime: "October to May",
        featured: false
    },

    {
        id: "varanasi",
        name: "Varanasi",
        location: "Uttar Pradesh",
        image: "images/varanasi.jpg",
        tagline: "The Spiritual Heart of India",
        description: "Ancient temples, sacred ghats and timeless traditions.",
        bestTime: "October to March",
        featured: false
    },

    {
        id: "spiti",
        name: "Spiti Valley",
        location: "Himachal Pradesh",
        image: "images/spiti.jpg",
        tagline: "Beyond the Ordinary",
        description: "Remote Himalayan villages, monasteries and dramatic landscapes.",
        bestTime: "June to September",
        featured: false
    },

    {
        id: "sikkim",
        name: "Sikkim",
        location: "Sikkim",
        image: "images/sikkim.jpg",
        tagline: "The Himalayan Jewel",
        description: "Mountain views, peaceful monasteries and beautiful valleys.",
        bestTime: "March to May",
        featured: false
    }

];


// ================= TRAVEL CATEGORIES =================

export const categories = [

    { id: "family", name: "Family Trips", icon: "fa-people-roof" },

    { id: "honeymoon", name: "Honeymoon", icon: "fa-heart" },

    { id: "adventure", name: "Adventure", icon: "fa-mountain-sun" },

    { id: "group", name: "Group Trips", icon: "fa-users" },

    { id: "spiritual", name: "Spiritual Tours", icon: "fa-om" },

    { id: "weekend", name: "Weekend Trips", icon: "fa-campground" },

    { id: "corporate", name: "Corporate Trips", icon: "fa-briefcase" },

    { id: "custom", name: "Custom Trips", icon: "fa-route" }

];


// ================= PACKAGE DATA =================

// All prices are demo prices per person.
// Actual availability and prices must be confirmed.

const packageList = [

    // KASHMIR

    {
        id: "kashmir-family",
        name: "Magical Kashmir Escape",
        destination: "kashmir",
        category: "family",
        price: 18999,
        days: 6,
        featured: true,
        badge: "Featured",
        itinerary: [
            "Arrival in Srinagar and hotel check-in",
            "Srinagar local sightseeing and Dal Lake",
            "Gulmarg sightseeing",
            "Pahalgam valley excursion",
            "Explore Srinagar and local markets",
            "Breakfast and departure"
        ]
    },

    {
        id: "kashmir-honeymoon",
        name: "Romantic Kashmir Retreat",
        destination: "kashmir",
        category: "honeymoon",
        price: 24999,
        days: 5,
        featured: true,
        badge: "Couple Escape",
        itinerary: [
            "Arrival in Srinagar",
            "Dal Lake and Mughal gardens",
            "Gulmarg excursion",
            "Pahalgam sightseeing",
            "Departure from Srinagar"
        ]
    },


    // HIMACHAL PRADESH

    {
        id: "himachal-family",
        name: "Shimla Manali Holiday",
        destination: "himachal",
        category: "family",
        price: 15999,
        days: 6,
        featured: true,
        badge: "Featured",
        itinerary: [
            "Arrival in Shimla",
            "Shimla and Kufri sightseeing",
            "Transfer to Manali",
            "Manali local sightseeing",
            "Solang Valley excursion",
            "Breakfast and departure"
        ]
    },

    {
        id: "himachal-adventure",
        name: "Manali Adventure Escape",
        destination: "himachal",
        category: "adventure",
        price: 11999,
        days: 4,
        featured: false,
        badge: "Adventure",
        itinerary: [
            "Arrival in Manali",
            "Solang Valley sightseeing",
            "Local trails and Old Manali",
            "Departure"
        ]
    },


    // LADAKH

    {
        id: "ladakh-adventure",
        name: "The Ultimate Ladakh Journey",
        destination: "ladakh",
        category: "adventure",
        price: 28999,
        days: 8,
        featured: true,
        badge: "Adventure",
        itinerary: [
            "Arrival in Leh and rest",
            "Acclimatization and light local sightseeing",
            "Leh monasteries and nearby attractions",
            "Transfer to Nubra Valley if conditions permit",
            "Nubra Valley sightseeing",
            "Pangong Lake excursion if accessible",
            "Return to Leh and rest",
            "Departure from Leh"
        ]
    },

    {
        id: "ladakh-group",
        name: "Ladakh Group Expedition",
        destination: "ladakh",
        category: "group",
        price: 25999,
        days: 7,
        featured: false,
        badge: "Group Tour",
        itinerary: [
            "Arrival in Leh and rest",
            "Acclimatization in Leh",
            "Local monasteries and sightseeing",
            "Transfer to Nubra Valley",
            "Nubra Valley sightseeing",
            "Return to Leh",
            "Departure"
        ]
    },


    // RAJASTHAN

    {
        id: "rajasthan-family",
        name: "Royal Rajasthan Experience",
        destination: "rajasthan",
        category: "family",
        price: 17999,
        days: 7,
        featured: true,
        badge: "Heritage",
        itinerary: [
            "Arrival in Jaipur",
            "Jaipur forts and palaces",
            "Transfer to Jodhpur",
            "Mehrangarh Fort and local markets",
            "Transfer to Udaipur",
            "Udaipur lakes and City Palace",
            "Departure"
        ]
    },

    {
        id: "rajasthan-weekend",
        name: "Jaipur Royal Weekend",
        destination: "rajasthan",
        category: "weekend",
        price: 5999,
        days: 3,
        featured: false,
        badge: "Weekend",
        itinerary: [
            "Arrival and Jaipur local markets",
            "Amber Fort, City Palace and Patrika Gate",
            "Breakfast and departure"
        ]
    },


    // GOA

    {
        id: "goa-honeymoon",
        name: "Romantic Goa Getaway",
        destination: "goa",
        category: "honeymoon",
        price: 16999,
        days: 5,
        featured: true,
        badge: "Couple Escape",
        itinerary: [
            "Arrival in Goa",
            "North Goa beaches",
            "South Goa sightseeing",
            "Leisure day and sunset views",
            "Departure"
        ]
    },

    {
        id: "goa-corporate",
        name: "Goa Corporate Retreat",
        destination: "goa",
        category: "corporate",
        price: 14999,
        days: 4,
        featured: false,
        badge: "Corporate",
        itinerary: [
            "Arrival and group welcome",
            "Team meeting and beach leisure",
            "Group sightseeing and activities",
            "Departure"
        ]
    },


    // KERALA

    {
        id: "kerala-honeymoon",
        name: "Romantic Kerala Retreat",
        destination: "kerala",
        category: "honeymoon",
        price: 22999,
        days: 6,
        featured: true,
        badge: "Nature Escape",
        itinerary: [
            "Arrival in Kochi and transfer to Munnar",
            "Munnar tea gardens and sightseeing",
            "Transfer to Thekkady",
            "Thekkady local sightseeing",
            "Alleppey backwater experience",
            "Return to Kochi and departure"
        ]
    },

    {
        id: "kerala-family",
        name: "Kerala Nature and Backwaters",
        destination: "kerala",
        category: "family",
        price: 19999,
        days: 5,
        featured: false,
        badge: "Family Holiday",
        itinerary: [
            "Arrival in Kochi",
            "Transfer to Munnar",
            "Munnar local sightseeing",
            "Alleppey backwaters",
            "Departure from Kochi"
        ]
    },


    // UTTARAKHAND

    {
        id: "uttarakhand-spiritual",
        name: "Haridwar Rishikesh Retreat",
        destination: "uttarakhand",
        category: "spiritual",
        price: 7999,
        days: 4,
        featured: true,
        badge: "Spiritual",
        itinerary: [
            "Arrival in Haridwar",
            "Haridwar temples and Ganga Aarti",
            "Rishikesh sightseeing",
            "Breakfast and departure"
        ]
    },

    {
        id: "uttarakhand-adventure",
        name: "Rishikesh Adventure Weekend",
        destination: "uttarakhand",
        category: "adventure",
        price: 6999,
        days: 3,
        featured: false,
        badge: "Adventure",
        itinerary: [
            "Arrival in Rishikesh",
            "Guided adventure activities subject to conditions",
            "Local sightseeing and departure"
        ]
    },


    // MEGHALAYA

    {
        id: "meghalaya-group",
        name: "Meghalaya Cloud Escape",
        destination: "meghalaya",
        category: "group",
        price: 21999,
        days: 6,
        featured: true,
        badge: "Nature Escape",
        itinerary: [
            "Arrival in Guwahati and transfer to Shillong",
            "Shillong local sightseeing",
            "Cherrapunji waterfalls",
            "Mawlynnong village",
            "Dawki excursion",
            "Return to Guwahati and departure"
        ]
    },

    {
        id: "meghalaya-adventure",
        name: "Meghalaya Explorer",
        destination: "meghalaya",
        category: "adventure",
        price: 24999,
        days: 7,
        featured: false,
        badge: "Adventure",
        itinerary: [
            "Arrival and transfer to Shillong",
            "Shillong sightseeing",
            "Cherrapunji excursion",
            "Guided living root bridge trek",
            "Mawlynnong village",
            "Dawki and return to Shillong",
            "Departure"
        ]
    },


    // ANDAMAN

    {
        id: "andaman-honeymoon",
        name: "Andaman Island Romance",
        destination: "andaman",
        category: "honeymoon",
        price: 32999,
        days: 6,
        featured: true,
        badge: "Island Escape",
        itinerary: [
            "Arrival in Port Blair",
            "Transfer to Swaraj Dweep",
            "Radhanagar Beach",
            "Transfer to Shaheed Dweep",
            "Return to Port Blair",
            "Departure"
        ]
    },

    {
        id: "andaman-family",
        name: "Andaman Family Paradise",
        destination: "andaman",
        category: "family",
        price: 27999,
        days: 5,
        featured: false,
        badge: "Family Holiday",
        itinerary: [
            "Arrival in Port Blair",
            "Cellular Jail and local sightseeing",
            "Transfer to Swaraj Dweep",
            "Beach leisure and return to Port Blair",
            "Departure"
        ]
    },


    // VARANASI

    {
        id: "varanasi-spiritual",
        name: "Sacred Varanasi Journey",
        destination: "varanasi",
        category: "spiritual",
        price: 6999,
        days: 3,
        featured: true,
        badge: "Spiritual",
        itinerary: [
            "Arrival and evening Ganga Aarti",
            "Temple visits and Varanasi ghats",
            "Sarnath sightseeing and departure"
        ]
    },

    {
        id: "varanasi-group",
        name: "Varanasi Spiritual Group Tour",
        destination: "varanasi",
        category: "group",
        price: 9999,
        days: 4,
        featured: false,
        badge: "Group Tour",
        itinerary: [
            "Arrival in Varanasi",
            "Temple visits and local sightseeing",
            "Sarnath and cultural experiences",
            "Departure"
        ]
    },


    // SPITI VALLEY

    {
        id: "spiti-adventure",
        name: "Spiti Himalayan Expedition",
        destination: "spiti",
        category: "adventure",
        price: 29999,
        days: 10,
        featured: true,
        badge: "Adventure",
        itinerary: [
            "Arrival in Shimla",
            "Transfer to Narkanda",
            "Transfer to Sangla",
            "Explore Kalpa",
            "Transfer to Nako",
            "Transfer to Tabo",
            "Transfer to Kaza and rest",
            "Kaza local sightseeing if acclimatized",
            "Transfer to a planned overnight stop",
            "Departure from the agreed drop-off point"
        ]
    },

    {
        id: "spiti-group",
        name: "Spiti Valley Group Escape",
        destination: "spiti",
        category: "group",
        price: 27999,
        days: 9,
        featured: false,
        badge: "Group Tour",
        itinerary: [
            "Arrival in Shimla",
            "Transfer to Narkanda",
            "Transfer to Kalpa",
            "Transfer to Nako",
            "Transfer to Tabo",
            "Transfer to Kaza and rest",
            "Local sightseeing if conditions permit",
            "Return journey with overnight stop",
            "Departure from agreed drop-off point"
        ]
    },


    // SIKKIM

    {
        id: "sikkim-family",
        name: "Beautiful Sikkim Holiday",
        destination: "sikkim",
        category: "family",
        price: 18999,
        days: 5,
        featured: true,
        badge: "Mountain Escape",
        itinerary: [
            "Arrival and transfer to Gangtok",
            "Gangtok local sightseeing",
            "Tsomgo Lake excursion subject to permits",
            "Monasteries and local markets",
            "Departure"
        ]
    },

    {
        id: "sikkim-honeymoon",
        name: "Romantic Sikkim Escape",
        destination: "sikkim",
        category: "honeymoon",
        price: 23999,
        days: 6,
        featured: false,
        badge: "Couple Escape",
        itinerary: [
            "Arrival in Gangtok",
            "Gangtok sightseeing",
            "Tsomgo Lake excursion subject to permits",
            "Transfer to Pelling",
            "Pelling local sightseeing",
            "Departure"
        ]
    }

];


// ================= PACKAGE INCLUSIONS =================

const commonInclusions = [
    "Hotel accommodation",
    "Daily breakfast",
    "Scheduled local transportation",
    "Sightseeing as per itinerary",
    "Travel assistance"
];

const commonExclusions = [
    "Flights and train tickets",
    "Personal expenses",
    "Lunch and dinner unless specified",
    "Entry tickets and optional activities",
    "Travel insurance",
    "Applicable taxes unless specified"
];


// ================= PREPARE PACKAGE DATA =================

export const packages = packageList.map(function (item) {

    const destination = destinations.find(function (place) {
        return place.id === item.destination;
    });

    const category = categories.find(function (type) {
        return type.id === item.category;
    });

    return {

        ...item,

        location: destination.location,

        destinationName: destination.name,

        categoryName: category.name,

        image: destination.image,

        duration: `${item.days} Days / ${item.days - 1} Nights`,

        nights: item.days - 1,

        description: `Explore ${destination.name} with a thoughtfully planned ${item.days}-day travel experience.`,

        inclusions: [...commonInclusions],

        exclusions: [...commonExclusions],

        itinerary: item.itinerary.map(function (activity, index) {

            return {
                day: index + 1,
                title: activity
            };

        }),

        priceType: "per person",

        isDemo: true

    };

});


// ================= GALLERY DATA =================

export const gallery = destinations.map(function (destination) {

    return {
        id: destination.id,
        title: destination.name,
        image: destination.image,
        location: destination.location,
        category: destination.id
    };

});


// ================= TESTIMONIALS =================

// Only verified customer reviews should be added here.

export const testimonials = [];


// ================= HELPER FUNCTIONS =================


// Find a destination using its ID

export function getDestinationById(id) {

    return destinations.find(function (destination) {
        return destination.id === id;
    });

}


// Find a package using its ID

export function getPackageById(id) {

    return packages.find(function (tourPackage) {
        return tourPackage.id === id;
    });

}


// Get featured destinations

export function getFeaturedDestinations() {

    return destinations.filter(function (destination) {
        return destination.featured;
    });

}


// Get featured packages

export function getFeaturedPackages() {

    return packages.filter(function (tourPackage) {
        return tourPackage.featured;
    });

}


// Get packages for a particular destination

export function getPackagesByDestination(destinationId) {

    return packages.filter(function (tourPackage) {
        return tourPackage.destination === destinationId;
    });

}


// Get packages for a particular category

export function getPackagesByCategory(categoryId) {

    return packages.filter(function (tourPackage) {
        return tourPackage.category === categoryId;
    });

}


// Format prices in Indian Rupees

export function formatPrice(price) {

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: Number.isInteger(Number(price)) ? 0 : 2,
        maximumFractionDigits: 2
    }).format(price);

}
