
import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, PerspectiveCamera, Environment } from '@react-three/drei';
import { Grid } from '../types';
// Fix: Import TRANSPARENT_COLOR from constants instead of types
import { TRANSPARENT_COLOR } from '../constants';

// Fix: Use a component map to bypass missing intrinsic element definitions in JSX.IntrinsicElements
const T: any = {
  mesh: 'mesh',
  boxGeometry: 'boxGeometry',
  meshStandardMaterial: 'meshStandardMaterial',
  group: 'group',
  ambientLight: 'ambientLight',
  pointLight: 'pointLight',
};

interface VoxelViewerProps {
  grid: Grid;
  gridSize: number;
}

const Voxel: React.FC<{ position: [number, number, number]; color: string }> = ({ position, color }) => {
  return (
    // Fix: Use the T component map to avoid 'Property does not exist on type JSX.IntrinsicElements' errors
    <T.mesh position={position}>
      <T.boxGeometry args={[1, 1, 1]} />
      <T.meshStandardMaterial color={color} roughness={0.5} metalness={0.1} />
    </T.mesh>
  );
};

const VoxelGroup: React.FC<{ grid: Grid; gridSize: number }> = ({ grid, gridSize }) => {
  const offset = gridSize / 2;
  
  const voxels = useMemo(() => {
    const items = [];
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        const color = grid[y][x];
        // Fix: Use TRANSPARENT_COLOR constant
        if (color !== TRANSPARENT_COLOR) {
          // Centering the grid. Note: Y axis in Three.js is up/down. 
          // We map our 2D Y to Three.js Y (inverted) and keep Z for depth.
          items.push(
            <Voxel 
              key={`${x}-${y}`} 
              position={[x - offset + 0.5, (gridSize - y) - offset - 0.5, 0]} 
              color={color} 
            />
          );
        }
      }
    }
    return items;
  }, [grid, gridSize, offset]);

  // Fix: Use T.group to bypass intrinsic element lookup errors
  return <T.group>{voxels}</T.group>;
};

const VoxelViewer: React.FC<VoxelViewerProps> = ({ grid, gridSize }) => {
  return (
    <div className="w-full h-full bg-slate-900 cursor-move">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[gridSize * 0.8, gridSize * 0.8, gridSize]} fov={50} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.4, blur: 2 }}>
            <VoxelGroup grid={grid} gridSize={gridSize} />
          </Stage>
          <OrbitControls makeDefault autoRotate autoRotateSpeed={0.5} />
        </Suspense>
        {/* Fix: Use T.ambientLight and T.pointLight to bypass intrinsic element lookup errors */}
        <T.ambientLight intensity={0.5} />
        <T.pointLight position={[10, 10, 10]} intensity={1} castShadow />
      </Canvas>
    </div>
  );
};

export default VoxelViewer;
