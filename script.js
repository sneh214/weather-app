const apiKey = "29369febaa28ad639b769e439ae1fa00";

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const weatherBox = document.getElementById("weatherBox");
    const loader = document.getElementById("loader");

    if (!city) {
        alert("Enter city name");
        return;
    }

    loader.style.display = "block";
    weatherBox.innerHTML = "";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );

        if (!response.ok) {
            throw new Error("City not found or API error");
        }

        const data = await response.json();

        loader.style.display = "none";

        weatherBox.innerHTML = `
            <h2>${data.name}</h2>
            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
            <h1>${data.main.temp} °C</h1>
            <p>${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} km/h</p>
        `;

    } catch (error) {
        loader.style.display = "none";
        weatherBox.innerHTML = `<p style="color:red;">${error.message}</p>`;
    }
}