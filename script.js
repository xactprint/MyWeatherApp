// =====================================
// 1. API CONFIGURATION
// =====================================

const API_KEY = "86067b3fb082449acc429ee1589c5f59";

const API_URL = "https://api.apilayer.net/weatherstack/current";


// =====================================
// 2. TRANSLATIONS
// =====================================

const translations = {

    ar: {
        title: "تطبيقي للطقس — حالة الطقس حول العالم",
        brand: "تطبيقي للطقس",
        headline: 'الطقس، <span class="grad">بكل وضوح</span>.',
        subtitle: "اكتشف حالة الطقس حول العالم — مباشرة، بدقة، وفي لمحة.",
        placeholder: "ابحث عن أي مدينة في العالم…",
        search: "بحث",
        loading: "جارٍ تحميل بيانات الطقس…",
        live: "مباشر",
        eyebrow: "درجة الحرارة الحالية",
        feelslike: "الإحساس {v}",
        localtime: "التوقيت المحلي: {v}",
        humidity: "الرطوبة",
        wind: "سرعة الرياح",
        pressure: "الضغط الجوي",
        visibility: "مدى الرؤية",
        sunrise: "الشروق",
        sunset: "الغروب",
        observation: "وقت الرصد:",
        errorEmpty: "يرجى إدخال اسم مدينة.",
        errorGeneric: "تعذر استرداد بيانات الطقس.",
        footer: "تطبيقي للطقس · JavaScript Fetch API · Bennamane Mourad",
        cityAlgiers: "الجزائر",
        cityParis: "باريس",
        cityLondon: "لندن",
        cityNewYork: "نيويورك",
        cityTokyo: "طوكيو",
        cityDubai: "دبي"
    },

    en: {
        title: "My Weather App — Weather around the world",
        brand: "My Weather App",
        headline: 'Weather, <span class="grad">beautifully</span> clear.',
        subtitle: "Discover the weather around the world — live, precise and at a glance.",
        placeholder: "Search any city in the world…",
        search: "Search",
        loading: "Loading weather data…",
        live: "Live",
        eyebrow: "Current temperature",
        feelslike: "Feels like {v}",
        localtime: "Local time: {v}",
        humidity: "Humidity",
        wind: "Wind Speed",
        pressure: "Pressure",
        visibility: "Visibility",
        sunrise: "Sunrise",
        sunset: "Sunset",
        observation: "Observation time:",
        errorEmpty: "Please enter a city name.",
        errorGeneric: "Unable to retrieve weather data.",
        footer: "My Weather App · JavaScript Fetch API · Bennamane Mourad",
        cityAlgiers: "Algiers",
        cityParis: "Paris",
        cityLondon: "London",
        cityNewYork: "New York",
        cityTokyo: "Tokyo",
        cityDubai: "Dubai"
    },

    fr: {
        title: "Mon App Météo — La météo dans le monde",
        brand: "Mon App Météo",
        headline: 'La météo, <span class="grad">tout simplement</span> belle.',
        subtitle: "Découvrez la météo partout dans le monde — en direct, précise et en un coup d'œil.",
        placeholder: "Recherchez une ville dans le monde…",
        search: "Rechercher",
        loading: "Chargement des données météo…",
        live: "En direct",
        eyebrow: "Température actuelle",
        feelslike: "Ressenti {v}",
        localtime: "Heure locale : {v}",
        humidity: "Humidité",
        wind: "Vitesse du vent",
        pressure: "Pression",
        visibility: "Visibilité",
        sunrise: "Lever du soleil",
        sunset: "Coucher du soleil",
        observation: "Heure d'observation :",
        errorEmpty: "Veuillez saisir le nom d'une ville.",
        errorGeneric: "Impossible de récupérer les données météo.",
        footer: "Mon App Météo · JavaScript Fetch API · Bennamane Mourad",
        cityAlgiers: "Alger",
        cityParis: "Paris",
        cityLondon: "Londres",
        cityNewYork: "New York",
        cityTokyo: "Tokyo",
        cityDubai: "Dubaï"
    }

};

const DEFAULT_LANG = "ar";


// =====================================
// 3. LANGUAGE MANAGEMENT
// =====================================

function getSavedLang() {
    try {
        return localStorage.getItem("weather-lang");
    } catch (e) {
        return null;
    }
}

function saveLang(lang) {
    try {
        localStorage.setItem("weather-lang", lang);
    } catch (e) {
        // Storage unavailable: keep the language for this session only
    }
}

let currentLang = getSavedLang();

if (!translations[currentLang]) {
    currentLang = DEFAULT_LANG;
}

function tr(key) {
    return translations[currentLang][key] ?? key;
}

function format(key, value) {
    return tr(key).replace("{v}", value);
}


// =====================================
// 4. SELECT HTML ELEMENTS
// =====================================

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");

const loading = document.getElementById("loading");
const error = document.getElementById("error");

const city = document.getElementById("city");
const country = document.getElementById("country");
const localtime = document.getElementById("localtime");

