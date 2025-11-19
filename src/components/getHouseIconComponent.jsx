// Provides a renderHouseIcon helper returning an <img> for the given house key.
// Using public SVG assets in /public/images/Houses/100.
// In future this can be replaced with inline SVG components for dynamic coloring.
import React from 'react';
import PropTypes from 'prop-types';

const HOUSE_FILE_MAP = {
  gryffindor: 'icons8-hogwarts-legacy-gryffindor-100.svg',
  hufflepuff: 'icons8-hogwarts-legacy-hufflepuff-100.svg',
  ravenclaw: 'icons8-hogwarts-legacy-ravenclaw-100.svg',
  slytherin: 'icons8-hogwarts-legacy-slytherin-100.svg',
};

export function renderHouseIcon(key, { size = 48 } = {}) {
  const file = HOUSE_FILE_MAP[key];
  if (!file) return null;
  // Currently returns the raw multicolor SVG asset.
  return (
    <img
      src={`/images/Houses/100/${file}`}
      width={size}
      height={size}
      alt={key.charAt(0).toUpperCase() + key.slice(1) + ' house crest'}
      style={{ display: 'block' }}
      loading="lazy"
    />
  );
}

renderHouseIcon.propTypes = {
  key: PropTypes.oneOf(Object.keys(HOUSE_FILE_MAP)),
  size: PropTypes.number,
};

export const HOUSE_FILE_KEYS = Object.keys(HOUSE_FILE_MAP);
