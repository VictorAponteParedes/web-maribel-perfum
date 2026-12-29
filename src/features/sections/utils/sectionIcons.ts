import React from 'react';
import {
  Sparkles,
  Flame,
  Tag,
  Percent,
  Gift,
  Baby,
  Star,
  Heart,
} from 'lucide-react';
import { WebSectionIcon } from '../types/section.types';

const SECTION_ICON_MAP: Record<
  Exclude<WebSectionIcon, 'none'>,
  React.FC<{ className?: string }>
> = {
  sparkles: Sparkles,
  flame: Flame,
  tag: Tag,
  percent: Percent,
  gift: Gift,
  baby: Baby,
  star: Star,
  heart: Heart,
};

export const getSectionIconComponent = (
  icon?: string
): React.FC<{ className?: string }> | null => {
  if (!icon || icon === 'none') return null;
  return SECTION_ICON_MAP[icon as Exclude<WebSectionIcon, 'none'>] || null;
};
