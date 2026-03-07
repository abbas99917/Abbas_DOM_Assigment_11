const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

// Replace with your OpenWeather API key
const apiKey = "56e9a5b336e8ca10d14946be24eca94b";

// Function to fetch weather
async function getWeather(city){
    result.innerHTML = "Loading...";
    try{
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
        );

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();
        displayWeather(data);

        // Save last searched city
        localStorage.setItem("lastCity", city);

    }catch(error){
        result.innerHTML = "<p style='color:red;'>City not found</p>";
    }
}

// Function to display weather + map
function displayWeather(data){
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    // OpenStreetMap static map
    const mapUrl = `https://static-maps.yandex.ru/1.x/?ll=${data.coord.lon},${data.coord.lat}&size=450,200&z=10&l=map&pt=${data.coord.lon},${data.coord.lat},pm2rdm`;

    result.innerHTML = `
    <div class="weather-card">
        <h2>${data.name}, ${data.sys.country}</h2>
        <img src="${iconUrl}" alt="Weather icon">
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <img src="${mapUrl}" alt="City map" class="map">
    </div>
    `;
}

// Search button click
searchBtn.addEventListener("click", ()=>{
    let city = cityInput.value.trim();
    if(city === "") return;
    getWeather(city);
});

// Enter key support
cityInput.addEventListener("keydown",(e)=>{
    if(e.key === "Enter"){
        let city = cityInput.value.trim();
        if(city === "") return;
        getWeather(city);
    }
});

// Load last searched city
window.addEventListener("load", ()=>{
    let lastCity = localStorage.getItem("lastCity");
    if(lastCity){
        cityInput.value = lastCity;
        getWeather(lastCity);
    }
});