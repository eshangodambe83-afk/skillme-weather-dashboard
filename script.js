// Week 3 — Live Weather from the Open-Meteo API
// Keeps sampleWeather as initial/offline fallback plus renderCurrent(),
// renderHourly(), and renderForecast() from Week 2.

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const DEFAULT_CITY = 'Mumbai';
const SAVED_CITIES_KEY = 'skillme_saved_cities';
const SVG_NS = 'http://www.w3.org/2000/svg';

const WEATHER_CLASSES = [
  'weather-sunny',
  'weather-partly-cloudy',
  'weather-cloudy',
  'weather-rainy',
];

const sampleWeather = {
  city: 'Mumbai, India',
  current: {
    tempC: 29,
    feelsC: 32,
    condition: 'Partly cloudy',
    emoji: '⛅',
    weather: 'partly-cloudy',
    icon: 'icon-partly-cloudy',
    wind: '14 km/h',
    humidity: '68%',
    uv: '6 · High',
    pressure: '1012 hPa',
  },
  hourly: [
    { time: 'Now', icon: 'icon-partly-cloudy', label: 'Partly cloudy', tempC: 29 },
    { time: '2 PM', icon: 'icon-sunny', label: 'Clear sky', tempC: 30 },
    { time: '3 PM', icon: 'icon-sunny', label: 'Clear sky', tempC: 31 },
    { time: '4 PM', icon: 'icon-partly-cloudy', label: 'Partly cloudy', tempC: 30 },
    { time: '5 PM', icon: 'icon-partly-cloudy', label: 'Partly cloudy', tempC: 29 },
    { time: '6 PM', icon: 'icon-cloudy', label: 'Fog', tempC: 28 },
    { time: '7 PM', icon: 'icon-cloudy', label: 'Fog', tempC: 27 },
    { time: '8 PM', icon: 'icon-rainy', label: 'Rain', tempC: 26 },
  ],
  forecast: [
    { day: 'Mon', weather: 'sunny', condition: 'Clear sky', emoji: '☀️', icon: 'icon-sunny', tempC: 31, highC: 31, lowC: 24, feelsC: 34, wind: '10 km/h', humidity: '52%', uv: '8 · Very High', pressure: '1014 hPa' },
    { day: 'Tue', weather: 'partly-cloudy', condition: 'Partly cloudy', emoji: '⛅', icon: 'icon-partly-cloudy', tempC: 29, highC: 30, lowC: 24, feelsC: 32, wind: '14 km/h', humidity: '68%', uv: '6 · High', pressure: '1012 hPa' },
    { day: 'Wed', weather: 'cloudy', condition: 'Fog', emoji: '🌫️', icon: 'icon-cloudy', tempC: 28, highC: 28, lowC: 23, feelsC: 30, wind: '18 km/h', humidity: '74%', uv: '4 · Moderate', pressure: '1009 hPa' },
    { day: 'Thu', weather: 'rainy', condition: 'Rain', emoji: '🌧️', icon: 'icon-rainy', tempC: 26, highC: 26, lowC: 22, feelsC: 28, wind: '22 km/h', humidity: '86%', uv: '2 · Low', pressure: '1004 hPa' },
    { day: 'Fri', weather: 'rainy', condition: 'Rain showers', emoji: '🌧️', icon: 'icon-rainy', tempC: 27, highC: 27, lowC: 22, feelsC: 29, wind: '19 km/h', humidity: '82%', uv: '3 · Moderate', pressure: '1006 hPa' },
    { day: 'Sat', weather: 'partly-cloudy', condition: 'Partly cloudy', emoji: '⛅', icon: 'icon-partly-cloudy', tempC: 29, highC: 29, lowC: 23, feelsC: 31, wind: '13 km/h', humidity: '65%', uv: '6 · High', pressure: '1011 hPa' },
    { day: 'Sun', weather: 'sunny', condition: 'Clear sky', emoji: '☀️', icon: 'icon-sunny', tempC: 32, highC: 32, lowC: 25, feelsC: 35, wind: '9 km/h', humidity: '49%', uv: '8 · Very High', pressure: '1015 hPa' },
  ],
};

