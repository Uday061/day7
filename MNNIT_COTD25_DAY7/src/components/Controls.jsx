import React from 'react';

function Controls({ 
  gridSize, 
  setGridSize, 
  openFaces, 
  toggleFace, 
  setHinge,
  selectedFace, 
  setSelectedFace,
  openAllFaces,
  closeAllFaces
}) {
  const faces = ['front', 'back', 'left', 'right', 'top', 'bottom'];
  
  const getHingeOptions = (faceName) => {
    if (faceName === 'front' || faceName === 'back') {
      return ['left', 'right', 'top', 'bottom'];
    }
    if (faceName === 'left' || faceName === 'right') {
      return ['front', 'back', 'top', 'bottom'];
    }
    if (faceName === 'top' || faceName === 'bottom') {
      return ['front', 'back', 'left', 'right'];
    }
    return [];
  };

  return (
    <div className="controls">
      <h2>🎮 Cube Controls</h2>
      
      {/* Grid Size Control */}
      <div className="control-section">
        <h3>📐 Grid Size (n × n)</h3>
        <div className="grid-control">
          <input
            type="range"
            min="1"
            max="10"
            value={gridSize}
            onChange={(e) => setGridSize(parseInt(e.target.value))}
          />
          <span className="grid-value">{gridSize} × {gridSize}</span>
        </div>
      </div>

      {/* Face Selection */}
      <div className="control-section">
        <h3>🎯 Select Face</h3>
        <div className="face-buttons">
          {faces.map((face) => (
            <button
              key={face}
              className={`face-btn ${face} ${selectedFace === face ? 'selected' : ''} ${openFaces[face]. isOpen ? 'open' : ''}`}
              onClick={() => setSelectedFace(face)}
            >
              {face}
              {openFaces[face].isOpen && ' 📭'}
            </button>
          ))}
        </div>
      </div>

      {/* Hinge Selection */}
      <div className="control-section">
        <h3>🔧 Hinge Edge</h3>
        {selectedFace ?  (
          <>
            <div className="selected-face-info">
              Selected: <span>{selectedFace}</span> face
            </div>
            <div className="hinge-selector">
              <p>Choose which edge to use as hinge:</p>
              <div className="hinge-buttons">
                {getHingeOptions(selectedFace).map((hingeOption) => (
                  <button
                    key={hingeOption}
                    className={`hinge-btn ${openFaces[selectedFace].hinge === hingeOption ? 'active' : ''}`}
                    onClick={() => setHinge(selectedFace, hingeOption)}
                  >
                    {hingeOption}
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : (
          <p className="no-selection">Click a face button above to select</p>
        )}
      </div>

      {/* Actions */}
      <div className="control-section">
        <h3>⚡ Actions</h3>
        {selectedFace && (
          <div className="action-buttons" style={{ marginBottom: '10px' }}>
            <button
              className="action-btn toggle"
              onClick={() => toggleFace(selectedFace, openFaces[selectedFace].hinge)}
            >
              {openFaces[selectedFace].isOpen ? '🚪 Close' : '🚪 Open'} {selectedFace}
            </button>
          </div>
        )}
        <div className="action-buttons">
          <button className="action-btn open-all" onClick={openAllFaces}>
            📤 Open All
          </button>
          <button className="action-btn close-all" onClick={closeAllFaces}>
            📥 Close All
          </button>
        </div>
      </div>

      {/* Status */}
      <div className="control-section">
        <h3>📊 Face Status</h3>
        <div style={{ fontSize: '12px', color: '#aaa' }}>
          {faces.map((face) => (
            <div key={face} style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              padding: '4px 0',
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
              <span style={{ textTransform: 'capitalize' }}>{face}:</span>
              <span>
                {openFaces[face].isOpen ? '🟢 Open' : '🔴 Closed'} 
                ({openFaces[face].hinge})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Controls;