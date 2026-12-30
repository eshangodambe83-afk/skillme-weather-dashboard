# Weather Dashboard (Week 3 — Live Weather from Open-Meteo API)

An Apple Weather-inspired weather dashboard built for **SkillMe Internship — Weeks 1, 2 & 3** using semantic HTML, CSS, and vanilla JavaScript (no frameworks, no API keys).

**Live Demo:** https://skillme-weather-dashboard.netlify.app

## Week 3 Features (Open-Meteo Live API)

- **Geocoding + Forecast APIs:** Searching any city converts it to coordinates via `https://geocoding-api.open-meteo.com/v1/search` and fetches live weather from `https://api.open-meteo.com/v1/forecast` (no API key required).
- **Real current weather:** Live temperature, feels-like, humidity, wind speed, UV index, pressure, condition text + emoji, and inline SVG icon mapped from WMO `weather_code`.
- **Live Hourly & 7-Day Forecasts:** Dynamically rendered from Open-Meteo's `hourly` and `daily` arrays with day names, conditions, emojis, and high/low temperatures.
- **Loading state:** Frosted-glass `"Loading..."` spinner pill while fetching.
- **Graceful error handling:** Clear on-page messages (no `alert()` boxes) for empty input, unknown cities, and network/API failures.
- **Geolocation on load:** Uses the browser Geolocation API when permitted; falls back to live weather for **Mumbai** if denied or unavailable.
- **Working °C / °F toggle:** Converts live current, feels-like, hourly, and 7-day temperatures instantly.

## Earlier Weeks Preserved

- Full-page dynamic atmospheric skies (Sunny, Partly Cloudy, Cloudy, Rainy) behind frosted/Liquid Glass UI.
- Week 2 `sampleWeather` fallback object and `renderCurrent()`, `renderHourly()`, and `renderForecast()` rendering functions.
- Responsive Flexbox & CSS Grid layouts with horizontal scrolling (`overflow-x: auto`) on small screens and zero inline styles.

## How to View

Open `index.html` in any web browser, or visit the [live Netlify deployment](https://skillme-weather-dashboard.netlify.app).