let activeWeather = null;
let activeCoords = null;
let activeUnit = 'C';
let activeDayIndex = 0;
let savedCities = loadSavedCities();

const searchForm = document.querySelector('.search-form');
const searchInput = document.querySelector('.search-input');
const searchInputWrap = document.querySelector('.search-input-wrap');
const searchButton = document.querySelector('.search-button');
const searchError = document.querySelector('#search-error');
const loadingStatus = document.querySelector('#loading-status');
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
const saveCityBtn = document.querySelector('#save-city-btn');
const saveCityLabel = saveCityBtn ? saveCityBtn.querySelector('.save-city-label') : null;
const savedList = document.querySelector('#saved-list');
const savedEmpty = document.querySelector('#saved-empty');
const savedCount = document.querySelector('#saved-count');
const hourlySection = document.querySelector('.hourly-section');
const forecastSection = document.querySelector('.forecast-section');
const hourlyRow = document.querySelector('.hourly-row');
const forecastRow = document.querySelector('.forecast-row');
const unitButtons = document.querySelectorAll('.unit-button');

function loadSavedCities() {
  try {
    const raw = localStorage.getItem(SAVED_CITIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        typeof item.name === 'string' &&
        typeof item.lat === 'number' &&
        typeof item.lon === 'number'
    );
  } catch {
    return [];
  }
}

