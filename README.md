# Weather Dashboard Layout (Week 1)

A clean, Apple Weather-inspired static weather dashboard built with semantic HTML, CSS, and vanilla JavaScript as part of **SkillMe Internship — Week 1**.

**Live Demo:** https://skillme-weather-dashboard.netlify.app

## Features

- Accessible search form with a visible label, `aria-label`, Liquid Glass pill input, and Search button.
- Live **°C / °F** unit toggle in the header that converts current, feels-like, hourly, and 7-day temperatures.
- Current-weather card displaying city, condition, **Feels like**, crisp inline **SVG weather icon** (no emojis), temperature, **Wind Speed**, **Humidity**, **UV Index**, and **Pressure**.
- Horizontally scrollable **Hourly Forecast** strip (`Now`–`8 PM`).
- **7-Day Forecast** row with 7 consistent `.forecast-card` items (`Mon`–`Sun`). Clicking any day transitions the full-page atmospheric sky backdrop between Sunny, Partly Cloudy, Cloudy, and Rainy.
- Styled with Flexbox, CSS Grid, `gap`, CSS custom properties, and frosted/Liquid Glass styling.
- Zero inline styles in HTML.

## Files

- `index.html` — Semantic markup, shared inline SVG icons & refraction filter, and JS-ready class names.
- `style.css` — Theme variables, responsive layout, atmospheric sky backdrops, and frosted/Liquid Glass styles.
- `script.js` — Interactive forecast selection and live °C/°F conversion (ready for real weather API data).

## How to View

Open `index.html` in any web browser, or visit the [live Netlify deployment](https://skillme-weather-dashboard.netlify.app).
