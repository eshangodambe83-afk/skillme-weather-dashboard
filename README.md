# Weather Dashboard (SkillMe Weeks 1–4)

An Apple Weather-inspired, responsive weather dashboard built with semantic HTML, CSS, and vanilla JavaScript (no frameworks, no API keys).

**Live Demo:** https://skillme-weather-dashboard.netlify.app

## Features

### Week 4 — Saved Cities, Responsive Polish & Deploy
- **Saved Cities list** with a **Save city / Saved** bookmark button, one-click loading of saved cities, and remove (`×`) buttons.
- **`localStorage` persistence** so saved cities survive page refreshes, with duplicate prevention and a clear empty-state message.
- **Mobile responsive polish** tested down to `375px` — zero horizontal overflow, full-width wrapped error banners, smooth touch scrolling (`overflow-x: auto`), and touch-friendly tap targets (`>= 44px` on mobile).
- **Footer** crediting Eshan Godambe ("Built during my SkillMe internship").

### Week 3 — Live Weather from Open-Meteo API
- Free **Geocoding + Forecast APIs** (no API key) for real temperature, feels-like, humidity, wind speed, UV index, pressure, hourly strip, and 7-day forecast.
- WMO `weather_code` mapped to condition text, emoji, inline SVG icon, and dynamic full-page sky backdrop (Sunny, Partly cloudy, Fog/Cloudy, Rain/Drizzle/Thunderstorm).
- Graceful loading state (`"Loading..."` spinner, zero placeholder flash) and on-page error states (empty input, unknown city, network failure) with no `alert()` boxes.
- Browser **Geolocation API** on load with automatic fallback to live **Mumbai** weather.

### Weeks 1 & 2 — Layout, Styling & Dynamic JS Rendering
- Semantic HTML, zero inline styles, accessible labels (`label`, `aria-label`, `role="alert"`), Flexbox & CSS Grid layouts, and CSS custom properties.
- Frosted/Liquid Glass UI over full-page atmospheric skies.
- Live **°C / °F toggle** converting current, feels-like, hourly, and 7-day temperatures instantly.
- Dynamic DOM rendering via `renderCurrent()`, `renderHourly()`, `renderForecast()`, and `renderSavedCities()` (with `sampleWeather` retained as reference object, never flashed during loading).

## Files

- `index.html` — Semantic shell, shared inline SVG icons, Saved Cities section, and footer.
- `style.css` — Theme variables, responsive layout, atmospheric backdrops, frosted glass styles, and mobile tap-target polish.
- `script.js` — Open-Meteo API integration, `localStorage` Saved Cities, dynamic rendering, unit toggle, and validation.

## How to Run Locally

Open `index.html` in any web browser, or visit the [live Netlify deployment](https://skillme-weather-dashboard.netlify.app).
