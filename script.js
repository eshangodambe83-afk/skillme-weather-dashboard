// Starter script for Week 1.
// Real weather API data will be wired up in upcoming weeks.
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');
const currentWeatherCard = document.querySelector('.current-weather');
const currentCondition = document.querySelector('.current-condition');
const currentIcon = document.querySelector('.current-icon');
const currentTemp = document.querySelector('.current-temp');
const currentWind = document.querySelector('.current-wind');
const currentHumidity = document.querySelector('.current-humidity');
const forecastCards = document.querySelectorAll('.forecast-card');

const WEATHER_CLASSES = [
  'weather-sunny',
  'weather-partly-cloudy',
  'weather-cloudy',
  'weather-rainy',
];

const BODY_THEMES = [
  'theme-sunny',
  'theme-cloudy',
  'theme-rainy',
];

function applyWeatherState(card) {
  const weather = card.dataset.weather;
  const condition = card.dataset.condition;
  const icon = card.dataset.icon;
  const temp = card.dataset.temp;
  const wind = card.dataset.wind;
  const humidity = card.dataset.humidity;

  if (!currentWeatherCard || !weather) return;

  currentWeatherCard.classList.remove(...WEATHER_CLASSES);
  currentWeatherCard.classList.add(`weather-${weather}`);
  currentWeatherCard.dataset.weather = weather;

  document.body.classList.remove(...BODY_THEMES);
  if (weather === 'sunny' || weather === 'cloudy' || weather === 'rainy') {
    document.body.classList.add(`theme-${weather}`);
  }

  if (currentCondition && condition) currentCondition.textContent = condition;
  if (currentIcon && icon) {
    currentIcon.textContent = icon;
    currentIcon.setAttribute('aria-label', condition || weather);
  }
  if (currentTemp && temp) currentTemp.textContent = temp;
  if (currentWind && wind) currentWind.textContent = wind;
  if (currentHumidity && humidity) currentHumidity.textContent = humidity;

  forecastCards.forEach((item) => item.classList.remove('is-active'));
  card.classList.add('is-active');
}

if (searchForm && searchInput) {
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
  });
}

forecastCards.forEach((card) => {
  card.addEventListener('click', () => applyWeatherState(card));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      applyWeatherState(card);
    }
  });
});
