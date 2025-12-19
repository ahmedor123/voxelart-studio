
import React from 'react';
import { Tool, Color } from '../types';
import { PRESET_COLORS } from '../constants';
import { Translation } from '../translations';

interface ToolBarProps {
  activeTool: Tool;
  setActiveTool: (tool: Tool) => void;
  selectedColor: Color;
  setSelectedColor: (color: Color) => void;
  t: Translation;
}

const ToolBar: React.FC<ToolBarProps> = ({ activeTool, setActiveTool, selectedColor, setSelectedColor, t }) => {
  return (
    <div className={`w-16 border-slate-700 flex flex-col items-center py-6 gap-8 bg-slate-900/50 ${t.dir === 'rtl' ? 'border-l' : 'border-r'}`}>
      {/* Tools Section */}
      <div className="flex flex-col gap-3">
        {[
          { id: Tool.BRUSH, icon: 'M12 19l7-7 3 3-7 7-3-3z M18 13l-1.5-1.5 M13 18l1.5-1.5 M4 20l3-3 1.5 1.5-3 3z', label: t.brush },
          { id: Tool.ERASER, icon: 'M19.82 2H4.18C2.97 2 2 2.97 2 4.18v15.64C2 21.03 2.97 22 4.18 22h15.64c1.21 0 2.18-.97 2.18-2.18V4.18C22 2.97 21.03 2 19.82 2zM7 17l-3-3l3-3l3 3l-3 3zm10 0l-3-3l3-3l3 3l-3 3z', label: t.eraser },
          { id: Tool.FILL, icon: 'M19 13l-7 7-9-9 7-7 9 9z M12 3v10', label: t.fill },
        ].map(tool => (
          <button
            key={tool.id}
            title={tool.label}
            onClick={() => setActiveTool(tool.id)}
            className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all ${activeTool === tool.id ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d={tool.icon} />
            </svg>
          </button>
        ))}
      </div>

      <div className="w-8 h-px bg-slate-700" />

      {/* Colors Section */}
      <div className="flex flex-col gap-2 overflow-y-auto max-h-[50vh] px-2 custom-scrollbar">
        <input 
          type="color" 
          value={selectedColor === 'transparent' ? '#000000' : selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="w-8 h-8 rounded cursor-pointer border-none bg-transparent"
        />
        {PRESET_COLORS.map(color => (
          <button
            key={color}
            onClick={() => setSelectedColor(color)}
            className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${selectedColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent'}`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
};

export default ToolBar;
