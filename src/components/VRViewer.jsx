import React, { useState, useRef, useEffect } from 'react';
import { RotateCcw, MoveLeft, MoveRight, Eye, Smartphone, ZoomIn, ZoomOut, AlertCircle } from 'lucide-react';

export default function VRViewer({ villageId, villageName, panoramaUrl, hotspots = [], onHotspotClick, language }) {
  const containerRef = useRef(null);
  const [panOffset, setPanOffset] = useState(50); // percentage-based pan offset (0 to 100)
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [isSplitScreen, setIsSplitScreen] = useState(false); // VR stereoscopic mode
  const [zoom, setZoom] = useState(1);

  const isEn = language === 'en';

  // Auto-rotation simulation when user is idle
  useEffect(() => {
    let interval;
    if (!isDragging) {
      interval = setInterval(() => {
        setPanOffset(prev => (prev + 0.05) % 100);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isDragging]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    setStartX(e.clientX);
    
    // Scale movement relative to screen size
    const containerWidth = containerRef.current?.offsetWidth || 1000;
    const percentageChange = (deltaX / containerWidth) * 100;
    setPanOffset(prev => {
      let next = prev - percentageChange;
      if (next < 0) next += 100;
      if (next > 100) next -= 100;
      return next;
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setStartX(e.touches[0].clientX);
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - startX;
    setStartX(e.touches[0].clientX);

    const containerWidth = containerRef.current?.offsetWidth || 1000;
    const percentageChange = (deltaX / containerWidth) * 100;
    setPanOffset(prev => {
      let next = prev - percentageChange;
      if (next < 0) next += 100;
      if (next > 100) next -= 100;
      return next;
    });
  };

  const handlePanButton = (direction) => {
    setPanOffset(prev => {
      let next = direction === 'left' ? prev - 10 : prev + 10;
      if (next < 0) next += 100;
      if (next > 100) next -= 100;
      return next;
    });
  };

  return (
    <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* VR Viewer Window */}
      <div 
        ref={containerRef}
        className="vr-container"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        style={{
          height: isSplitScreen ? '400px' : '450px',
          display: 'flex',
          overflow: 'hidden'
        }}
      >
        {/* Helper Instructions overlay */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '12px',
          zIndex: 20,
          background: 'rgba(0,0,0,0.65)',
          padding: '6px 12px',
          borderRadius: '20px',
          color: '#ffffff',
          fontSize: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          pointerEvents: 'none'
        }}>
          <AlertCircle size={14} style={{ color: 'var(--hue-yellow)' }} />
          <span>{isEn ? "Drag to pan 360°" : "Kéo để xoay 360°"}</span>
        </div>

        {/* Dynamic Scene Renderer (Stereoscopic or Single) */}
        {isSplitScreen ? (
          // VR Mode - Split Screen Side-by-Side
          <div style={{ display: 'flex', width: '100%', height: '100%' }}>
            {/* Left Eye */}
            <div style={{ position: 'relative', width: '50%', height: '100%', overflow: 'hidden', borderRight: '1px solid #333' }}>
              <div 
                style={{
                  position: 'absolute',
                  width: '300%',
                  height: '100%',
                  backgroundImage: `url(${panoramaUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transform: `translateX(-${panOffset}%) scale(${zoom})`,
                  transition: isDragging ? 'none' : 'transform 0.1s ease-out'
                }}
              />
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', color: '#fff', fontSize: '0.7rem', opacity: 0.5 }}>{isEn ? "LEFT EYE" : "MẮT TRÁI"}</div>
            </div>
            
            {/* Right Eye */}
            <div style={{ position: 'relative', width: '50%', height: '100%', overflow: 'hidden' }}>
              <div 
                style={{
                  position: 'absolute',
                  width: '300%',
                  height: '100%',
                  backgroundImage: `url(${panoramaUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  transform: `translateX(-${panOffset}%) scale(${zoom})`,
                  transition: isDragging ? 'none' : 'transform 0.1s ease-out'
                }}
              />
              <div style={{ position: 'absolute', bottom: '10px', right: '10px', color: '#fff', fontSize: '0.7rem', opacity: 0.5 }}>{isEn ? "RIGHT EYE" : "MẮT PHẢI"}</div>
            </div>
          </div>
        ) : (
          // Regular Mode - Single Panoramic view
          <div 
            style={{
              position: 'relative',
              width: '100%',
              height: '100%'
            }}
          >
            <div 
              style={{
                position: 'absolute',
                width: '300%',
                height: '100%',
                backgroundImage: `url(${panoramaUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transform: `translateX(-${panOffset}%) scale(${zoom})`,
                transition: isDragging ? 'none' : 'transform 0.1s ease-out'
              }}
            />

            {/* Render Hotspot markers */}
            {hotspots.map(spot => {
              // Convert 0-100 pan coordinate into relative position based on current pan offset
              let leftPercent = spot.x - (panOffset * 3);
              if (leftPercent < 0) leftPercent += 300;
              if (leftPercent > 300) leftPercent -= 300;

              // Hide hotspots that scroll outside the 100% visible screen window
              if (leftPercent < -10 || leftPercent > 110) return null;

              return (
                <button
                  key={spot.id}
                  className="vr-hotspot"
                  onClick={() => onHotspotClick && onHotspotClick(spot)}
                  style={{
                    left: `${leftPercent}%`,
                    top: `${spot.y}%`,
                  }}
                >
                  📍
                  <div className="vr-hotspot-label">
                    <strong style={{ display: 'block' }}>{spot.label}</strong>
                    <span>{isEn ? "Explore" : "Khám phá"}</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Control Buttons Bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-md)'
      }}>
        {/* Pan and Zoom Controls */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => handlePanButton('left')}
            style={{
              background: 'var(--bg-tertiary)',
              border: 'none',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
            title="Pan Left"
          >
            <MoveLeft size={18} />
          </button>
          <button 
            onClick={() => handlePanButton('right')}
            style={{
              background: 'var(--bg-tertiary)',
              border: 'none',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
            title="Pan Right"
          >
            <MoveRight size={18} />
          </button>
          <button 
            onClick={() => setPanOffset(50)}
            style={{
              background: 'var(--bg-tertiary)',
              border: 'none',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
            title="Recenter"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--hue-purple)' }}>
          {villageName} VR Tour
        </span>

        {/* Visual Mode Switches */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {/* Zoom Buttons */}
          <button 
            onClick={() => setZoom(prev => Math.min(prev + 0.25, 2))}
            style={{
              background: 'var(--bg-tertiary)',
              border: 'none',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
          >
            <ZoomIn size={16} />
          </button>
          <button 
            onClick={() => setZoom(prev => Math.max(prev - 0.25, 1))}
            style={{
              background: 'var(--bg-tertiary)',
              border: 'none',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
          >
            <ZoomOut size={16} />
          </button>
          {/* Split screen Cardboard Toggle */}
          <button 
            onClick={() => setIsSplitScreen(!isSplitScreen)}
            style={{
              background: isSplitScreen ? 'var(--hue-purple)' : 'var(--bg-tertiary)',
              color: isSplitScreen ? '#ffffff' : 'var(--text-primary)',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '20px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}
          >
            <Smartphone size={16} />
            <span>{isEn ? "Cardboard VR Mode" : "Kính VR Cardboard"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
