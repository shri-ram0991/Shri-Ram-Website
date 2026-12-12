import React from 'react';
import {
  Home,
  Utensils,
  Shirt,
  Stethoscope,
  Pill,
  HeartHandshake,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { ServiceIconName } from '@/data/services';

const iconMap = {
  Home,
  Utensils,
  Shirt,
  Stethoscope,
  Pill,
  HeartHandshake,
  ShieldCheck,
  Sun,
} as const;

export function ServiceIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" />;
}
