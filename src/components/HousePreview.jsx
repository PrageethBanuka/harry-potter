import React from 'react';
import PropTypes from 'prop-types';

export default function HousePreview({ iconSrc, color, onChoose, alt = '' }) {
  return (
    <button
      onClick={onChoose}
      className="group inline-flex items-center justify-center bg-transparent p-0 transition"
      aria-label={alt}
    >
      <span
        aria-hidden
        className="block w-24 h-24 group-hover:scale-105 transition-transform"
        style={{
          // Use provided color to allow themed previews; fallback transparency can be applied upstream if desired
          backgroundColor: color,
          WebkitMaskImage: `url(${iconSrc})`,
          maskImage: `url(${iconSrc})`,
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskType: 'luminance',
          maskType: 'luminance',
          opacity: 0.2,
        }}
      >
        {/* Fallback img if masking fails */}
        <img
          src={iconSrc}
          alt=""
          className="w-full h-full object-contain opacity-0 group-[&:hover>span>img]:opacity-10"
          aria-hidden
        />
      </span>
    </button>
  );
}

HousePreview.propTypes = {
  iconSrc: PropTypes.string.isRequired,
  color: PropTypes.string.isRequired,
  onChoose: PropTypes.func.isRequired,
  alt: PropTypes.string,
};
