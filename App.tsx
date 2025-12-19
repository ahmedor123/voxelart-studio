
import React, { useState, useCallback, useEffect } from 'react';
import * as THREE from 'three';
import { OBJExporter } from 'three/examples/jsm/exporters/OBJExporter';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter';
import PixelEditor from './components/PixelEditor';
import VoxelViewer from './components/VoxelViewer';
import ToolBar from './components/ToolBar';
import Header from './components/Header';
import Gallery from './components/Gallery';
import { Grid, Tool, Color } from './types';
import { DEFAULT_GRID_SIZE, TRANSPARENT_COLOR } from './constants';
import { translations, LanguageCode } from './translations';

interface SavedWork {
  id: string;
  name: string;
  grid: Grid;
  gridSize: number;
  timestamp: number;
}

const App: React.FC = () => {
  const [lang, setLang] = useState<LanguageCode>('ar');
  const t = translations[lang] || translations['en'];

  const [gridSize, setGridSize] = useState(DEFAULT_GRID_SIZE);
  const [grid, setGrid] = useState<Grid>(() => 
    Array(DEFAULT_GRID_SIZE).fill(null).map(() => Array(DEFAULT_GRID_SIZE).fill(TRANSPARENT_COLOR))
  );
  
  const [history, setHistory] = useState<Grid[]>([
    Array(DEFAULT_GRID_SIZE).fill(null).map(() => Array(DEFAULT_GRID_SIZE).fill(TRANSPARENT_COLOR))
  ]);
  const [historyStep, setHistoryStep] = useState(0);
  const [selectedColor, setSelectedColor] = useState('#3b82f6');
  const [activeTool, setActiveTool] = useState<Tool>(Tool.BRUSH);
  const [is3DMode, setIs3DMode] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  
  const [savedWorks, setSavedWorks] = useState<SavedWork[]>(() => {
    const saved = localStorage.getItem('voxel_art_works');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('voxel_art_works', JSON.stringify(savedWorks));
  }, [savedWorks]);

  const addToHistory = useCallback((newGrid: Grid) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, historyStep + 1);
      const updatedHistory = [...newHistory, newGrid];
      if (updatedHistory.length > 50) return updatedHistory.slice(1);
      return updatedHistory;
    });
    setHistoryStep(prev => Math.min(prev + 1, 49));
  }, [historyStep]);

  const handlePixelsDraw = useCallback((coords: {x: number, y: number}[]) => {
    let changed = false;
    const newGrid = grid.map(row => [...row]);
    
    coords.forEach(({x, y}) => {
      if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) return;

      if (activeTool === Tool.BRUSH) {
        if (newGrid[y][x] !== selectedColor) {
          newGrid[y][x] = selectedColor;
          changed = true;
        }
      } else if (activeTool === Tool.ERASER) {
        if (newGrid[y][x] !== TRANSPARENT_COLOR) {
          newGrid[y][x] = TRANSPARENT_COLOR;
          changed = true;
        }
      } else if (activeTool === Tool.FILL) {
        const targetColor = grid[y][x];
        const fillColor = selectedColor;
        if (targetColor !== fillColor) {
          const floodFill = (gx: number, gy: number) => {
            if (gx < 0 || gx >= gridSize || gy < 0 || gy >= gridSize) return;
            if (newGrid[gy][gx] !== targetColor) return;
            newGrid[gy][gx] = fillColor;
            floodFill(gx + 1, gy);
            floodFill(gx - 1, gy);
            floodFill(gx, gy + 1);
            floodFill(gx, gy - 1);
          };
          floodFill(x, y);
          changed = true;
        }
      }
    });

    if (changed) {
      setGrid(newGrid);
      addToHistory(newGrid);
    }
  }, [activeTool, selectedColor, gridSize, grid, addToHistory]);

  const handleUndo = useCallback(() => {
    if (historyStep > 0) {
      const prevStep = historyStep - 1;
      setHistoryStep(prevStep);
      setGrid(history[prevStep]);
    }
  }, [historyStep, history]);

  const handleRedo = useCallback(() => {
    if (historyStep < history.length - 1) {
      const nextStep = historyStep + 1;
      setHistoryStep(nextStep);
      setGrid(history[nextStep]);
    }
  }, [historyStep, history]);

  const clearCanvas = () => {
    const emptyGrid = Array(gridSize).fill(null).map(() => Array(gridSize).fill(TRANSPARENT_COLOR));
    setGrid(emptyGrid);
    addToHistory(emptyGrid);
  };

  const resizeGrid = (newSize: number) => {
    setGridSize(newSize);
    const emptyGrid = Array(newSize).fill(null).map(() => Array(newSize).fill(TRANSPARENT_COLOR));
    setGrid(emptyGrid);
    setHistory([emptyGrid]);
    setHistoryStep(0);
  };

  const handleSave = () => {
    const name = prompt(t.workName, t.untitled) || t.untitled;
    const newWork: SavedWork = {
      id: Date.now().toString(),
      name,
      grid,
      gridSize,
      timestamp: Date.now()
    };
    setSavedWorks(prev => [newWork, ...prev]);
    setIsGalleryOpen(true);
  };

  const handleLoadWork = (work: SavedWork) => {
    setGridSize(work.gridSize);
    setGrid(work.grid);
    setHistory([work.grid]);
    setHistoryStep(0);
    setIsGalleryOpen(false);
    setIs3DMode(false);
  };

  const handleDeleteWork = (id: string) => {
    setSavedWorks(prev => prev.filter(w => w.id !== id));
  };

  const handleDownload = async (format: 'obj' | 'glb') => {
    const scene = new THREE.Scene();
    const offset = gridSize / 2;
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);

    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        const color = grid[y][x];
        if (color !== TRANSPARENT_COLOR) {
          const material = new THREE.MeshStandardMaterial({ color: new THREE.Color(color) });
          const mesh = new THREE.Mesh(boxGeo, material);
          mesh.position.set(x - offset + 0.5, (gridSize - y) - offset - 0.5, 0);
          scene.add(mesh);
        }
      }
    }

    const downloadFile = (blob: Blob, filename: string) => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = filename;
      link.click();
    };

    if (format === 'obj') {
      const exporter = new OBJExporter();
      const result = exporter.parse(scene);
      const blob = new Blob([result], { type: 'text/plain' });
      downloadFile(blob, 'voxel-model.obj');
    } else if (format === 'glb') {
      const exporter = new GLTFExporter();
      exporter.parse(scene, (gltf) => {
        const blob = new Blob([gltf as ArrayBuffer], { type: 'application/octet-stream' });
        downloadFile(blob, 'voxel-model.glb');
      }, (err) => console.error(err), { binary: true });
    }
  };

  return (
    <div className={`flex flex-col h-screen w-screen overflow-hidden bg-slate-900 text-slate-100`} dir={t.dir}>
      <Header 
        is3DMode={is3DMode} 
        setIs3DMode={setIs3DMode} 
        onClear={clearCanvas}
        onResize={resizeGrid}
        gridSize={gridSize}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={historyStep > 0}
        canRedo={historyStep < history.length - 1}
        onDownload={handleDownload}
        onSave={handleSave}
        onToggleGallery={() => setIsGalleryOpen(!isGalleryOpen)}
        currentLang={lang}
        onLangChange={setLang}
      />
      
      <main className="flex flex-1 overflow-hidden relative">
        <ToolBar 
          activeTool={activeTool} 
          setActiveTool={setActiveTool} 
          selectedColor={selectedColor} 
          setSelectedColor={setSelectedColor}
          t={t}
        />

        <div className="flex-1 flex items-center justify-center p-4 bg-slate-800/50 relative">
          {is3DMode ? (
            <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl border border-slate-700">
              <VoxelViewer grid={grid} gridSize={gridSize} />
            </div>
          ) : (
            <PixelEditor 
              grid={grid} 
              onPixelsDraw={handlePixelsDraw} 
              gridSize={gridSize}
            />
          )}
        </div>

        {isGalleryOpen && (
          <Gallery 
            works={savedWorks} 
            onLoad={handleLoadWork} 
            onDelete={handleDeleteWork} 
            onClose={() => setIsGalleryOpen(false)}
            t={t}
          />
        )}
      </main>
    </div>
  );
};

export default App;
