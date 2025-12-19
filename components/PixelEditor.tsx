
import React, { useState, useRef } from 'react';
import { Grid } from '../types';
import { TRANSPARENT_COLOR } from '../constants';

interface PixelEditorProps {
  grid: Grid;
  gridSize: number;
  onPixelsDraw: (coords: {x: number, y: number}[]) => void;
}

const PixelEditor: React.FC<PixelEditorProps> = ({ grid, gridSize, onPixelsDraw }) => {
  const [isMouseDown, setIsMouseDown] = useState(false);
  const lastPos = useRef<{x: number, y: number} | null>(null);

  // خوارزمية بريسنهام لحساب النقاط بين نقطتين لرسم خط متصل
  const getLinePixels = (x0: number, y0: number, x1: number, y1: number) => {
    const pixels: {x: number, y: number}[] = [];
    const dx = Math.abs(x1 - x0);
    const dy = Math.abs(y1 - y0);
    const sx = (x0 < x1) ? 1 : -1;
    const sy = (y0 < y1) ? 1 : -1;
    let err = dx - dy;

    while (true) {
      pixels.push({ x: x0, y: y0 });
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 > -dy) {
        err -= dy;
        x0 += sx;
      }
      if (e2 < dx) {
        err += dx;
        y0 += sy;
      }
    }
    return pixels;
  };

  const handlePixelAction = (x: number, y: number, isStart: boolean = false) => {
    if (isStart) {
      onPixelsDraw([{ x, y }]);
      lastPos.current = { x, y };
    } else if (isMouseDown && lastPos.current) {
      const pixels = getLinePixels(lastPos.current.x, lastPos.current.y, x, y);
      onPixelsDraw(pixels);
      lastPos.current = { x, y };
    }
  };

  const handleMouseDown = (x: number, y: number) => {
    setIsMouseDown(true);
    handlePixelAction(x, y, true);
  };

  const handleMouseEnter = (x: number, y: number) => {
    if (isMouseDown) {
      handlePixelAction(x, y);
    }
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
    lastPos.current = null;
  };

  const gapSize = gridSize > 48 ? '0px' : '1px';

  return (
    <div 
      className="bg-slate-700/50 p-2 rounded-lg shadow-2xl backdrop-blur-sm border border-slate-600 select-none"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div 
        className="grid bg-slate-800 border border-slate-900 touch-none"
        style={{ 
          gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
          gap: gapSize,
          width: 'min(85vw, 85vh)',
          height: 'min(85vw, 85vh)',
          maxWidth: '700px',
          maxHeight: '700px'
        }}
      >
        {grid.map((row, y) => 
          row.map((color, x) => (
            <div
              key={`${x}-${y}`}
              onMouseDown={() => handleMouseDown(x, y)}
              onMouseEnter={() => handleMouseEnter(x, y)}
              className="w-full h-full cursor-crosshair transition-colors duration-0 relative group"
              style={{ 
                backgroundColor: color === TRANSPARENT_COLOR ? '#1e293b' : color,
              }}
            >
              {color === TRANSPARENT_COLOR && gridSize <= 32 && (
                <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white pointer-events-none" />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default PixelEditor;
