
export type Color = string;

export interface PixelData {
  id: string;
  x: number;
  y: number;
  color: Color;
}

export type Grid = Color[][];

export enum Tool {
  BRUSH = 'BRUSH',
  ERASER = 'ERASER',
  FILL = 'FILL',
}

export interface AppState {
  grid: Grid;
  gridSize: number;
  selectedColor: Color;
  activeTool: Tool;
  is3DMode: boolean;
}
