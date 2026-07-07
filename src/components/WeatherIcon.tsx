/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import * as Icons from 'lucide-react';

interface WeatherIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function WeatherIcon({ name, className = '', size = 24 }: WeatherIconProps) {
  // Get the icon component from lucide-react dynamically
  const IconComponent = (Icons as any)[name];

  if (!IconComponent) {
    // Fallback to Cloud icon if named icon is not found
    return <Icons.Cloud className={className} size={size} id={`fallback-cloud-${name}`} />;
  }

  return <IconComponent className={className} size={size} id={`icon-${name}`} />;
}
