// Get HTML elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

const weatherContainer = document.getElementById("weatherContainer");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");

const temperature = document.getElementById("temperature");
const tempValue = document.getElementById("tempValue");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");

const weatherDescription =
    document.getElementById("weatherDescription");

const weatherIcon =
    document.getElementById("weatherIcon");


// Weather code conversion
function getWeatherInfo(code) {

    const weatherCodes = {

        0: {
            description: "Clear sky",
            icon: "☀️"
        },

        1: {
            description: "Mainly clear",
            icon: "🌤️"
        },

        2: {
            description: "Partly cloudy",
            icon: "⛅"
        },

        3: {
            description: "Overcast",
            icon: "☁️"
        },

        45: {
            description: "Foggy",
            icon: "🌫️"
        },

        48: {
            description: "Foggy",
            icon: "🌫️"
        },

        51: {
            description: "Light drizzle",
            icon: "🌦️"
        },

        53: {
            description: "Moderate drizzle",
            icon: "🌦️"
        },

        55: {
            description: "Heavy drizzle",
            icon: "🌧️"
        },

        61: {
            description: "Light rain",
            icon: "🌧️"
        },

        63: {
            description: "Moderate rain",
            icon: "🌧️"
        },

        65: {
            description: "Heavy rain",
            icon: "🌧️"
        },

        71: {
            description: "Light snow",
            icon: "❄️"
        },

        73: {
            description: "Moderate snow",
            icon: "❄️"
        },

        75: {
            description: "Heavy snow",
            icon: "❄️"
        },

        80: {
            description: "Rain showers",
            icon: "🌦️"
        },

        81: {
            description: "Moderate rain showers",
            icon: "🌧️"
        },

        82: {
            description: "Heavy rain showers",
            icon: "⛈️"
        },

        95: {
            description: "Thunderstorm",
            icon: "⛈️"
        }

    };

    return weatherCodes[code] || {
        description: "Unknown weather",
        icon: "🌍"
    };
}


// Display error message
function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove("hidden");

    weatherContainer.classList.add("hidden");
}


// Fetch weather data
async function getWeather(city) {

    try {

        async function getWeather(city) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Request failed");
    }

    const data = await response.json();

}

        // Show loading
        loading.classList.remove("hidden");

        errorMessage.classList.add("hidden");

        weatherContainer.classList.add("hidden");


        // Step 1: Get latitude and longitude
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);


        // Check network response
        if (!geoResponse.ok) {
            throw new Error("Unable to connect to the location service.");
        }


        // Convert response to JSON
        const geoData = await geoResponse.json();


        // Check if city exists
        if (!geoData.results || geoData.results.length === 0) {
            throw new Error(
                "City not found. Please enter a valid city name."
            );
        }


        // Extract nested JSON data
        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        const name = location.name;
        const country = location.country;


        // Step 2: Fetch weather data
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;


        const weatherResponse = await fetch(weatherURL);


        if (!weatherResponse.ok) {
            throw new Error(
                "Unable to retrieve weather information."
            );
        }


        // Convert weather response to JSON
        const weatherData = await weatherResponse.json();


        // Access nested JSON object
        const currentWeather = weatherData.current;


        // Get values
        const currentTemperature =
            currentWeather.temperature_2m;

        const currentHumidity =
            currentWeather.relative_humidity_2m;

        const currentWindSpeed =
            currentWeather.wind_speed_10m;

        const currentWeatherCode =
            currentWeather.weather_code;


        // Get description and icon
        const weatherInfo =
            getWeatherInfo(currentWeatherCode);


        // Render data to HTML
        cityName.textContent = name;

        countryName.textContent = country;

        temperature.textContent =
            Math.round(currentTemperature);

        tempValue.textContent =
            Math.round(currentTemperature);

        humidity.textContent =
            currentHumidity;

        windSpeed.textContent =
            currentWindSpeed;

        weatherDescription.textContent =
            weatherInfo.description;

        weatherIcon.textContent =
            weatherInfo.icon;


        // Display weather dashboard
        weatherContainer.classList.remove("hidden");

    }

    catch (error) {

        console.error("Weather API Error:", error);

        showError(error.message);

    }

    finally {

        // Hide loading message
        loading.classList.add("hidden");

    }
}


// Search button
searchBtn.addEventListener("click", function () {

    const city = cityInput.value.trim();


    if (city === "") {

        showError(
            "Please enter a city name."
        );

        return;
    }


    getWeather(city);

});


// Press Enter to search
cityInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});