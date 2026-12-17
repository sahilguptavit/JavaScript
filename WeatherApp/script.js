const API_KEY = "26d691ea6313d0fbb98ffb8ea43628f9";

const form = document.getElementById("search-form");
const input = document.getElementById("city-input");
const statusEl = document.getElementById("status");
const weatherEl = document.getElementById("weather");

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the page from reloading

  const city = input.value.trim();
  statusEl.textContent = "Loading…";
  statusEl.className = "";
  weatherEl.hidden = true;

  try {
    // One call: city name in, current weather out
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(response.status === 404 ? `No place found for "${city}".` : data.message);
    }

    showWeather(data);
    statusEl.textContent = "";
  } catch (error) {
    statusEl.textContent = error.message;
    statusEl.className = "error";
  }
});

function showWeather(data) {
  // Local date and time at the searched place
  const localTime = new Date((data.dt + data.timezone) * 1000).toLocaleString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });

  document.getElementById("place").textContent = `${data.name}, ${data.sys.country}`;
  document.getElementById("time").textContent = localTime;
  document.getElementById("temp").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("icon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("feels").textContent = `${Math.round(data.main.feels_like)}°C`;
  document.getElementById("range").textContent = `${Math.round(data.main.temp_min)}° / ${Math.round(data.main.temp_max)}°`;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${data.wind.speed} m/s`;

  weatherEl.hidden = false;
}
