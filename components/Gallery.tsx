
import React from 'react';
import { Grid } from '../types';
import { TRANSPARENT_COLOR } from '../constants';
import { Translation } from '../translations';

interface SavedWork {
  id: string;
  name: string;
  grid: Grid;
  gridSize: number;
  timestamp: number;
}

interface GalleryProps {
  works: SavedWork[];
  onLoad: (work: SavedWork) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
  t: Translation;
}

const Gallery: React.FC<GalleryProps> = ({ works, onLoad, onDelete, onClose, t }) => {
  return (
    <div className={`absolute top-0 bottom-0 w-80 bg-slate-900/95 backdrop-blur-xl border-slate-700 z-40 flex flex-col shadow-2xl transition-all duration-300 animate-in slide-in-from-${t.dir === 'rtl' ? 'left' : 'right'} ${t.dir === 'rtl' ? 'left-0 border-r' : 'right-0 border-l'}`}>
      <div className="p-6 border-b border-slate-700 flex items-center justify-between">
        <h2 className="text-xl font-bold text-blue-400">{t.myWorks}</h2>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-slate-800 rounded-full text-slate-400 transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
          </svg>
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar space-y-4">
        {works.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-slate-500 italic">{t.noWorks}</p>
          </div>
        ) : (
          works.map(work => (
            <div key={work.id} className="bg-slate-800 rounded-xl p-3 border border-slate-700 hover:border-blue-500/50 transition-all group shadow-lg">
              <div 
                className="aspect-square w-full rounded-lg bg-slate-950 overflow-hidden mb-3 grid border border-slate-900 cursor-pointer"
                style={{ gridTemplateColumns: `repeat(${work.gridSize}, 1fr)` }}
                onClick={() => onLoad(work)}
              >
                {work.grid.flat().map((color, i) => (
                  <div 
                    key={i} 
                    style={{ backgroundColor: color === TRANSPARENT_COLOR ? 'transparent' : color }}
                  />
                ))}
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm truncate max-w-[140px]">{work.name}</h4>
                  <span className="text-[10px] text-slate-500 font-mono">{work.gridSize}x{work.gridSize}</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onLoad(work)}
                    className="flex-1 py-1.5 text-xs font-medium rounded-md bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white transition-all"
                  >
                    {t.load}
                  </button>
                  <button 
                    onClick={() => onDelete(work.id)}
                    className="p-1.5 text-xs font-medium rounded-md bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white transition-all"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Gallery;
