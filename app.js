let apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q="
let API_key = "3d67788d45cdfa20fc856a869aec55d2";

let searchBox = document.getElementById('input');
const searchBtn = document.querySelector('.search-button');

let weatherIcon = document.querySelector('.weather-icon');
let cityElement = document.querySelector('.city');
let tempElement = document.querySelector('.temp');
let humidityElement = document.querySelector('.humidity');
let windElement = document.querySelector('.wind');
let weatherDetails = document.querySelector('.weather-details');

// Ensure the weather details are hidden initially
weatherDetails.style.display = 'none';

async function checkWeather(city) {
  if (!city) {
    weatherDetails.style.display = 'none';
    return
  }
    const response = await fetch(apiUrl + city + `&appid=${API_key}`);

    const data = await response.json();
    console.log(data);

// If the city is found, show the weather details
if (data.cod === 200) {
  weatherDetails.style.display = 'block'; // Show weather details if data is valid

// Display the weather information
cityElement.innerHTML = data.name;
tempElement.innerHTML = Math.round(data.main.temp) + ' °C';
humidityElement.innerHTML = data.main.humidity + '%';
windElement.innerHTML = data.wind.speed + ' km/h';

// Set the appropriate weather icon based on weather conditions
if (data.weather[0].main === 'Clouds') {
  weatherIcon.src = 'img/cloud-computing_3208676.png';
} else if (data.weather[0].main === 'Clear') {
  weatherIcon.src = 'img/sun_10961012.png';
} else if (data.weather[0].main === 'Rain') {
  weatherIcon.src = 'img/rain_3520675.png';
} else if (data.weather[0].main === 'Drizzle') {
  weatherIcon.src = 'img/drizzle_1809557';
} else if (data.weather[0].main === 'Mist') {
  weatherIcon.src = 'img/mist_17798834.png';
} else if  (data.weather[0].main === 'Snow') {
  weatherIcon.src = 'img/snow_9361595.png';
}

} else {
// Handle case if the city is not found
weatherDetails.style.display = 'none';
alert("City not found!")  
}
}

searchBtn.addEventListener('click', () => {
  checkWeather(searchBox.value);
});

// Optionally, you can add a listener to handle the Enter key
searchBox.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    checkWeather(searchBox.value);
  }
});