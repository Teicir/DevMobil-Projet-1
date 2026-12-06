// GridLayout a besoin de Vector2D : le centre d'une case est une position (x, y)
import Vector2D from "./Vector2D.js";

// Traducteur entre les cases et les pixels.
export default class GridLayout {

  constructor(cellSize) {
    this.cellSize = cellSize;
  }

  cellAt(x, y) {
    return {
      row: Math.floor(y / this.cellSize),
      col: Math.floor(x / this.cellSize),
    };
  }

  cellCorner(row, col) {
    return new Vector2D({
      x: col * this.cellSize,
      y: row * this.cellSize,
    });
  }

  cellCenter(row, col) {
    return new Vector2D({
      x: col * this.cellSize + this.cellSize / 2,
      y: row * this.cellSize + this.cellSize / 2,
    });
  }

}