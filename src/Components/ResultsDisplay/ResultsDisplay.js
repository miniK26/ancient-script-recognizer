import React from 'react';
import './ResultsDisplay.css';

const ResultsDisplay = ({ 
  recognizedText, 
  isProcessing, 
  onCopyText, 
  onExportResults 
}) => {
  return (
    <div className="results-display vintage-scroll">
      <h3>Deciphered Text</h3>
      
      {isProcessing ? (
        <div className="processing-indicator">
          <div className="spinner"></div>
          <p>Processing ancient script...</p>
        </div>
      ) : (
        <>
          <div className="text-output">
            {recognizedText || 'No text recognized yet.'}
          </div>
          
          <div className="action-buttons">
            <button 
              onClick={onCopyText} 
              disabled={!recognizedText}
              className="action-button copy-button"
            >
              📋 Copy Text
            </button>
            <button 
              onClick={onExportResults}
              disabled={!recognizedText}
              className="action-button export-button"
            >
              💾 Export Results
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ResultsDisplay;