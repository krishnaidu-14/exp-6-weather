const apiKey = "YOUR_API_KEY_HERE"; // Replace with your API key

const weatherCard = document.getElementById("weatherCard");
const forecastContainer = document.getElementById("forecast");

// Search Button
document.getElementById("searchBtn").addEventListener("click", () => {
    let city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Enter city name");
        return;
    }

    getWeather(city);
    getForecast(city);
});

// Location Button
document.getElementById("locationBtn").addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition(position => {
        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        getWeatherByLocation(lat, lon);
        getForecastByLocation(lat, lon);
    });
});

// Weather by City
function getWeather(city) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            if (data.cod == "404") {
                alert("City not found ❌");
                weatherCard.innerHTML = "";
                forecastContainer.innerHTML = "";
                return;
            }
            displayWeather(data);
        });
}

// Forecast by City
function getForecast(city) {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            if (data.cod != "200") return;
            displayForecast(data);
        });
}

// Weather by Location
function getWeatherByLocation(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => displayWeather(data));
}

// Forecast by Location
function getForecastByLocation(lat, lon) {
    fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => displayForecast(data));
}

// Display Weather
function displayWeather(data) {
    weatherCard.innerHTML = `
        <h2>${data.name}</h2>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
        <p>${data.weather[0].main}</p>
        <p>Temp: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Wind: ${data.wind.speed} m/s</p>
    `;
}

// Display Forecast
function displayForecast(data) {
    forecastContainer.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        let day = data.list[i * 8];

        let card = `
        <div class="forecast-card">
            <h4>${new Date(day.dt_txt).toDateString()}</h4>
            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}.png">
            <p>${day.main.temp}°C</p>
        </div>
        `;

        forecastContainer.innerHTML += card;
    }
}