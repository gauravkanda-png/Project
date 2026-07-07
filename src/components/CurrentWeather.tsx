/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, Navigation, Wind, Droplets, Compass, Thermometer } from 'lucide-react';
import { CityInfo, WeatherData } from '../types';
import { getWeatherCodeDetails, formatDate } from '../utils';
import WeatherIcon from './WeatherIcon';

interface CurrentWeatherProps {
  city: CityInfo;
  weather: WeatherData;
  humidity?: number | null;
}

export default function CurrentWeather({ city, weather, humidity }: CurrentWeatherProps) {
  const current = weather.current_weather;
  const details = getWeatherCodeDetails(current.weathercode);

  // Format local time nicely
  const formatTime = (timeStr: string) => {
    try {
      const date = new Date(timeStr);
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    } catch (e) {
      return timeStr;
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden" id="current-weather-card">
      {/* Top Banner with dynamic gradient based on weather code */}
      <div className={`bg-gradient-to-r ${details.bgGradient} p-8 text-white relative`} id="current-weather-banner">
        {/* Dynamic decorative cloud/sun in background */}
        <div className="absolute right-0 bottom-0 opacity-15 transform translate-y-4 translate-x-4">
          <WeatherIcon name={details.iconName} size={180} />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between relative z-10 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-white/85 text-xs font-mono tracking-wider uppercase mb-1 bg-white/10 px-3 py-1 rounded-full w-fit">
              <MapPin size={12} />
              <span>
                {city.latitude.toFixed(4)}°N, {city.longitude.toFixed(4)}°E
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold font-display tracking-tight" id="city-title">
              {city.name}
            </h2>
            <p className="text-white/90 text-sm font-medium mt-1">
              {city.admin1 ? `${city.admin1}, ` : ''}
              {city.country || ''}
            </p>
          </div>

          <div className="text-left md:text-right">
            <span className="text-sm font-semibold tracking-wide text-white/80 block">
              {formatDate(current.time)}
            </span>
            <span className="text-xs font-medium text-white/70 block mt-0.5">
              Local Time: {formatTime(current.time)}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between relative z-10 gap-6">
          <div className="flex items-center space-x-5">
            <div className="bg-white/15 p-4 rounded-2xl backdrop-blur-xs flex items-center justify-center">
              <WeatherIcon name={details.iconName} className="text-white" size={48} />
            </div>
            <div>
              <span className="text-5xl md:text-6xl font-bold tracking-tight font-display flex items-start" id="current-temp">
                {Math.round(current.temperature)}
                <span className="text-2xl md:text-3xl font-light mt-1">°C</span>
              </span>
              <span className="text-sm font-semibold tracking-wide text-white/90 block mt-1 uppercase" id="weather-description">
                {details.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of weather metrics */}
      <div className="p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-50/50" id="current-weather-metrics">
        {/* Metric 1: Wind Speed */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center space-x-4 shadow-3xs" id="metric-wind">
          <div className="bg-sky-50 text-sky-600 p-3 rounded-xl">
            <Wind size={20} />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-bold tracking-wide uppercase block">Wind Speed</span>
            <span className="text-lg font-bold text-slate-800" id="wind-speed">
              {current.windspeed} <span className="text-xs font-semibold text-slate-500">km/h</span>
            </span>
          </div>
        </div>

        {/* Metric 2: Humidity */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center space-x-4 shadow-3xs" id="metric-humidity">
          <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
            <Droplets size={20} />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-bold tracking-wide uppercase block">Humidity</span>
            <span className="text-lg font-bold text-slate-800" id="humidity-value">
              {humidity !== undefined && humidity !== null ? `${humidity}%` : 'N/A'}
            </span>
          </div>
        </div>

        {/* Metric 3: Wind Direction */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center space-x-4 shadow-3xs" id="metric-wind-dir">
          <div className="bg-indigo-50 text-indigo-600 p-3 rounded-xl">
            <Compass size={20} />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-bold tracking-wide uppercase block">Wind Dir</span>
            <span className="text-lg font-bold text-slate-800" id="wind-direction">
              {current.winddirection}°
            </span>
          </div>
        </div>

        {/* Metric 4: Elevation */}
        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex items-center space-x-4 shadow-3xs" id="metric-elevation">
          <div className="bg-emerald-50 text-emerald-600 p-3 rounded-xl">
            <Navigation size={20} className="rotate-45" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-bold tracking-wide uppercase block">Elevation</span>
            <span className="text-lg font-bold text-slate-800" id="elevation-value">
              {city.elevation !== undefined ? `${city.elevation}m` : 'Sea Level'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
