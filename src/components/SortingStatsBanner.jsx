import React from 'react';
// Removed unused HousePreview import
import PropTypes from 'prop-types';

// Static placeholder stats; wire real data later via props or fetch.
const DEFAULT_STATS = [
  {
    key: 'gryffindor',
    name: 'Gryffindor',
    percent: 26,
    color: '#7F0909',
    icon: '/images/Houses/100/icons8-hogwarts-legacy-gryffindor-100.svg',
  },
  {
    key: 'ravenclaw',
    name: 'Ravenclaw',
    percent: 27,
    color: '#0E1A40',
    icon: '/images/Houses/100/icons8-hogwarts-legacy-ravenclaw-100.svg',
  },
  {
    key: 'hufflepuff',
    name: 'Hufflepuff',
    percent: 25,
    color: '#EEE117',
    icon: '/images/Houses/100/icons8-hogwarts-legacy-hufflepuff-100.svg',
  },
  {
    key: 'slytherin',
    name: 'Slytherin',
    percent: 22,
    color: '#1A472A',
    icon: '/images/Houses/100/icons8-hogwarts-legacy-slytherin-100.svg',
  },
];

export default function SortingStatsBanner({ stats = DEFAULT_STATS, onSelectHouse }) {
  return (
    <section className="relative mt-16 flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-20">
      {/* Left: Banners + 'Sorted Today' label */}
      <div className="flex-1 w-full">
        <div className="relative flex items-end justify-between gap-4 px-2 lg:px-4">
          {/* Decorative top rule & label */}
          <div className="absolute -top-10 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-indigo-600/60 to-transparent" />
          <div className="absolute -top-14 left-1/2 -translate-x-1/2">
            <div className="group relative">
              <div className="px-10 py-3 rounded-md bg-[#08153a] border border-indigo-400/60 shadow-[0_0_0_3px_rgba(15,23,42,0.6)]">
                <span className="text-sm tracking-wide font-semibold text-indigo-100">SORTED TODAY</span>
              </div>
              <div className="absolute inset-0 rounded-md ring-2 ring-indigo-300/40 pointer-events-none" />
            </div>
          </div>
          {stats.map(h => (
            <HouseBanner key={h.key} house={h} onSelect={onSelectHouse} />
          ))}
        </div>
      </div>
      {/* Right: Heading + CTA */}
      <div className="flex-none w-full lg:w-auto lg:max-w-md space-y-6">
        <h2 className="text-3xl lg:text-5xl font-bold leading-tight text-white">
          WHAT'S YOUR <br className="hidden sm:block" /> HOGWARTS HOUSE?
        </h2>
        <button className="px-8 py-4 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white font-semibold tracking-wide text-sm shadow-lg shadow-indigo-700/30 transition">
          GET SORTED NOW
        </button>
      </div>
    </section>
  );
}

function HouseBanner({ house, onSelect }) {
  const { name, percent, color, icon } = house;
  return (
    <div className="flex flex-col items-center w-28 lg:w-32">
      {/* Banner shape */}
      <button
        onClick={() => onSelect?.(house.key)}
        className="relative group w-full"
        aria-label={name}
      >
        <div
          className="relative w-full aspect-3/4 flex items-center justify-center"
        >
          {/* The banner background using gradients */}
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%)',
              background: `linear-gradient(135deg, ${shade(color,0.25)} 0%, ${shade(color,-0.1)} 60%)`,
              boxShadow: `0 8px 18px -6px ${shade(color,-0.55)}, inset 0 0 0 2px ${tint(color,0.05)}`,
              borderRadius: '4px'
            }}
          />
          {/* Icon mask */}
          <span
            className="relative block w-14 h-14"
            style={{
              backgroundColor: tint(color,0.2),
              WebkitMaskImage: `url(${icon})`,
              maskImage: `url(${icon})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskType: 'luminance',
              maskType: 'luminance',
              filter: 'drop-shadow(0 0 4px rgba(0,0,0,0.4))',
            }}
          >
            <img src={icon} alt="" className="w-full h-full object-contain opacity-0" aria-hidden />
          </span>
          {/* Border outline */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              clipPath: 'polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%)',
              boxShadow: `inset 0 0 0 3px ${shade(color,-0.45)}, 0 0 0 1px ${tint(color,0.15)}`,
              borderRadius: '4px'
            }}
          />
        </div>
      </button>
      <div className="mt-3 text-center">
        <div className="text-sm font-medium text-white">{name}</div>
        <div className="text-lg font-semibold tracking-wide text-gray-300">{percent}%</div>
      </div>
    </div>
  );
}

// Simple shade/tint helpers for inline styling.
function shade(hex, amt) {
  return adjust(hex, amt);
}
function tint(hex, amt) {
  return adjust(hex, amt);
}
function adjust(hex, amt) {
  // naive: parse hex and adjust lightness
  const h = hex.replace('#','');
  const num = Number.parseInt(h,16);
  let r = (num >> 16) & 255;
  let g = (num >> 8) & 255;
  let b = num & 255;
  r = clamp(r + r * amt,0,255); g = clamp(g + g * amt,0,255); b = clamp(b + b * amt,0,255);
  const toHex = (v) => v.toString(16).padStart(2,'0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
function clamp(v,min,max){ return Math.min(Math.max(v,min),max); }

SortingStatsBanner.propTypes = {
  stats: PropTypes.arrayOf(PropTypes.shape({
    key: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    percent: PropTypes.number.isRequired,
    color: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
  })),
  onSelectHouse: PropTypes.func,
};

HouseBanner.propTypes = {
  house: PropTypes.shape({
    key: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    percent: PropTypes.number.isRequired,
    color: PropTypes.string.isRequired,
    icon: PropTypes.string.isRequired,
  }).isRequired,
  onSelect: PropTypes.func,
};
