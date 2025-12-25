// Function to fetch weather data
async function getWeatherData(location) {
    const apiKey = '8c862a9470309eafc2ace067ab287911'; // Replace with your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`;
    
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Location not found');
        }
        const data = await response.json();
        displayWeatherData(data);
    } catch (error) {
        document.getElementById('weather-output').innerHTML = 'Error: ' + error.message;
    }
}

// Function to display weather data
function displayWeatherData(data) {
    const location = data.name;
    const temperature = data.main.temp;
    const weather = data.weather[0].description;
    const humidity = data.main.humidity;

    document.getElementById('weather-output').innerHTML = `
        <p><strong>Location:</strong> ${location}</p>
        <p><strong>Temperature:</strong> ${temperature} °C</p>
        <p><strong>Weather:</strong> ${weather}</p>
        <p><strong>Humidity:</strong> ${humidity}%</p>
    `;
}

// Add event listener to the search button
document.getElementById('Search-button').addEventListener('click', function() {
    const location = document.getElementById('location').value;
    if (location) {
        getWeatherData(location);
    } else {
        document.getElementById('weather-output').innerHTML = 'Please enter a location.';
    }
});
