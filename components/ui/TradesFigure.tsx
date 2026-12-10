import React, { useId } from 'react';

// Three inks overprinted: where two trades meet, a third colour appears.
// Overlaps are drawn as clipped shapes (not blend modes) so they survive PDF export and dark mode.
const C = {
  cobalt: '#2346C8',
  ochre: '#F2B705',
  vermilion: '#CF341E',
  cobaltOchre: '#1E7A4C',
  cobaltVermilion: '#3A1D5C',
  ochreVermilion: '#E8660A',
  all: '#141416',
};

const square = { x: 34, y: 118, width: 186, height: 186 };
const triangle = '196,18 336,262 56,262';
const circle = { cx: 268, cy: 214, r: 104 };

const TradesFigure: React.FC<{ className?: string }> = ({ className = '' }) => {
  const id = useId().replace(/:/g, '');
  const sq = `sq-${id}`;
  const tri = `tri-${id}`;
  return (
    <svg viewBox="0 0 400 340" className={className} aria-hidden="true">
      <defs>
        <clipPath id={sq}><rect {...square} /></clipPath>
        <clipPath id={tri}><polygon points={triangle} /></clipPath>
      </defs>
      <g className="assemble">
        <rect {...square} fill={C.cobalt} />
        <polygon points={triangle} fill={C.ochre} />
        <circle {...circle} fill={C.vermilion} />
        <g>
          <g clipPath={`url(#${sq})`}><polygon points={triangle} fill={C.cobaltOchre} /></g>
          <g clipPath={`url(#${sq})`}><circle {...circle} fill={C.cobaltVermilion} /></g>
          <g clipPath={`url(#${tri})`}><circle {...circle} fill={C.ochreVermilion} /></g>
          <g clipPath={`url(#${sq})`}><g clipPath={`url(#${tri})`}><circle {...circle} fill={C.all} className="dark:fill-[#F0EFE9]" /></g></g>
        </g>
      </g>
    </svg>
  );
};

export default TradesFigure;
