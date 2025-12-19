
import React, { useState } from 'react';
import { translations, LanguageCode, languages } from '../translations';

interface HeaderProps {
  is3DMode: boolean;
  setIs3DMode: (val: boolean) => void;
  onClear: () => void;
  onResize: (size: number) => void;
  gridSize: number;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onDownload: (format: 'obj' | 'glb') => void;
  onSave: () => void;
  onToggleGallery: () => void;
  currentLang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  is3DMode, 
  setIs3DMode, 
  onClear, 
  onResize, 
  gridSize,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onDownload,
  onSave,
  onToggleGallery,
  currentLang,
  onLangChange
}) => {
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const t = translations[currentLang];

  const gridSizes = [
    4, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 36, 40, 44, 48, 52, 56, 60, 64, 72, 80, 88, 96, 100, 112, 120, 128
  ];

  return (
    <header className="h-16 border-b border-slate-700 bg-slate-900/80 backdrop-blur-md px-6 flex items-center justify-between z-20">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center shadow-lg shadow-blue-500/20">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
            <path d="M4 4h4v4H4V4zm6 0h4v4h-4V4zm6 0h4v4h-4V4zM4 10h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4zM4 16h4v4H4v-4zm6 0h4v4h-4v-4zm6 0h4v4h-4v-4z"/>
          </svg>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 hidden lg:block">
          {t.title}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="relative">
          <button 
            onClick={() => { setShowLangMenu(!showLangMenu); setShowDownloadMenu(false); }}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-colors text-slate-300"
            title="Change Language"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/>
            </svg>
          </button>
          
          {showLangMenu && (
            <div className={`absolute top-full mt-2 w-56 max-h-[70vh] overflow-y-auto bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 custom-scrollbar ${t.dir === 'rtl' ? 'left-0' : 'right-0'}`}>
              {(Object.keys(languages) as LanguageCode[]).map((code) => (
                <button
                  key={code}
                  onClick={() => { onLangChange(code); setShowLangMenu(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between group ${currentLang === code ? 'bg-blue-600/20 text-blue-400 font-bold' : 'text-slate-300 hover:bg-slate-700'}`}
                >
                  <span className="flex flex-col">
                    <span className="text-xs text-slate-500 uppercase font-mono group-hover:text-slate-400">{languages[code].name}</span>
                    <span className="text-base">{languages[code].native}</span>
                  </span>
                  {currentLang === code && (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-blue-400"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center bg-slate-800 rounded-lg border border-slate-700 p-0.5" dir="ltr">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            title={t.undo}
            className={`p-1.5 rounded-md transition-all ${canUndo ? 'text-slate-200 hover:bg-slate-700 active:scale-95' : 'text-slate-600 cursor-not-allowed'}`}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M12.5 8c-2.65 0-5.05 1-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z"/>
            </svg>
          </button>
          <button
            onClick={onRedo}
            disabled={!canRedo}
            title={t.redo}
            className={`p-1.5 rounded-md transition-all ${canRedo ? 'text-slate-200 hover:bg-slate-700 active:scale-95' : 'text-slate-600 cursor-not-allowed'}`}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M18.4 10.6C16.55 9 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7l-3.6 3.6z"/>
            </svg>
          </button>
        </div>

        <select 
          value={gridSize}
          onChange={(e) => onResize(Number(e.target.value))}
          className="bg-slate-800 border border-slate-700 text-sm rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer custom-scrollbar max-w-[80px] sm:max-w-none"
          dir="ltr"
        >
          {gridSizes.map(size => (
            <option key={size} value={size}>{size} x {size}</option>
          ))}
        </select>

        <button 
          onClick={onClear}
          title={t.clear}
          className="p-2 sm:px-4 sm:py-1.5 text-sm font-medium rounded-lg transition-colors border bg-slate-800 hover:bg-red-900/30 border-slate-700 hover:border-red-500/50 text-slate-300 hover:text-red-400 flex items-center gap-2 whitespace-nowrap"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
            <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
          </svg>
          <span className="hidden xl:inline">{t.clear}</span>
        </button>

        <div className="flex gap-2">
          <button 
            onClick={onSave}
            title={t.save}
            className="p-2 sm:px-4 sm:py-1.5 text-sm font-medium rounded-lg transition-colors bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-2 shadow-lg shadow-emerald-900/20"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z"/>
            </svg>
            <span className="hidden xl:inline">{t.save}</span>
          </button>
          
          <button 
            onClick={onToggleGallery}
            title={t.myWorks}
            className="p-2 sm:px-4 sm:py-1.5 text-sm font-medium rounded-lg transition-colors bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-2 shadow-lg shadow-blue-900/20"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H10l1-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z"/>
            </svg>
            <span className="hidden xl:inline">{t.myWorks}</span>
          </button>
        </div>

        {/* Download Dropdown */}
        <div className="relative">
          <button 
            onClick={() => { setShowDownloadMenu(!showDownloadMenu); setShowLangMenu(false); }}
            className="p-2 sm:px-4 sm:py-1.5 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            <span className="hidden xs:inline">{t.download}</span>
          </button>

          {showDownloadMenu && (
            <div 
              className={`absolute mt-2 w-40 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 ${t.dir === 'rtl' ? 'left-0' : 'right-0'}`}
              onMouseLeave={() => setShowDownloadMenu(false)}
            >
              <button 
                onClick={() => { onDownload('obj'); setShowDownloadMenu(false); }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-700 transition-colors flex justify-between"
              >
                <span>{t.objFormat}</span>
                <span className="text-slate-500 font-mono">.obj</span>
              </button>
              <button 
                onClick={() => { onDownload('glb'); setShowDownloadMenu(false); }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-slate-700 transition-colors flex justify-between"
              >
                <span>{t.glbFormat}</span>
                <span className="text-slate-500 font-mono">.glb</span>
              </button>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-slate-700 mx-1 hidden sm:block" />

        <div className="flex bg-slate-800 p-1 rounded-lg border border-slate-700">
          <button 
            onClick={() => setIs3DMode(false)}
            className={`px-3 sm:px-4 py-1 rounded-md text-sm font-medium transition-all ${!is3DMode ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {t.mode2d}
          </button>
          <button 
            onClick={() => setIs3DMode(true)}
            className={`px-3 sm:px-4 py-1 rounded-md text-sm font-medium transition-all ${is3DMode ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
          >
            {t.mode3d}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
