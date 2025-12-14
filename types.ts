import { ReactNode } from 'react';

export interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export interface ImpactMetric {
  label: string;
  value: number;
  suffix: string;
  description: string;
}

export interface CardProps {
  title: string;
  description: string;
  icon: ReactNode;
  image?: string;
}
