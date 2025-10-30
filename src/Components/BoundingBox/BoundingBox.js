import React from 'react';
import './BoundingBox.css';

const BoundingBox = ({ detection, imageDimensions }) => {
  const { x, y, width, height, text, confidence } = detection;
  
  return (
    <div 
      className="bounding-box"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        width: `${width}px`,
        height: `${height}px`,
      }}
    >
      <div className="bounding-box-label">
        {text} ({(confidence * 100).toFixed(1)}%)
      </div>
    </div>
  );
};

export default BoundingBox;