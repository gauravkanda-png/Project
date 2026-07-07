/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { Recommendation } from '../types';
import WeatherIcon from './WeatherIcon';

interface PlanningRecommendationsProps {
  recommendations: Recommendation[];
}

export default function PlanningRecommendations({ recommendations }: PlanningRecommendationsProps) {
  // Styles based on recommendation types
  const typeStyles = {
    neutral: {
      border: 'border-slate-100 bg-slate-50/50 text-slate-700',
      iconBg: 'bg-slate-100 text-slate-600',
      tag: 'bg-slate-200/60 text-slate-600',
    },
    success: {
      border: 'border-emerald-100 bg-emerald-50/20 text-emerald-800',
      iconBg: 'bg-emerald-100/60 text-emerald-600',
      tag: 'bg-emerald-100 text-emerald-700',
    },
    info: {
      border: 'border-sky-100 bg-sky-50/20 text-sky-800',
      iconBg: 'bg-sky-100/60 text-sky-600',
      tag: 'bg-sky-100 text-sky-700',
    },
    warning: {
      border: 'border-amber-100 bg-amber-50/20 text-amber-800',
      iconBg: 'bg-amber-100/60 text-amber-600',
      tag: 'bg-amber-100 text-amber-700',
    },
    danger: {
      border: 'border-red-100 bg-red-50/20 text-red-800',
      iconBg: 'bg-red-100/60 text-red-600',
      tag: 'bg-red-100 text-red-700',
    },
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm" id="recommendations-container">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
          <Sparkles size={20} />
        </div>
        <h3 className="text-xl font-bold font-display text-slate-800" id="recommendations-heading">Planning Recommendations</h3>
      </div>

      <div className="space-y-4" id="recommendations-list">
        {recommendations.map((rec) => {
          const style = typeStyles[rec.type] || typeStyles.neutral;

          return (
            <div
              key={rec.id}
              id={`recommendation-item-${rec.id}`}
              className={`flex items-start gap-4 p-5 rounded-2xl border transition-all ${style.border}`}
            >
              {/* Icon Container */}
              <div className={`p-3.5 rounded-xl shrink-0 ${style.iconBg}`} id={`recommendation-icon-${rec.id}`}>
                <WeatherIcon name={rec.iconName} size={22} />
              </div>

              {/* Text Context */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h4 className="font-bold text-slate-800 text-sm md:text-base leading-tight">
                    {rec.title}
                  </h4>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${style.tag}`}>
                    {rec.type === 'danger' ? 'Urgent' : rec.type === 'neutral' ? 'General' : rec.type}
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {rec.description}
                </p>
              </div>

              {/* Checkmark indicator for neatness */}
              <div className="hidden sm:block text-slate-300">
                <CheckCircle2 size={18} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
