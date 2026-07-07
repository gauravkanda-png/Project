/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Search, MapPin, History, X } from 'lucide-react';

interface WeatherSearchProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
  error: string | null;
}

const PRESET_CITIES = ['London', 'Delhi', 'New York', 'Tokyo'];

export default function WeatherSearch({ onSearch, isLoading, error }: WeatherSearchProps) {
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load recent searches on mount
  useEffect(() => {
    const saved = localStorage.getItem('weather_recent_searches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        // Ignore JSON parse errors
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    
    onSearch(trimmed);
    saveRecentSearch(trimmed);
  };

  const saveRecentSearch = (city: string) => {
    const formattedCity = city.charAt(0).toUpperCase() + city.slice(1).toLowerCase();
    const filtered = recentSearches.filter((s) => s.toLowerCase() !== city.toLowerCase());
    const updated = [formattedCity, ...filtered].slice(0, 5); // Max 5 recent searches
    setRecentSearches(updated);
    localStorage.setItem('weather_recent_searches', JSON.stringify(updated));
  };

  const handleClearRecent = (city: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = recentSearches.filter((s) => s !== city);
    setRecentSearches(updated);
    localStorage.setItem('weather_recent_searches', JSON.stringify(updated));
  };

  return (
    <div className="w-full" id="weather-search-container">
      <form onSubmit={handleSubmit} className="relative w-full">
        <div className="relative flex items-center">
          <Search className="absolute left-4 text-slate-400" size={20} />
          <input
            id="city-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search city (e.g. London, Delhi, Tokyo...)"
            disabled={isLoading}
            className={`w-full py-4.5 pl-12 pr-32 bg-white border rounded-2xl text-slate-800 placeholder-slate-400 font-medium shadow-sm transition-all outline-hidden
              ${error 
                ? 'border-red-300 focus:border-red-500 focus:ring-3 focus:ring-red-100' 
                : 'border-slate-200 focus:border-indigo-500 focus:ring-3 focus:ring-indigo-100'
              }
            `}
          />
          <button
            id="search-submit-btn"
            type="submit"
            disabled={isLoading || !query.trim()}
            className="absolute right-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 text-white font-medium rounded-xl shadow-xs transition-colors cursor-pointer text-sm"
          >
            {isLoading ? (
              <div className="flex items-center space-x-2">
                <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                <span>Searching</span>
              </div>
            ) : (
              'Search'
            )}
          </button>
        </div>
      </form>

      {/* Preset/Quick Search Cities */}
      <div className="mt-4 flex flex-wrap items-center gap-2" id="preset-cities-container">
        <span className="text-xs text-slate-400 font-medium flex items-center mr-1">
          <MapPin size={12} className="mr-1" /> Quick Select:
        </span>
        {PRESET_CITIES.map((city) => (
          <button
            key={city}
            id={`preset-${city.toLowerCase()}`}
            onClick={() => {
              setQuery(city);
              onSearch(city);
              saveRecentSearch(city);
            }}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 hover:text-slate-900 text-slate-600 rounded-full text-xs font-semibold cursor-pointer transition-colors"
          >
            {city}
          </button>
        ))}
      </div>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2" id="recent-searches-container">
          <span className="text-xs text-slate-400 font-medium flex items-center mr-1">
            <History size={12} className="mr-1" /> Recent:
          </span>
          {recentSearches.map((city) => (
            <div
              key={city}
              id={`recent-item-${city.toLowerCase()}`}
              onClick={() => {
                setQuery(city);
                onSearch(city);
                saveRecentSearch(city);
              }}
              className="flex items-center bg-white border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-800 rounded-full px-3 py-1 text-xs font-medium cursor-pointer transition-colors shadow-2xs group"
            >
              <span>{city}</span>
              <button
                id={`clear-recent-${city.toLowerCase()}`}
                type="button"
                onClick={(e) => handleClearRecent(city, e)}
                className="ml-1.5 text-slate-400 hover:text-red-500 rounded-full transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
