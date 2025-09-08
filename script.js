const API_KEY = "c67e3943b1537eb384b2ac2193719538";
const elForm = document.querySelector(".search-box");
const elInput = document.querySelector(".search");
const elCard = document.querySelector(".weather-card");

elForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const city = elInput.value.trim();
  if (!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

  try {
    const data = await fetchData(url);
    showWeather(data);
  } catch (error) {
    elCard.innerHTML = `<p>Ошибка загрузки данных!</p>`;
    console.error(error);
  }

  elForm.reset();
});

async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Ошибка сети");
  }
  return await response.json();
}

function showWeather(weather) {
  const cityName = weather.name;
  const temp = weather.main.temp;
  const condition = weather.weather[0].main;
  const wind = weather.wind.speed;
  const humidity = weather.main.humidity;
  const pressure = weather.main.pressure;

  elCard.innerHTML = `
    <h2>${cityName}</h2>
    <h2 class="temp">${temp}°C</h2>
    <div class="desc">${condition}</div>
    <div class="weather-details">
      <div>
        Shamol: <span>${wind} km/h</span>
      </div>
      <div>
        Namlik: <span>${humidity}%</span>
      </div>
      <div>
        Bosim: <span>${pressure} hPa</span>
      </div>
    </div>
  `;
}
