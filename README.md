# Weather Dashboard (Week 2 — Rendering Data with JavaScript)

An Apple Weather-inspired weather dashboard built for **SkillMe Internship — Weeks 1 & 2** using semantic HTML, CSS, and vanilla JavaScript.

**Live Demo:** https://skillme-weather-dashboard.netlify.app

## Week 2 Features (JavaScript Rendering)

- **`sampleWeather` data object** in `script.js` storing the city, current conditions, hourly strip, and 7-day forecast.
- **Dynamic rendering functions** — `renderCurrent()`, `renderHourly()`, and `renderForecast()` build and populate the current card, 8 hourly cards, and 7 forecast cards from JavaScript (none are hard-coded in HTML).
- **Live °C / °F toggle** that converts current, feels-like, hourly, and 7-day high/low temperatures.
- **Search validation** — empty searches show an accessible error message (`role="alert"`); entering a city updates the city displayed on the page.
- **Interactive 7-day cards** — click any day (`Mon`–`Sun`) to update the current-weather card and full-page atmospheric sky backdrop.

## Design & Accessibility Highlights

- Semantic HTML with accessible labels (`label` + `aria-label`), zero emojis (crisp inline SVG icons), and zero inline styles.
- Full-page atmospheric skies (Sunny, Partly Cloudy, Cloudy, Rainy) behind frosted/Liquid Glass UI.
- Responsive Flexbox & CSS Grid layouts with horizontal scrolling (`overflow-x: auto`) on hourly and daily strips for small screens.

## Files

- `index.html` — Semantic shell with shared inline SVG icon definitions and empty JS render containers.
- `style.css` — CSS custom properties, responsive layouts, atmospheric backdrops, Liquid Glass styling, and search error state.
- `script.js` — `sampleWeather` object, `renderCurrent()`, `renderHourly()`, `renderForecast()`, °C/°F toggle, and search form validation.

## How to View

Open `index.html` in any web browser, or visit the [live Netlify deployment](https://skillme-weather-dashboard.netlify.app).
