/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WeatherData, Recommendation } from './types';

// WMO Weather Code Mapping
export interface WeatherCodeDetails {
  label: string;
  iconName: string;
  bgGradient: string; // Tailwind gradient classes for beautiful background
  colorClass: string; // Tailwind text color class for icons
}

export function getWeatherCodeDetails(code: number): WeatherCodeDetails {
  // Map WMO codes to friendly text and lucide icon names
  switch (code) {
    case 0:
      return {
        label: 'Clear Sky',
        iconName: 'Sun',
        bgGradient: 'from-amber-400 to-orange-500',
        colorClass: 'text-amber-500',
      };
    case 1:
      return {
        label: 'Mainly Clear',
        iconName: 'SunDim',
        bgGradient: 'from-amber-300 to-amber-500',
        colorClass: 'text-amber-400',
      };
    case 2:
      return {
        label: 'Partly Cloudy',
        iconName: 'CloudSun',
        bgGradient: 'from-blue-400 to-indigo-500',
        colorClass: 'text-blue-400',
      };
    case 3:
      return {
        label: 'Overcast',
        iconName: 'Cloud',
        bgGradient: 'from-slate-400 to-slate-600',
        colorClass: 'text-slate-500',
      };
    case 45:
    case 48:
      return {
        label: 'Foggy',
        iconName: 'CloudFog',
        bgGradient: 'from-slate-300 to-zinc-500',
        colorClass: 'text-zinc-400',
      };
    case 51:
    case 53:
    case 55:
      return {
        label: 'Drizzle',
        iconName: 'CloudDrizzle',
        bgGradient: 'from-cyan-400 to-blue-500',
        colorClass: 'text-cyan-400',
      };
    case 56:
    case 57:
      return {
        label: 'Freezing Drizzle',
        iconName: 'CloudSnow',
        bgGradient: 'from-cyan-300 to-blue-400',
        colorClass: 'text-cyan-300',
      };
    case 61:
    case 63:
    case 65:
      return {
        label: 'Rainy',
        iconName: 'CloudRain',
        bgGradient: 'from-blue-500 to-slate-700',
        colorClass: 'text-blue-500',
      };
    case 66:
    case 67:
      return {
        label: 'Freezing Rain',
        iconName: 'CloudHail',
        bgGradient: 'from-cyan-400 to-slate-600',
        colorClass: 'text-cyan-500',
      };
    case 71:
    case 73:
    case 75:
      return {
        label: 'Snowing',
        iconName: 'Snowflake',
        bgGradient: 'from-sky-300 to-blue-500',
        colorClass: 'text-sky-400',
      };
    case 77:
      return {
        label: 'Snow Grains',
        iconName: 'Snowflake',
        bgGradient: 'from-sky-200 to-slate-400',
        colorClass: 'text-sky-300',
      };
    case 80:
    case 81:
    case 82:
      return {
        label: 'Rain Showers',
        iconName: 'CloudLightning',
        bgGradient: 'from-indigo-500 to-slate-800',
        colorClass: 'text-indigo-400',
      };
    case 85:
    case 86:
      return {
        label: 'Snow Showers',
        iconName: 'Snowflake',
        bgGradient: 'from-sky-400 to-indigo-600',
        colorClass: 'text-sky-400',
      };
    case 95:
      return {
        label: 'Thunderstorm',
        iconName: 'CloudLightning',
        bgGradient: 'from-amber-600 to-slate-900',
        colorClass: 'text-amber-500',
      };
    case 96:
    case 99:
      return {
        label: 'Severe Thunderstorm',
        iconName: 'CloudLightning',
        bgGradient: 'from-red-600 to-slate-950',
        colorClass: 'text-red-500',
      };
    default:
      return {
        label: 'Unknown Weather',
        iconName: 'Cloud',
        bgGradient: 'from-slate-400 to-slate-600',
        colorClass: 'text-slate-400',
      };
  }
}

export function generateRecommendations(weather: WeatherData): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const currentTemp = weather.current_weather.temperature;
  const windSpeed = weather.current_weather.windspeed;
  const currentCode = weather.current_weather.weathercode;
  const todayMaxPrecipProb = weather.daily.precipitation_probability_max?.[0] ?? 0;
  
  // Rain expected recommendation
  const isRainCode = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99].includes(currentCode);
  if (isRainCode || todayMaxPrecipProb > 40) {
    recommendations.push({
      id: 'rain',
      title: 'Carry an umbrella',
      description: `Rain or showers are expected (probability: ${todayMaxPrecipProb}%). Grab an umbrella or raincoat before heading out.`,
      type: 'danger',
      iconName: 'Umbrella',
    });
  }

  // Hot temp recommendation
  if (currentTemp > 30) {
    recommendations.push({
      id: 'hot',
      title: 'Stay hydrated',
      description: `It is hot outside (${currentTemp}°C). Drink plenty of water, wear sunscreen, and avoid direct midday sun if possible.`,
      type: 'warning',
      iconName: 'Flame',
    });
  }

  // Cold temp recommendation
  if (currentTemp < 10) {
    recommendations.push({
      id: 'cold',
      title: 'Wear warm clothes',
      description: `The air is chilly (${currentTemp}°C). Bundle up in warm layers, and wear a jacket or coat to keep cozy.`,
      type: 'info',
      iconName: 'ThermometerSnowflake',
    });
  }

  // High wind recommendation
  if (windSpeed > 25) {
    recommendations.push({
      id: 'wind',
      title: 'Avoid lightweight outdoor activities',
      description: `Strong gusts of wind detected (${windSpeed} km/h). Secure lightweight items and exercise caution with outdoor setups.`,
      type: 'warning',
      iconName: 'Wind',
    });
  }

  // Pleasant weather recommendation (Only add if no major weather hazards are present)
  const hasHazards = isRainCode || currentTemp > 30 || currentTemp < 10 || windSpeed > 25;
  if (!hasHazards && currentTemp >= 15 && currentTemp <= 25 && todayMaxPrecipProb <= 20) {
    recommendations.push({
      id: 'pleasant',
      title: 'Great day for outdoor plans',
      description: `Conditions are absolutely pleasant (${currentTemp}°C with calm winds). It's a wonderful day for a walk, park visit, or outdoor activities.`,
      type: 'success',
      iconName: 'Smile',
    });
  }

  // If no specific conditions are hit, offer a neutral default recommendation
  if (recommendations.length === 0) {
    recommendations.push({
      id: 'general',
      title: 'Mild weather conditions',
      description: `The current weather is stable at ${currentTemp}°C. Perfect for regular routines and standard indoor/outdoor plans.`,
      type: 'neutral',
      iconName: 'Compass',
    });
  }

  return recommendations;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}
