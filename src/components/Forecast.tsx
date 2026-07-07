/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, Umbrella, ArrowDown, ArrowUp } from 'lucide-react';
import { WeatherData } from '../types';
import { getWeatherCodeDetails, formatDate } from '../utils';
import WeatherIcon from './WeatherIcon';

interface ForecastProps {
  weather: WeatherData;
}

export default function Forecast({ weather }: ForecastProps) {
  const { daily } = weather;

  // Prepare cards data
  const forecastDays = daily.time.map((time, idx) => {
    const code = daily.weathercode[idx];
    const details = getWeatherCodeDetails(code);
    return {
      date: time,
      maxTemp: daily.temperature_2m_max[idx],
      minTemp: daily.temperature_2m_min[idx],
      precipitation: daily.precipitation_probability_max[idx],
      code,
      details,
    };
  });

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm" id="forecast-card-container">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
            <Calendar size={20} />
          </div>
          <h3 className="text-xl font-bold font-display text-slate-800" id="forecast-heading">7-Day Forecast</h3>
        </div>
        <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100 px-3 py-1 rounded-full">
          Open-Meteo API
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4" id="forecast-days-grid">
        {forecastDays.map((day, idx) => {
          // Highlight today's card with a subtle border or badge
          const isToday = idx === 0;

          return (
            <div
              key={day.date}
              id={`forecast-day-card-${idx}`}
              className={`flex flex-col items-center justify-between p-4 rounded-2xl border transition-all hover:translate-y-[-4px] hover:shadow-xs text-center relative
                ${isToday
                  ? 'border-indigo-400 bg-indigo-50/15 shadow-2xs'
                  : 'border-slate-100 bg-white'
                }
              `}
            >
              {isToday && (
                <span className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-indigo-600 text-white text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full shadow-2xs">
                  Today
                </span>
              )}

              {/* Date */}
              <div className={`w-full ${isToday ? 'mt-4' : ''}`}>
                <span className="text-sm font-bold text-slate-800 block">
                  {formatDate(day.date).split(',')[0]}
                </span>
                <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">
                  {formatDate(day.date).split(',')[1]}
                </span>
              </div>

              {/* Weather Icon and Label */}
              <div className="my-5 flex flex-col items-center">
                <div className={`p-3.5 rounded-full bg-slate-50 text-slate-600 ${day.details.colorClass} mb-2`}>
                  <WeatherIcon name={day.details.iconName} size={28} />
                </div>
                <span className="text-xs font-semibold text-slate-600 max-w-[85px] truncate" title={day.details.label}>
                  {day.details.label}
                </span>
              </div>

              {/* Temp Min/Max */}
              <div className="w-full flex items-center justify-center gap-1.5 border-t border-slate-50 pt-3">
                <div className="flex items-center text-slate-800">
                  <ArrowUp size={10} className="text-red-500 mr-0.5 shrink-0" />
                  <span className="text-xs font-bold">{Math.round(day.maxTemp)}°</span>
                </div>
                <span className="text-slate-300 text-xs">/</span>
                <div className="flex items-center text-slate-500">
                  <ArrowDown size={10} className="text-blue-500 mr-0.5 shrink-0" />
                  <span className="text-xs font-medium">{Math.round(day.minTemp)}°</span>
                </div>
              </div>

              {/* Precipitation */}
              <div className="mt-2.5 flex items-center space-x-1 bg-blue-50/50 px-2 py-1 rounded-md w-full justify-center">
                <Umbrella size={10} className="text-blue-500 shrink-0" />
                <span className="text-[10px] font-semibold text-blue-600">
                  {day.precipitation}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
