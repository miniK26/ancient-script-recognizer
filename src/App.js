// src/App.js
import React, { useState, useRef } from 'react';
import CameraCapture from './Components/CameraCapture/CameraCapture';
import ImageUpload from './Components/ImageUpload/ImageUpload';
import ResultsDisplay from './Components/ResultsDisplay/ResultsDisplay';
import BoundingBox from './Components/BoundingBox/BoundingBox';
import PWAInstall from './Components/PWAInstall/PWAInstall';
import { useNetworkStatus } from './hooks/useNetworkStatus';
import './App.css';

function App() {
  const isOnline = useNetworkStatus();
  const [currentImage, setCurrentImage] = useState(null);
  const [detections, setDetections] = useState([]);
  const [recognizedText, setRecognizedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState('camera');
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const imageRef = useRef(null);

  const handleImageCapture = (imageSrc) => {
    setCurrentImage(imageSrc);
    processImage(imageSrc);
  };

  const handleImageUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setCurrentImage(e.target.result);
      processImage(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  // Add this function to handle image load
  const handleImageLoad = () => {
    if (imageRef.current) {
      const { clientWidth, clientHeight } = imageRef.current;
      setImageDimensions({
        width: clientWidth,
        height: clientHeight
      });
    }
  };

  const processImage = async (imageSrc) => {
    setIsProcessing(true);
    try {
      // Simulate OCR processing - replace with actual OCR service
      const mockDetections = [
        { x: 50, y: 50, width: 120, height: 40, text: 'Hieroglyph', confidence: 0.95 },
        { x: 150, y: 120, width: 140, height: 35, text: 'Ancient Text', confidence: 0.87 },
        { x: 80, y: 200, width: 160, height: 45, text: 'Cuneiform', confidence: 0.92 },
      ];
      
      const ancientTexts = [
  "Ancient hieroglyphs deciphered...",
  "Cuneiform script analysis complete...", 
  "Manuscript translation in progress...",
  "Symbolic patterns identified..."
];
const mockText = ancientTexts[Math.floor(Math.random() * ancientTexts.length)];
      
      setDetections(mockDetections);
      setRecognizedText(mockText);
    } catch (error) {
      console.error('Error processing image:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(recognizedText);
    alert('Text copied to clipboard!');
  };

  const handleExportResults = () => {
    const element = document.createElement('a');
    const file = new Blob([recognizedText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'ancient-script-results.txt';
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="app">
      {!isOnline && (
        <div className="offline-indicator">
          ⚠️ You are currently offline. Some features may be limited.
        </div>
      )}

      {/* Ink bleed spots */}
      <div className="ink-spot ink-spot-1"></div>
      <div className="ink-spot ink-spot-2"></div>
      
      <header className="app-header">
        <h1>Ancient Script Recognizer</h1>
        <p>Decipher ancient texts from images</p>
      </header>

      <div className="decorative-symbols">
        <div className="decorative-symbol symbol-1">𓂀</div>
        <div className="decorative-symbol symbol-2">𓃗</div>
        <div className="decorative-symbol symbol-3">𓆙</div>
        <div className="decorative-symbol symbol-4">𓁶</div>
      </div>

      <div className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'camera' ? 'active' : ''}`}
          onClick={() => setActiveTab('camera')}
        >
          📷 Camera
        </button>
        <button 
          className={`tab-button ${activeTab === 'gallery' ? 'active' : ''}`}
          onClick={() => setActiveTab('gallery')}
        >
          🖼️ Gallery
        </button>
      </div>

      <main className="app-main">
        {activeTab === 'camera' && (
          <CameraCapture onImageCapture={handleImageCapture} />
        )}
        
        {activeTab === 'gallery' && (
          <ImageUpload onImageUpload={handleImageUpload} />
        )}

        {currentImage && (
          <div className="results-section">
            <div className="image-container">
              <div className="image-wrapper">
                <img 
                  ref={imageRef}
                  src={currentImage} 
                  alt="Captured ancient script" 
                  className="processed-image"
                  onLoad={handleImageLoad} // Added this
                />
                {imageDimensions.width > 0 && detections.map((detection, index) => (
                  <BoundingBox 
                    key={index}
                    detection={detection}
                    imageDimensions={imageDimensions} // Changed from imageRef to imageDimensions
                  />
                ))}
              </div>
            </div>

            <ResultsDisplay 
              recognizedText={recognizedText}
              isProcessing={isProcessing}
              onCopyText={handleCopyText}
              onExportResults={handleExportResults}
            />
          </div>
        )}
      </main>
      
      <PWAInstall />
    </div>
  );
}

export default App;