import React from 'react';
import type { Trade } from '../../cv-data';

// One geometric sign per trade: square = sistemi, triangle = metodo, circle = persone.
export const tradeLabel: Record<Trade, string> = {
  it: 'Sistemi informativi',
  method: 'Metodo',
  people: 'Persone',
};

const fill: Record<Trade, string> = {
  it: 'fill-cobalt',
  method: 'fill-ochre',
  people: 'fill-vermilion',
};

interface ShapeProps {
  trade: Trade;
  className?: string;
  title?: string;
}

const Shape: React.FC<ShapeProps> = ({ trade, className = 'h-4 w-4', title }) => (
  <svg viewBox="0 0 20 20" className={`shrink-0 ${className}`} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
    {title && <title>{title}</title>}
    {trade === 'it' && <rect x="2" y="2" width="16" height="16" className={fill.it} />}
    {trade === 'method' && <polygon points="10,1.5 19,18.5 1,18.5" className={fill.method} />}
    {trade === 'people' && <circle cx="10" cy="10" r="8.5" className={fill.people} />}
  </svg>
);

export default Shape;
