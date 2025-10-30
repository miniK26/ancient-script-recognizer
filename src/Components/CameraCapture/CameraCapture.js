// src/components/CameraCapture/CameraCapture.js
import React, { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import './CameraCapture.css';

const CameraCapture = ({ onImageCapture }) => {
  const webcamRef = useRef(null);
  const [isCameraActive, setIsCameraActive] = useState(false);

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: "environment"
  };

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    onImageCapture(imageSrc);
    setIsCameraActive(false);
  }, [webcamRef, onImageCapture]);

  const startCamera = () => {
    setIsCameraActive(true);
  };

  const stopCamera = () => {
    setIsCameraActive(false);
  };

  return (
    <div className="camera-capture">
      {!isCameraActive ? (
        <div className="camera-placeholder">
          <button onClick={startCamera} className="camera-button">
            📷 Open Camera
          </button>
        </div>
      ) : (
        <div className="camera-active">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={videoConstraints}
            className="webcam-view"
          />
          <div className="camera-controls">
            <button onClick={capture} className="capture-button">
              📸 Capture
            </button>
            <button onClick={stopCamera} className="stop-button">
              ❌ Stop
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CameraCapture;