const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const feelslike = document.getElementById("feelslike");

const myIcon = document.getElementById("myIcon");

const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");

const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

const time = document.getElementById("time");

const langButtons = document.querySelectorAll(".lang-btn");
const cityChips = document.querySelectorAll(".city-chip");

let lastWeather = null;


// =====================================
// 5. APPLY LANGUAGE
// =====================================

function applyLanguage(lang) {

    if (!translations[lang]) {
        lang = DEFAULT_LANG;
    }

    currentLang = lang;

    const html = document.documentElement;

    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";

    document.title = tr("title");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
        el.textContent = tr(el.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
        el.innerHTML = tr(el.dataset.i18nHtml);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        el.placeholder = tr(el.dataset.i18nPlaceholder);
    });

    langButtons.forEach(function (btn) {
        const active = btn.dataset.lang === lang;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    saveLang(lang);

    // Refresh dynamic weather texts (city, feels like, local time...)
    if (lastWeather) {
        displayWeather(lastWeather);
    }

}


// =====================================
// 6. FETCH WEATHER DATA
// =====================================

async function getData(cityName) {

    try {

        // Show loading message
        loading.classList.remove("hidden");

        // Hide previous error and weather card
        error.classList.add("hidden");
        weatherCard.classList.add("hidden");

        // Create API URL
        const url = `${API_URL}?access_key=${API_KEY}&query=${encodeURIComponent(cityName)}&units=m`;

        // Send HTTP request
        const response = await fetch(url);

        // Convert response to JSON
        const data = await response.json();

        console.log(data);

        // Check API errors
        if (!response.ok || data.error) {
            throw new Error(
                data.error?.info || tr("errorGeneric")
            );
        }

        // Display weather information
        displayWeather(data);

    }

    catch (err) {

        console.error("Error:", err);

        error.innerText = err.message;

        error.classList.remove("hidden");

    }

    finally {

        // Hide loading message
        loading.classList.add("hidden");

    }

}


// =====================================
// 7. WEATHER ICONS (transparent SVG)
// =====================================

const WEATHER_ICONS = {

    sun: `
        <circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity=".22"/>
        <path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>
    `,

    moon: `
        <path d="M20.5 13.2A8.6 8.6 0 0 1 10.8 3.5a8.6 8.6 0 1 0 9.7 9.7Z" fill="currentColor" fill-opacity=".22"/>
        <path d="M18 3v2.4M16.8 4.2h2.4M21 7.2v1.6M20.2 8h1.6"/>
    `,

    cloud: `
        <path d="M17.5 18.5a4.25 4.25 0 0 0 0-8.5 5.6 5.6 0 0 0-10.8 1.5 3.5 3.5 0 0 0 .8 7Z" fill="currentColor" fill-opacity=".22"/>
    `,

    "partly-day": `
        <circle cx="7" cy="7" r="2.4" fill="currentColor" fill-opacity=".28"/>
        <path d="M7 1.5v1.6M7 10.9v1.6M1.5 7h1.6M10.9 7h1.6M3.1 3.1l1.1 1.1M10.9 3.1l-1.1 1.1M3.1 10.9l1.1-1.1"/>
        <path d="M17 20a4.1 4.1 0 0 0 0-8.2 5.4 5.4 0 0 0-10.4 1.4A3.4 3.4 0 0 0 7.4 20Z" fill="currentColor" fill-opacity=".22"/>
    `,

    "partly-night": `
        <path d="M10 2.2a3.3 3.3 0 0 0 4.6 4.6A4.6 4.6 0 1 1 10 2.2Z" fill="currentColor" fill-opacity=".28"/>
        <path d="M17 20a4.1 4.1 0 0 0 0-8.2 5.4 5.4 0 0 0-10.4 1.4A3.4 3.4 0 0 0 7.4 20Z" fill="currentColor" fill-opacity=".22"/>
    `,

    rain: `
        <path d="M17.2 15.2a4 4 0 0 0 0-8 5.3 5.3 0 0 0-10.2 1.4 3.3 3.3 0 0 0 .7 6.6Z" fill="currentColor" fill-opacity=".22"/>
        <path d="M8.5 17.6 7.6 20M12.6 17.6l-.9 2.4M16.7 17.6l-.9 2.4"/>
    `,

    storm: `
        <path d="M17.2 13.2a4 4 0 0 0 0-8 5.3 5.3 0 0 0-10.2 1.4 3.3 3.3 0 0 0 .7 6.6Z" fill="currentColor" fill-opacity=".22"/>
        <path d="M13.2 14 9.8 19h3.4l-1.2 3.8 4.2-5.6h-3.2l1-3.2Z" fill="currentColor" fill-opacity=".5"/>
    `,

    snow: `
        <path d="M17.2 13.6a4 4 0 0 0 0-8 5.3 5.3 0 0 0-10.2 1.4 3.3 3.3 0 0 0 .7 6.6Z" fill="currentColor" fill-opacity=".22"/>
        <path d="M8 17v4M6.5 18l3 2M9.5 18l-3 2"/>
        <path d="M12.6 18.4v3M11.4 19.1l2.4 1.5M13.8 19.1l-2.4 1.5"/>
        <path d="M16.6 17v4M15.1 18l3 2M18.1 18l-3 2"/>
    `,

    fog: `
        <path d="M16.8 12.2a3.7 3.7 0 0 0 0-7.4 5 5 0 0 0-9.6 1.3 3.2 3.2 0 0 0 .6 6.1Z" fill="currentColor" fill-opacity=".22"/>
        <path d="M4.5 15.4h15M6.5 18.8h11M9 22h6"/>
    `,

    wind: `
        <path d="M3 8.5h10.5a2.8 2.8 0 1 0-2.8-2.8"/>
        <path d="M3 12.5h15a2.8 2.8 0 1 1-2.8 2.8"/>
        <path d="M3 16.5h7.5a2.4 2.4 0 1 1-2.4 2.4"/>
    `
};

function weatherIconSvg(desc, isDay) {

    const d = (desc || "").toLowerCase();
    const day = String(isDay) !== "no";

    let name = day ? "sun" : "moon";

    if (/thunder|storm/.test(d)) name = "storm";
    else if (/snow|sleet|blizzard|ice|freezing rain/.test(d)) name = "snow";
    else if (/rain|drizzle|shower/.test(d)) name = "rain";
    else if (/mist|fog|haze|smoke/.test(d)) name = "fog";
    else if (/overcast/.test(d)) name = "cloud";
    else if (/partly/.test(d)) name = day ? "partly-day" : "partly-night";
    else if (/cloud/.test(d)) name = "cloud";
    else if (/wind/.test(d)) name = "wind";

    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=".95" stroke-linecap="round" stroke-linejoin="round">${WEATHER_ICONS[name]}</svg>`;

}


// =====================================
// 8. DISPLAY WEATHER DATA
// =====================================

function displayWeather(data) {

    // Remember data so texts can be re-translated instantly
    lastWeather = data;

    // Location information

    city.innerText = data.location.name;

    country.innerText =
        data.location.region + ", " + data.location.country;

    localtime.innerText =
        format("localtime", data.location.localtime);


    // Temperature information

    temperature.innerText =
        data.current.temperature + " °C";

    description.innerText =
        data.current.weather_descriptions[0];

    feelslike.innerText =
        format("feelslike", data.current.feelslike + " °C");


    // Weather icon (transparent inline SVG)

    myIcon.innerHTML = weatherIconSvg(
        data.current.weather_descriptions[0],
        data.current.is_day
    );


    // Additional weather information

    humidity.innerText =
        data.current.humidity + "%";

    wind.innerText =
        data.current.wind_speed + " km/h";

    pressure.innerText =
        data.current.pressure + " hPa";

    visibility.innerText =
        data.current.visibility + " km";


    // Sunrise and sunset

    sunrise.innerText =
        data.current.astro.sunrise;

    sunset.innerText =
        data.current.astro.sunset;


    // Observation time

    time.innerText =
        data.current.observation_time;


    // Dynamic theme based on weather and day/night

    const desc = (data.current.weather_descriptions?.[0] || "").toLowerCase();

    let mood = "clear";

    if (/rain|drizzle|shower|thunder|storm/.test(desc)) mood = "rain";
    else if (/snow|sleet|blizzard|ice/.test(desc)) mood = "snow";
    else if (/cloud|overcast|mist|fog|haze|smoke/.test(desc)) mood = "cloud";

    if (String(data.current.is_day) === "no") mood = "night";

    document.body.dataset.mood = mood;


    // Highlight the matching quick-city chip

    cityChips.forEach(function (chip) {
        chip.classList.toggle(
            "active",
            chip.dataset.city.toLowerCase() === data.location.name.toLowerCase()
        );
    });


    // Show weather card

    weatherCard.classList.remove("hidden");

}


// =====================================
// 9. SEARCH BUTTON EVENT
// =====================================

searchBtn.addEventListener("click", function () {

    const cityName = cityInput.value.trim();

    if (cityName === "") {

        error.innerText = tr("errorEmpty");

        error.classList.remove("hidden");

        weatherCard.classList.add("hidden");

        return;

    }

    getData(cityName);

});


// =====================================
// 10. ENTER KEY EVENT
// =====================================

cityInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});


// =====================================
// 11. QUICK CITY CHIPS
// =====================================

cityChips.forEach(function (chip) {

    chip.addEventListener("click", function () {

        cityInput.value = chip.dataset.city;

        getData(chip.dataset.city);

    });

});


// =====================================
// 12. LANGUAGE SWITCHER
// =====================================

langButtons.forEach(function (btn) {

    btn.addEventListener("click", function () {

        applyLanguage(btn.dataset.lang);

    });

});


// =====================================
// 13. INITIAL STATE
// =====================================

applyLanguage(currentLang);

getData("Algiers");
