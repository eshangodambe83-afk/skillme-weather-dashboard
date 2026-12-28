// Week 2 — Rendering Weather Data with JavaScript
// All weather data lives in sampleWeather; current, hourly, and 7-day
// forecast cards are rendered dynamically from this object.

const sampleWeather = {
  city: 'Mumbai',
  current: {
    tempC: 29,
    feelsC: 32,
    condition: 'Partly Cloudy',
    weather: 'partly-cloudy',
    icon: 'icon-partly-cloudy',
    wind: '14 km/h',
    humidity: '68%',
    uv: '6 · High',
    pressure: '1012 hPa',
  },
  hourly: [
    { time: 'Now', icon: 'icon-partly-cloudy', label: 'Partly cloudy', tempC: 29 },
    { time: '2 PM', icon: 'icon-sunny', label: 'Sunny', tempC: 30 },
    { time: '3 PM', icon: 'icon-sunny', label: 'Sunny', tempC: 31 },
    { time: '4 PM', icon: 'icon-partly-cloudy', label: 'Partly cloudy', tempC: 30 },
    { time: '5 PM', icon: 'icon-partly-cloudy', label: 'Partly cloudy', tempC: 29 },
    { time: '6 PM', icon: 'icon-cloudy', label: 'Cloudy', tempC: 28 },
    { time: '7 PM', icon: 'icon-cloudy', label: 'Cloudy', tempC: 27 },
    { time: '8 PM', icon: 'icon-rainy', label: 'Rainy', tempC: 26 },
  ],
  forecast: [
    {
      day: 'Mon',
      weather: 'sunny',
      condition: 'Sunny',
      icon: 'icon-sunny',
      tempC: 31,
      highC: 31,
      lowC: 24,
      feelsC: 34,
      wind: '10 km/h',
      humidity: '52%',
      uv: '8 · Very High',
      pressure: '1014 hPa',
    },
    {
      day: 'Tue',
      weather: 'partly-cloudy',
      condition: 'Partly Cloudy',
      icon: 'icon-partly-cloudy',
      tempC: 29,
      highC: 30,
      lowC: 24,
      feelsC: 32,
      wind: '14 km/h',
      humidity: '68%',
      uv: '6 · High',
      pressure: '1012 hPa',
    },
    {
      day: 'Wed',
      weather: 'cloudy',
      condition: 'Cloudy',
      icon: 'icon-cloudy',
      tempC: 28,
      highC: 28,
      lowC: 23,
      feelsC: 30,
      wind: '18 km/h',
      humidity: '74%',
      uv: '4 · Moderate',
      pressure: '1009 hPa',
    },
    {
      day: 'Thu',
      weather: 'rainy',
      condition: 'Rainy',
      icon: 'icon-rainy',
      tempC: 26,
      highC: 26,
      lowC: 22,
      feelsC: 28,
      wind: '22 km/h',
      humidity: '86%',
      uv: '2 · Low',
      pressure: '1004 hPa',
    },
    {
      day: 'Fri',
      weather: 'rainy',
      condition: 'Light Rain',
      icon: 'icon-rainy',
      tempC: 27,
      highC: 27,
      lowC: 22,
      feelsC: 29,
      wind: '19 km/h',
      humidity: '82%',
      uv: '3 · Moderate',
      pressure: '1006 hPa',
    },
    {
      day: 'Sat',
      weather: 'partly-cloudy',
      condition: 'Partly Cloudy',
      icon: 'icon-partly-cloudy',
      tempC: 29,
      highC: 29,
      lowC: 23,
      feelsC: 31,
      wind: '13 km/h',
      humidity: '65%',
      uv: '6 · High',
      pressure: '1011 hPa',
    },
    {
      day: 'Sun',
      weather: 'sunny',
      condition: 'Sunny',
      icon: 'icon-sunny',
      tempC: 32,
      highC: 32,
      lowC: 25,
      feelsC: 35,
      wind: '9 km/h',
      humidity: '49%',
      uv: '8 · Very High',
      pressure: '1015 hPa',
    },
  ],
};

const SVG_NS = 'http://www.w3.org/2000/svg';
const WEATHER_CLASSES = [
  'weather-sunny',
  'weather-partly-cloudy',
  'weather-cloudy',
  'weather-rainy',
];

let activeUnit = 'C';
let activeDayIndex = 1; // Default: Tue (matches sampleWeather.current)

const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');
const searchInputWrap = document.querySelector('.search-input-wrap');
const searchError = document.querySelector('#search-error');
const currentWeatherCard = document.querySelector('.current-weather');
const currentCity = document.querySelector('.current-city');
const currentCondition = document.querySelector('.current-condition');
const currentIcon = document.querySelector('.current-icon');
const currentIconUse = currentIcon ? currentIcon.querySelector('use') : null;
const currentTemp = document.querySelector('.current-temp');
const feelsValue = document.querySelector('.feels-value');
const currentWind = document.querySelector('.current-wind');
const currentHumidity = document.querySelector('.current-humidity');
const currentUv = document.querySelector('.current-uv');
const currentPressure = document.querySelector('.current-pressure');
const hourlyRow = document.querySelector('.hourly-row');
const forecastRow = document.querySelector('.forecast-row');
const unitButtons = document.querySelectorAll('.unit-button');

