// Week 1 weather dashboard interactions:
// forecast card selection + live °C / °F unit toggle.
// Live API search will be wired up in upcoming weeks.
const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');
const currentWeatherCard = document.querySelector('.current-weather');
const currentCondition = document.querySelector('.current-condition');
const currentIcon = document.querySelector('.current-icon');
const currentIconUse = currentIcon ? currentIcon.querySelector('use') : null;
const currentTemp = document.querySelector('.current-temp');
const feelsValue = document.querySelector('.feels-value');
const currentWind = document.querySelector('.current-wind');
const currentHumidity = document.querySelector('.current-humidity');
const currentUv = document.querySelector('.current-uv');
const currentPressure = document.querySelector('.current-pressure');
const forecastCards = document.querySelectorAll('.forecast-card');
const unitButtons = document.querySelectorAll('.unit-button');

let activeUnit = 'C';

const WEATHER_CLASSES = [
  'weather-sunny',
  'weather-partly-cloudy',
  'weather-cloudy',
  'weather-rainy',
];

function formatTemp(celsius, withUnit) {
  const c = Number(celsius);
  if (Number.isNaN(c)) return '';
  const value = activeUnit === 'F' ? Math.round((c * 9) / 5 + 32) : c;
  return withUnit ? `${value}°${activeUnit}` : `${value}°`;
}

function updateAllTemperatures() {
  if (currentTemp && currentTemp.dataset.tempC) {
    currentTemp.textContent = formatTemp(currentTemp.dataset.tempC, true);
  }
  if (feelsValue && feelsValue.dataset.tempC) {
    feelsValue.textContent = formatTemp(feelsValue.dataset.tempC, true);
  }
  document.querySelectorAll('.hourly-temp, .forecast-high, .forecast-low').forEach((el) => {
    if (el.dataset.tempC) {
      el.textContent = formatTemp(el.dataset.tempC, false);
    }
  });
}

function applyWeatherState(card) {
  const { weather, condition, icon, tempC, feelsC, wind, humidity, uv, pressure } = card.dataset;
  if (!weather) return;

  document.body.classList.remove(...WEATHER_CLASSES);
  document.body.classList.add(`weather-${weather}`);

  if (currentWeatherCard) {
    currentWeatherCard.dataset.weather = weather;
  }

  if (currentCondition && condition) currentCondition.textContent = condition;
  if (currentIcon && currentIconUse && icon) {
    currentIconUse.setAttribute('href', `#${icon}`);
    currentIcon.setAttribute('aria-label', condition || weather);
  }
  if (currentTemp && tempC) {
    currentTemp.dataset.tempC = tempC;
    currentTemp.textContent = formatTemp(tempC, true);
  }
  if (feelsValue && feelsC) {
    feelsValue.dataset.tempC = feelsC;
    feelsValue.textContent = formatTemp(feelsC, true);
  }
  if (currentWind && wind) currentWind.textContent = wind;
  if (currentHumidity && humidity) currentHumidity.textContent = humidity;
  if (currentUv && uv) currentUv.textContent = uv;
  if (currentPressure && pressure) currentPressure.textContent = pressure;

  forecastCards.forEach((item) => item.classList.remove('is-active'));
  card.classList.add('is-active');
}

unitButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const unit = button.dataset.unit;
    if (!unit || unit === activeUnit) return;
    activeUnit = unit;
    unitButtons.forEach((btn) => {
      const isSelected = btn.dataset.unit === unit;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });
    updateAllTemperatures();
  });
});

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
