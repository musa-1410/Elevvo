const apiKey = '13d807582ba0d3e96911bf84a62d55cd'; 

const apiBase = 'https://api.openweathermap.org/data/2.5/';

// DOM Elements
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const statusMessage = document.getElementById('statusMessage');
const weatherDisplay = document.getElementById('weatherDisplay');

// Elements to Update
const cityNameEl = document.getElementById('cityName');
const weatherIconEl = document.getElementById('weatherIcon');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');
const forecastGrid = document.getElementById('forecastGrid');

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if(city) fetchWeather(city);
});

locationBtn.addEventListener('click', getUserLocation);

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if(city) fetchWeather(city);
    }
});

// --- Bonus: Get User Location ---
function getUserLocation() {
    if (navigator.geolocation) {
        showLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeatherByCoords(latitude, longitude);
            },
            (error) => {
                showError("Unable to retrieve your location. Please allow location access.");
            }
        );
    } else {
        showError("Geolocation is not supported by this browser.");
    }
}

// --- Fetch Weather Logic ---
async function fetchWeather(city) {
    showLoading(true);

    try {
        // 1. Get Current Weather
        const url = `${apiBase}weather?q=${city}&units=metric&appid=${apiKey}`;
        const response = await fetch(url);

        // Better Error Handling
        if (!response.ok) {
            if (response.status === 404) throw new Error('City not found. Please check spelling.');
            if (response.status === 401) throw new Error('Invalid API Key. If you just signed up, wait 10-15 mins.');
            throw new Error(`API Error: ${response.statusText}`);
        }

        const data = await response.json();

        // 2. Get Forecast (using coordinates from first call)
        const { lat, lon } = data.coord;
        const forecastUrl = `${apiBase}forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
        const forecastResponse = await fetch(forecastUrl);
        
        if (!forecastResponse.ok) throw new Error('Forecast data unavailable');
        
        const forecastData = await forecastResponse.json();

        updateUI(data, forecastData);
    } catch (error) {
        console.error(error); // Log to console for debugging
        showError(error.message);
    }
}

async function fetchWeatherByCoords(lat, lon) {
    showLoading(true);
    try {
        const url = `${apiBase}weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 401) throw new Error('Invalid API Key. If you just signed up, wait 10-15 mins.');
            throw new Error('Unable to fetch weather for your location.');
        }

        const data = await response.json();

        const forecastUrl = `${apiBase}forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();

        updateUI(data, forecastData);
    } catch (error) {
        showError(error.message);
    }
}

// --- Update UI ---
function updateUI(current, forecast) {
    showLoading(false);
    weatherDisplay.classList.remove('hidden');

    // Update Current Weather
    cityNameEl.innerText = `${current.name}, ${current.sys.country}`;
    temperatureEl.innerText = `${Math.round(current.main.temp)}°C`;
    descriptionEl.innerText = current.weather[0].description;
    humidityEl.innerText = `${current.main.humidity}%`;
    windSpeedEl.innerText = `${current.wind.speed} km/h`;
    
    // Set Icon
    const iconCode = current.weather[0].icon;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    // Update Forecast
    forecastGrid.innerHTML = '';
    // Filter to get one forecast per day (e.g., usually the reading around noon)
    // The API returns data every 3 hours (8 items per day). 
    // We look for items containing "12:00:00" or just pick every 8th item.
    const dailyForecasts = forecast.list.filter(item => item.dt_txt.includes("12:00:00"));

    // Take only the first 3 days
    dailyForecasts.slice(0, 3).forEach(day => {
        const date = new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
        const icon = day.weather[0].icon;
        const temp = Math.round(day.main.temp);

        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <p>${date}</p>
            <img src="https://openweathermap.org/img/wn/${icon}.png" alt="icon">
            <strong>${temp}°C</strong>
        `;
        forecastGrid.appendChild(card);
    });
}

// --- Helper Functions ---
function showLoading(isLoading) {
    if (isLoading) {
        statusMessage.innerText = "Fetching weather...";
        statusMessage.classList.remove('hidden');
        weatherDisplay.classList.add('hidden');
    } else {
        statusMessage.classList.add('hidden');
    }
}

function showError(msg) {
    statusMessage.innerText = msg;
    statusMessage.classList.remove('hidden');
    weatherDisplay.classList.add('hidden');
}