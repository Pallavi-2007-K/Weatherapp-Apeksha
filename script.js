async function getWeather() {
  const city = document.getElementById('cityInput').value;
  const apiKey = 'b2e389f18bec1ec7bdcf181a2cc3bcf5'; // Your OpenWeatherMap API key
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  const weatherDiv = document.getElementById('weather');
  weatherDiv.textContent = 'Loading...';

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('City not found 😞');
    const data = await response.json();

    weatherDiv.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather icon">
      <p><strong>Temperature:</strong> ${data.main.temp}°C</p>
      <p><strong>Weather:</strong> ${data.weather[0].description}</p>
      <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    `;
  } catch (error) {
    weatherDiv.textContent = error.message;
  }
}
