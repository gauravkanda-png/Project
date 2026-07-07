/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CloudSun, Sparkles, RefreshCw, AlertTriangle, WifiOff, HelpCircle } from 'lucide-react';
import WeatherSearch from './components/WeatherSearch';
import CurrentWeather from './components/CurrentWeather';
import PlanningRecommendations from './components/PlanningRecommendations';
import Forecast from './components/Forecast';
import { CityInfo, WeatherData, Recommendation } from './types';
import { generateRecommendations } from './utils';

export default function App() {
  const [city, setCity] = useState<CityInfo | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [humidity, setHumidity] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<'not_found' | 'network' | 'generic' | null>(null);

  // Initial load with a default city
  useEffect(() => {
    handleSearch('London');
  }, []);

  const handleSearch = async (cityName: string) => {
    if (!cityName.trim()) return;

    setIsLoading(true);
    setError(null);
    setErrorType(null);

    try {
      // Step 1: Call Geocoding API to find city coordinates
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`;
      const geoResponse = await fetch(geoUrl);
      
      if (!geoResponse.ok) {
        throw new Error('Geocoding service unavailable');
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError('City not found. Please enter a valid city.');
        setErrorType('not_found');
        setIsLoading(false);
        return;
      }

      const foundCity: CityInfo = geoData.results[0];

      // Step 2: Call Forecast API using coordinates
      // We request current weather parameters, daily forecast parameters, and relative humidity
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${foundCity.latitude}&longitude=${foundCity.longitude}&current_weather=true&current=relative_humidity_2m&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max&timezone=auto`;
      
      const forecastResponse = await fetch(forecastUrl);
      if (!forecastResponse.ok) {
        throw new Error('Weather forecast service unavailable');
      }

      const forecastData = await forecastResponse.json();

      // Retrieve relative humidity from current block if available, or fallback
      const currentHumidity = forecastData.current?.relative_humidity_2m ?? null;

      // Update States
      setCity(foundCity);
      setWeather(forecastData);
      setHumidity(currentHumidity);
    } catch (err: any) {
      console.error('Error fetching weather data:', err);
      
      // Check if user is offline or fetch failed (Network Error)
      if (!navigator.onLine || err.message === 'Failed to fetch') {
        setError('Unable to reach weather service. Please try again later.');
        setErrorType('network');
      } else {
        setError('An unexpected error occurred. Please try again.');
        setErrorType('generic');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Generate recommendations from current weather
  const recommendations: Recommendation[] = weather
    ? generateRecommendations(weather)
    : [];

  return (
    <div className="min-h-screen bg-slate-50/50 pb-16 font-sans antialiased text-slate-800" id="app-root">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-100 py-4 shadow-3xs" id="app-header">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-2xl flex items-center justify-center shadow-xs">
              <CloudSun size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold font-display tracking-tight text-slate-900 leading-tight">
                Weather Intelligence
              </h1>
              <span className="text-[10px] font-semibold text-slate-400 block tracking-wide uppercase">
                Predictive Action Dashboard
              </span>
            </div>
          </div>
          
          <button
            id="refresh-btn"
            onClick={() => city && handleSearch(city.name)}
            disabled={isLoading || !city}
            className="flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 hover:border-slate-300 disabled:opacity-40 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-800 cursor-pointer transition-all hover:bg-slate-50"
            title="Refresh current city"
          >
            <RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 mt-8 space-y-8" id="app-main-content">
        {/* Search Component */}
        <section className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6" id="search-section">
          <div className="md:max-w-md">
            <h2 className="text-2xl font-bold font-display text-slate-900 tracking-tight">
              Where would you like to plan?
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Enter any global city name to convert coordinates, pull localized forecasting datasets, and generate custom planning recommendations instantly.
            </p>
          </div>
          <div className="flex-1 max-w-xl w-full">
            <WeatherSearch onSearch={handleSearch} isLoading={isLoading} error={error} />
          </div>
        </section>

        {/* Loading Spinner Overlays */}
        {isLoading && !weather && (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm" id="global-loading">
            <div className="relative flex items-center justify-center">
              <span className="animate-ping absolute inline-flex h-12 w-12 rounded-full bg-indigo-400 opacity-20" />
              <div className="animate-spin h-10 w-10 border-4 border-indigo-600 border-t-transparent rounded-full" />
            </div>
            <p className="text-slate-500 font-medium text-sm mt-5 animate-pulse">
              Contacting weather servers and generating recommendations...
            </p>
          </div>
        )}

        {/* Error States */}
        {error && (
          <div
            id="error-banner"
            className={`flex flex-col sm:flex-row items-start gap-4 p-6 rounded-3xl border shadow-sm
              ${errorType === 'not_found'
                ? 'border-amber-100 bg-amber-50/20 text-amber-800'
                : 'border-red-100 bg-red-50/20 text-red-800'
              }
            `}
          >
            <div className={`p-3 rounded-xl shrink-0 ${errorType === 'not_found' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'}`}>
              {errorType === 'not_found' ? (
                <HelpCircle size={24} />
              ) : errorType === 'network' ? (
                <WifiOff size={24} />
              ) : (
                <AlertTriangle size={24} />
              )}
            </div>
            <div>
              <h4 className="font-bold text-slate-800 text-base mb-1" id="error-title">
                {errorType === 'not_found' 
                  ? 'City Not Found' 
                  : errorType === 'network' 
                    ? 'Connection Error' 
                    : 'Service Error'
                }
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed" id="error-desc">
                {error}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <button
                  id="error-retry-btn"
                  onClick={() => handleSearch('London')}
                  className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-lg shadow-2xs transition-colors cursor-pointer"
                >
                  Reset to London
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Weather View */}
        {!isLoading && city && weather && (
          <div className="space-y-8" id="weather-dashboard-view">
            {/* Row 1: Current Weather */}
            <section id="section-current-weather">
              <CurrentWeather city={city} weather={weather} humidity={humidity} />
            </section>

            {/* Row 2: Planning Recommendations & Action Guidance */}
            <section id="section-recommendations">
              <PlanningRecommendations recommendations={recommendations} />
            </section>

            {/* Row 3: 7-Day Forecasting Grid */}
            <section id="section-forecast">
              <Forecast weather={weather} />
            </section>
          </div>
        )}
      </main>

      {/* Footer Branding block */}
      <footer className="max-w-6xl mx-auto px-4 mt-16 border-t border-slate-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-xs font-medium" id="app-footer">
        <div>
          <span>© 2026 Weather Intelligence. Powered by </span>
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-500 hover:underline hover:text-indigo-600"
          >
            Open-Meteo APIs
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <span className="flex items-center bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full text-[10px] font-bold border border-emerald-100 uppercase tracking-wider">
            ● Services Operational
          </span>
          <span>No keys required</span>
        </div>
      </footer>
    </div>
  );
}