function formatTemp(celsius, withUnit) {
  const value = activeUnit === 'F' ? Math.round((celsius * 9) / 5 + 32) : celsius;
  return withUnit ? `${value}°${activeUnit}` : `${value}°`;
}

function formatCityName(raw) {
  return raw
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function createWeatherIcon(iconId, label, className) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 48 48');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label);

  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `#${iconId}`);
  svg.appendChild(use);
  return svg;
}

function showSearchError(message) {
  if (searchError) {
    searchError.textContent = message;
    searchError.hidden = false;
  }
  if (searchInputWrap) {
    searchInputWrap.classList.add('is-invalid');
  }
}

function clearSearchError() {
  if (searchError) {
    searchError.textContent = '';
    searchError.hidden = true;
  }
  if (searchInputWrap) {
    searchInputWrap.classList.remove('is-invalid');
  }
}

function renderCurrent(city, data) {
  document.body.classList.remove(...WEATHER_CLASSES);
  document.body.classList.add(`weather-${data.weather}`);

  if (currentWeatherCard) currentWeatherCard.dataset.weather = data.weather;
  if (currentCity) currentCity.textContent = city;
  if (currentCondition) currentCondition.textContent = data.condition;
  if (currentIcon && currentIconUse) {
    currentIconUse.setAttribute('href', `#${data.icon}`);
    currentIcon.setAttribute('aria-label', data.condition);
  }
  if (currentTemp) currentTemp.textContent = formatTemp(data.tempC, true);
  if (feelsValue) feelsValue.textContent = formatTemp(data.feelsC, true);
  if (currentWind) currentWind.textContent = data.wind;
  if (currentHumidity) currentHumidity.textContent = data.humidity;
  if (currentUv) currentUv.textContent = data.uv;
  if (currentPressure) currentPressure.textContent = data.pressure;
}

function renderHourly(hourlyData) {
  if (!hourlyRow) return;
  hourlyRow.replaceChildren();

  hourlyData.forEach((hour) => {
    const card = document.createElement('article');
    card.className = 'hourly-card';

    const time = document.createElement('p');
    time.className = 'hourly-time';
    time.textContent = hour.time;

    const icon = createWeatherIcon(hour.icon, hour.label, 'hourly-icon');

    const temp = document.createElement('p');
    temp.className = 'hourly-temp';
    temp.textContent = formatTemp(hour.tempC, false);

    card.append(time, icon, temp);
    hourlyRow.appendChild(card);
  });
}

function renderForecast(forecastData) {
  if (!forecastRow) return;
  forecastRow.replaceChildren();

  forecastData.forEach((item, index) => {
    const card = document.createElement('article');
    card.className = index === activeDayIndex ? 'forecast-card is-active' : 'forecast-card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute(
      'aria-label',
      `Show ${item.day} forecast: ${item.condition}, high ${formatTemp(item.highC, true)}, low ${formatTemp(item.lowC, true)}`
    );

    const day = document.createElement('h3');
    day.className = 'forecast-day';
    day.textContent = item.day;

    const icon = createWeatherIcon(item.icon, item.condition, 'forecast-icon');

    const temps = document.createElement('p');
    temps.className = 'forecast-temps';

    const high = document.createElement('span');
    high.className = 'forecast-high';
    high.textContent = formatTemp(item.highC, false);

    const low = document.createElement('span');
    low.className = 'forecast-low';
    low.textContent = formatTemp(item.lowC, false);

    temps.append(high, low);
    card.append(day, icon, temps);

    const selectDay = () => {
      activeDayIndex = index;
      sampleWeather.current = {
        tempC: item.tempC,
        feelsC: item.feelsC,
        condition: item.condition,
        weather: item.weather,
        icon: item.icon,
        wind: item.wind,
        humidity: item.humidity,
        uv: item.uv,
        pressure: item.pressure,
      };
      renderCurrent(sampleWeather.city, sampleWeather.current);
      renderForecast(sampleWeather.forecast);
    };

    card.addEventListener('click', selectDay);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectDay();
      }
    });

    forecastRow.appendChild(card);
  });
}

// Unit toggle (°C / °F)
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
    renderCurrent(sampleWeather.city, sampleWeather.current);
    renderHourly(sampleWeather.hourly);
    renderForecast(sampleWeather.forecast);
  });
});

// Search box validation + city update
if (searchForm && searchInput) {
  searchInput.addEventListener('input', () => {
    if (searchInput.value.trim()) {
      clearSearchError();
    }
  });

  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();

    if (!query) {
      showSearchError('Please enter a city name before searching.');
      searchInput.focus();
      return;
    }

    clearSearchError();
    sampleWeather.city = formatCityName(query);
    renderCurrent(sampleWeather.city, sampleWeather.current);
    searchInput.value = '';
  });
}

// Initial render from sampleWeather
renderCurrent(sampleWeather.city, sampleWeather.current);
renderHourly(sampleWeather.hourly);
renderForecast(sampleWeather.forecast);
