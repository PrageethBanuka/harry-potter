import React from 'react';
import './StarBorder.css';
import PropTypes from 'prop-types';

const StarBorder = ({
  as = 'button', // element tag or component to render
  className = '',
  color = 'white',
  speed = '6s',
  thickness = 1,
  textColor = 'white',
  children,
  ...rest
}) => {
  const Element = as; // normalize tag/component usage so ESLint sees the variable
  return (
    <Element
      className={`star-border-container ${className}`}
      style={{
        padding: `${thickness}px 0`,
        ...rest.style
      }}
      {...rest}
    >
      <div
        className="border-gradient-bottom"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed
        }}
      ></div>
      <div
        className="border-gradient-top"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 10%)`,
          animationDuration: speed
        }}
      ></div>
      <div className="inner-content" style={textColor ? { color: textColor } : undefined}>{children}</div>
    </Element>
  );
};

StarBorder.propTypes = {
  as: PropTypes.elementType,
  className: PropTypes.string,
  color: PropTypes.string,
  speed: PropTypes.string,
  thickness: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  textColor: PropTypes.string,
  children: PropTypes.node,
};

export default StarBorder;