function persistSavedCities() {
  try {
    localStorage.setItem(SAVED_CITIES_KEY, JSON.stringify(savedCities));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}

function isCitySaved(name, lat, lon) {
  const normalized = name.trim().toLowerCase();
  return savedCities.some(
    (item) =>
      item.name.trim().toLowerCase() === normalized ||
      (Math.abs(item.lat - lat) < 0.01 && Math.abs(item.lon - lon) < 0.01)
  );
}

function updateSaveButtonState() {
  if (!saveCityBtn || !saveCityLabel) return;
  if (!activeWeather || !activeCoords) {
    saveCityBtn.disabled = true;
    saveCityBtn.classList.remove('is-saved');
    saveCityBtn.setAttribute('aria-pressed', 'false');
    saveCityBtn.setAttribute('aria-label', 'Save current city');
    saveCityLabel.textContent = 'Save city';
    return;
  }

  const saved = isCitySaved(activeWeather.city, activeCoords.latitude, activeCoords.longitude);
  saveCityBtn.disabled = false;
  saveCityBtn.classList.toggle('is-saved', saved);
  saveCityBtn.setAttribute('aria-pressed', String(saved));
  saveCityBtn.setAttribute(
    'aria-label',
    saved ? `Remove ${activeWeather.city} from saved cities` : `Save ${activeWeather.city}`
  );
  saveCityLabel.textContent = saved ? 'Saved' : 'Save city';
}

function renderSavedCities() {
  if (!savedList || !savedEmpty) return;
  savedList.replaceChildren();

  if (savedCount) {
    savedCount.textContent = `${savedCities.length} saved`;
  }

  savedEmpty.hidden = savedCities.length > 0;

  savedCities.forEach((city) => {
    const chip = document.createElement('div');
    const isCurrent =
      activeWeather &&
      activeWeather.city.trim().toLowerCase() === city.name.trim().toLowerCase();
    chip.className = isCurrent ? 'saved-chip is-active' : 'saved-chip';

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'saved-city-select';
    selectBtn.textContent = city.name;
    selectBtn.setAttribute('aria-label', `Load live weather for ${city.name}`);
    selectBtn.addEventListener('click', () => {
      loadWeatherByCoords(city.lat, city.lon, city.name);
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'saved-city-remove';
    removeBtn.textContent = '×';
    removeBtn.setAttribute('aria-label', `Remove ${city.name} from saved cities`);
    removeBtn.addEventListener('click', () => {
      savedCities = savedCities.filter(
        (item) => item.name.trim().toLowerCase() !== city.name.trim().toLowerCase()
      );
      persistSavedCities();
      renderSavedCities();
      updateSaveButtonState();
    });

    chip.append(selectBtn, removeBtn);
    savedList.appendChild(chip);
  });
}

function decodeWeatherCode(code) {
  if (code === 0) {
    return { text: 'Clear sky', emoji: '☀️', weather: 'sunny', icon: 'icon-sunny' };
  }
  if (code >= 1 && code <= 3) {
    return { text: 'Partly cloudy', emoji: '⛅', weather: 'partly-cloudy', icon: 'icon-partly-cloudy' };
  }
  if (code === 45 || code === 48) {
    return { text: 'Fog', emoji: '🌫️', weather: 'cloudy', icon: 'icon-cloudy' };
  }
  if (code === 51 || code === 53 || code === 55) {
    return { text: 'Drizzle', emoji: '🌦️', weather: 'rainy', icon: 'icon-rainy' };
  }
  if (code === 61 || code === 63 || code === 65) {
    return { text: 'Rain', emoji: '🌧️', weather: 'rainy', icon: 'icon-rainy' };
  }
  if (code === 71 || code === 73 || code === 75) {
    return { text: 'Snow', emoji: '❄️', weather: 'cloudy', icon: 'icon-cloudy' };
  }
  if (code === 80 || code === 81 || code === 82) {
    return { text: 'Rain showers', emoji: '🌧️', weather: 'rainy', icon: 'icon-rainy' };
  }
  if (code === 95) {
    return { text: 'Thunderstorm', emoji: '⛈️', weather: 'rainy', icon: 'icon-rainy' };
  }
  return { text: 'Partly cloudy', emoji: '⛅', weather: 'partly-cloudy', icon: 'icon-partly-cloudy' };
}

function formatUvLabel(uv) {
  if (uv == null || Number.isNaN(Number(uv))) return '--';
  const rounded = Math.round(Number(uv));
  if (rounded <= 2) return `${rounded} · Low`;
  if (rounded <= 5) return `${rounded} · Moderate`;
  if (rounded <= 7) return `${rounded} · High`;
  if (rounded <= 10) return `${rounded} · Very High`;
  return `${rounded} · Extreme`;
}

function formatTemp(celsius, withUnit) {
  const c = Number(celsius);
  if (Number.isNaN(c)) return '--';
  const value = activeUnit === 'F' ? Math.round((c * 9) / 5 + 32) : Math.round(c);
  return withUnit ? `${value}°${activeUnit}` : `${value}°`;
}

function formatDayName(isoDate, index) {
  if (index === 0) return 'Today';
  const date = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

function formatHourLabel(isoDateTime) {
  const date = new Date(isoDateTime);
  if (Number.isNaN(date.getTime())) return isoDateTime;
  return date.toLocaleTimeString('en-US', { hour: 'numeric' });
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

function setForecastVisibility(visible) {
  if (hourlySection) hourlySection.classList.toggle('is-hidden', !visible);
  if (forecastSection) forecastSection.classList.toggle('is-hidden', !visible);
}

function setLoading(isLoading) {
  if (loadingStatus) {
    loadingStatus.hidden = !isLoading;
  }
  if (searchButton) {
    searchButton.disabled = isLoading;
  }
  if (isLoading && !activeWeather) {
    setForecastVisibility(false);
    if (currentCity) currentCity.textContent = 'Loading...';
    if (currentCondition) currentCondition.textContent = 'Fetching live weather';
  }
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
  if (currentCondition) {
    currentCondition.textContent = data.emoji ? `${data.condition} ${data.emoji}` : data.condition;
  }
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

    const condition = document.createElement('p');
    condition.className = 'forecast-condition';
    condition.textContent = item.emoji ? `${item.condition} ${item.emoji}` : item.condition;

    const temps = document.createElement('p');
    temps.className = 'forecast-temps';

    const high = document.createElement('span');
    high.className = 'forecast-high';
    high.textContent = formatTemp(item.highC, false);

    const low = document.createElement('span');
    low.className = 'forecast-low';
    low.textContent = formatTemp(item.lowC, false);

    temps.append(high, low);
    card.append(day, icon, condition, temps);

    const selectDay = () => {
      activeDayIndex = index;
      activeWeather.current = {
        tempC: item.tempC,
        feelsC: item.feelsC,
        condition: item.condition,
        emoji: item.emoji,
        weather: item.weather,
        icon: item.icon,
        wind: item.wind,
        humidity: item.humidity,
        uv: item.uv,
        pressure: item.pressure,
      };
      renderCurrent(activeWeather.city, activeWeather.current);
      renderForecast(activeWeather.forecast);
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

function buildWeatherModel(cityLabel, apiData) {
  const cur = apiData.current || {};
  const daily = apiData.daily || {};
  const hourly = apiData.hourly || {};
  const curMeta = decodeWeatherCode(cur.weather_code);
  const currentWindText = cur.wind_speed_10m != null ? `${Math.round(cur.wind_speed_10m)} km/h` : '--';
  const currentHumidityText = cur.relative_humidity_2m != null ? `${Math.round(cur.relative_humidity_2m)}%` : '--';
  const currentPressureText = cur.surface_pressure != null ? `${Math.round(cur.surface_pressure)} hPa` : '--';
  const todayUv = Array.isArray(daily.uv_index_max) ? formatUvLabel(daily.uv_index_max[0]) : '--';

  const currentModel = {
    tempC: Math.round(cur.temperature_2m),
    feelsC: Math.round(cur.apparent_temperature ?? cur.temperature_2m),
    condition: curMeta.text,
    emoji: curMeta.emoji,
    weather: curMeta.weather,
    icon: curMeta.icon,
    wind: currentWindText,
    humidity: currentHumidityText,
    uv: todayUv,
    pressure: currentPressureText,
  };

  // Next 8 hourly entries starting from the current local hour
  const hourlyTimes = Array.isArray(hourly.time) ? hourly.time : [];
  const currentTimePrefix = typeof cur.time === 'string' ? cur.time.slice(0, 13) : '';
  let startIdx = hourlyTimes.findIndex((t) => currentTimePrefix && t.startsWith(currentTimePrefix));
  if (startIdx < 0) startIdx = 0;

  const hourlyModel = hourlyTimes.slice(startIdx, startIdx + 8).map((timeStr, idx) => {
    const meta = decodeWeatherCode(hourly.weather_code?.[startIdx + idx]);
    return {
      time: idx === 0 ? 'Now' : formatHourLabel(timeStr),
      icon: meta.icon,
      label: meta.text,
      tempC: Math.round(hourly.temperature_2m?.[startIdx + idx] ?? currentModel.tempC),
    };
  });

  // 7-day daily forecast
  const dailyTimes = Array.isArray(daily.time) ? daily.time.slice(0, 7) : [];
  const forecastModel = dailyTimes.map((dateStr, idx) => {
    const meta = decodeWeatherCode(daily.weather_code?.[idx]);
    const highC = Math.round(daily.temperature_2m_max?.[idx] ?? currentModel.tempC);
    const lowC = Math.round(daily.temperature_2m_min?.[idx] ?? currentModel.tempC);
    return {
      day: formatDayName(dateStr, idx),
      weather: meta.weather,
      condition: meta.text,
      emoji: meta.emoji,
      icon: meta.icon,
      tempC: idx === 0 ? currentModel.tempC : highC,
      highC,
      lowC,
      feelsC: idx === 0 ? currentModel.feelsC : highC,
      wind: currentWindText,
      humidity: currentHumidityText,
      uv: formatUvLabel(daily.uv_index_max?.[idx]),
      pressure: currentPressureText,
    };
  });

  return {
    city: cityLabel,
    current: currentModel,
    hourly: hourlyModel,
    forecast: forecastModel,
  };
}

async function fetchCoordinates(city) {
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding failed (${response.status})`);
  }
  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    const err = new Error('CITY_NOT_FOUND');
    err.code = 'CITY_NOT_FOUND';
    throw err;
  }
  const place = data.results[0];
  return {
    latitude: place.latitude,
    longitude: place.longitude,
    label: place.country ? `${place.name}, ${place.country}` : place.name,
  };
}

async function fetchForecast(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,apparent_temperature,surface_pressure',
    hourly: 'temperature_2m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,weather_code,uv_index_max',
    timezone: 'auto',
  });
  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Forecast failed (${response.status})`);
  }
  return response.json();
}

async function loadWeatherByCity(city, { clearInput = false } = {}) {
  clearSearchError();
  setLoading(true);
  try {
    const place = await fetchCoordinates(city);
    const data = await fetchForecast(place.latitude, place.longitude);
    activeWeather = buildWeatherModel(place.label, data);
    activeCoords = { latitude: place.latitude, longitude: place.longitude };
    activeDayIndex = 0;
    setForecastVisibility(true);
    renderCurrent(activeWeather.city, activeWeather.current);
    renderHourly(activeWeather.hourly);
    renderForecast(activeWeather.forecast);
    renderSavedCities();
    updateSaveButtonState();
    if (clearInput && searchInput) searchInput.value = '';
  } catch (err) {
    if (err.code === 'CITY_NOT_FOUND') {
      showSearchError(`City "${city}" not found. Check the spelling and try again.`);
    } else {
      showSearchError('Could not load weather data. Please check your connection and try again.');
    }
    if (!activeWeather) {
      if (currentCity) currentCity.textContent = '--';
      if (currentCondition) currentCondition.textContent = 'No weather data loaded';
    }
  } finally {
    setLoading(false);
  }
}

async function loadWeatherByCoords(latitude, longitude, label) {
  clearSearchError();
  setLoading(true);
  try {
    const data = await fetchForecast(latitude, longitude);
    activeWeather = buildWeatherModel(label, data);
    activeCoords = { latitude, longitude };
    activeDayIndex = 0;
    setForecastVisibility(true);
    renderCurrent(activeWeather.city, activeWeather.current);
    renderHourly(activeWeather.hourly);
    renderForecast(activeWeather.forecast);
    renderSavedCities();
    updateSaveButtonState();
  } catch {
    showSearchError('Could not load weather for your location. Please search for a city.');
    if (!activeWeather) {
      if (currentCity) currentCity.textContent = '--';
      if (currentCondition) currentCondition.textContent = 'No weather data loaded';
    }
  } finally {
    setLoading(false);
  }
}

// Save / unsave currently viewed city (prevents duplicates, persists in localStorage)
if (saveCityBtn) {
  saveCityBtn.addEventListener('click', () => {
    if (!activeWeather || !activeCoords) return;
    const name = activeWeather.city;
    const { latitude, longitude } = activeCoords;

    if (isCitySaved(name, latitude, longitude)) {
      savedCities = savedCities.filter(
        (item) =>
          item.name.trim().toLowerCase() !== name.trim().toLowerCase() &&
          !(Math.abs(item.lat - latitude) < 0.01 && Math.abs(item.lon - longitude) < 0.01)
      );
    } else {
      savedCities.push({ name, lat: latitude, lon: longitude });
    }
    persistSavedCities();
    renderSavedCities();
    updateSaveButtonState();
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
    if (activeWeather) {
      renderCurrent(activeWeather.city, activeWeather.current);
      renderHourly(activeWeather.hourly);
      renderForecast(activeWeather.forecast);
    }
  });
});

// Search box validation + live Open-Meteo lookup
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

    loadWeatherByCity(query, { clearInput: true });
  });
}

// Initial saved cities render (from localStorage)
renderSavedCities();
updateSaveButtonState();

// Hide forecast sections until live data arrives (prevents sample data flash)
setForecastVisibility(false);
setLoading(true);

if ('geolocation' in navigator) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      loadWeatherByCoords(
        position.coords.latitude,
        position.coords.longitude,
        'Your Location'
      );
    },
    () => {
      loadWeatherByCity(DEFAULT_CITY);
    },
    { timeout: 6000, maximumAge: 300000 }
  );
} else {
  loadWeatherByCity(DEFAULT_CITY);
}
