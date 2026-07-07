# Weather Intelligence App

A responsive, high-performance Weather Intelligence Dashboard built with React, Vite, TypeScript, and Tailwind CSS. The application integrates seamlessly with the Open-Meteo Geocoding and Forecast APIs to provide real-time weather analytics, 7-day extended forecasts, and context-aware planning recommendations.

## Features

### City Search
*   **Coordinates Resolution**: Translates natural language city names into accurate latitudes, longitudes, country details, and elevations.
*   **Search History**: Persists recent searches locally in the browser to enable immediate re-queries.
*   **Quick Select Preset Cities**: Interactive quick-select cards for immediate testing of cities like Delhi, London, Tokyo, and New York.

### Current Weather
*   Displays real-time localized temperature in Celsius with large visual indicators.
*   Identifies weather conditions mapped to custom descriptors and responsive color gradients.
*   Shows key meteorological metrics: wind speed (km/h), wind direction (degrees), relative humidity (%), and ground elevation (meters).

### 7-Day Forecast
*   Renders a responsive, clean grid displaying weather code icons, condition descriptions, max/min temperature limits, and maximum precipitation probabilities.
*   Highlights the current day’s forecast with distinct card styling.

### Planning Recommendation
*   Includes a smart rule-based action recommendation engine:
    *   **Rain Expected**: Suggests carrying an umbrella when high precipitation probability is detected.
    *   **Heat Warnings (&gt;30°C)**: Advises staying hydrated and seeking shade.
    *   **Cold Advisories (&lt;10°C)**: Advises layering up and wearing warm clothes.
    *   **High Wind Alerts (&gt;25 km/h)**: Recommends avoiding lightweight outdoor activities.
    *   **Pleasant Conditions**: Recommends taking advantage of lovely mild weather for outdoor plans.

### Error Handling
*   Gracefully intercepts missing or invalid city queries (e.g., "abcdxyz123") with clear instructions to input a valid city.
*   Gracefully handles internet disruptions or server offline states with friendly retry configurations.

---

## APIs Used

### Open-Meteo Geocoding API
*   **URL**: `https://geocoding-api.open-meteo.com/v1/search?name={CITY}&count=1`
*   **Purpose**: Resolves city names to latitude and longitude coordinates.

### Open-Meteo Forecast API
*   **URL**: `https://api.open-meteo.com/v1/forecast?latitude={LAT}&longitude={LNG}&current_weather=true&current=relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max&timezone=auto`
*   **Purpose**: Returns current weather parameters, humidity measurements, and the 7-day extended forecast.

---

## Installation

### Prerequisites
*   Node.js v18 or newer
*   npm or another package manager

### Steps
1.  **Install dependencies**:
    ```bash
    npm install
    ```
2.  **Start development server**:
    ```bash
    npm run dev
    ```
3.  Open the application in your browser at:
    `http://localhost:3000`

---

## Production Build

Compile the application for production deployment:
```bash
npm run build
```
This produces optimized static assets in the `dist/` directory.

---

## Cloudflare Pages Deployment

### 1. Push to GitHub
Create a GitHub repository and push your project structure:
```bash
git init
git add .
git commit -m "Initial commit of Weather Intelligence Dashboard"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Connect to Cloudflare Pages
1.  Log in to the [Cloudflare Dashboard](https://dash.cloudflare.com/).
2.  Navigate to **Workers & Pages** -> **Create Application** -> **Pages** -> **Connect to Git**.
3.  Authorize Cloudflare to access your GitHub account and select your repository.

### 3. Build Settings Configuration
Configure your build parameters as follows:
*   **Framework Preset**: `Vite`
*   **Build Command**: `npm run build`
*   **Output Directory**: `dist`
*   **Node.js Version**: `20` (Recommended)

Click **Save and Deploy**. Cloudflare will automatically build and distribute your weather dashboard to a production-ready `.pages.dev` subdomain.
