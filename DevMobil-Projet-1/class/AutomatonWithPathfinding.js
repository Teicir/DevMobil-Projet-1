import Automaton from "./Automaton.js";
import { randomInt } from "../lib/math.js";

// Ajoute ce dont le projet a besoin : vocabulaire grotte, trouver case libre
//   - vocabulaire de la grotte (case libre = sol) ;
export default class AutomatonWithPathfinding extends Automaton {

  // Pas de constructeur : comme CircleInFlatTorus au TP 1,

  isFree(row, col) {
    return this.isAlive(row, col);
  }

  isWalkable(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isFree(row, col);
  }

  getFreeCells() {
    const cells = [];
    this.matrix.forEach((row, col) => {        
      if (this.isFree(row, col)) {             
        cells.push({ row, col });              
      }
    });
    return cells;
  }

  // Renvoie une case libre au hasard.
  getRandomFreeCell() {
    const cells = this.getFreeCells();             
    return cells[randomInt(0, cells.length - 1)];      
  }


  getWalkableNeighbors({ row, col }) {
    const neighbors = [];

    for (const [nRow, nCol] of this.matrix.getNeighborhoodIndexes(row, col)) {

      if (!this.isFree(nRow, nCol)) continue;

      const isDiagonal = nRow !== row && nCol !== col;
      if (isDiagonal) {

        const bothSidesFree = this.isFree(nRow, col) && this.isFree(row, nCol);
        if (!bothSidesFree) continue;      // un des deux côtés est un mur : diagonale interdite
      }

      neighbors.push({ row: nRow, col: nCol });
    }

    return neighbors;
  }

  initFlowMap() {
    this.flowMap = [];
    for (let row = 0; row < this.rows; row++) {
      this.flowMap[row] = [];
      for (let col = 0; col < this.cols; col++) {
        this.flowMap[row][col] = false;
      }
    }
  }

  flowFieldTo(row, col) {
    this.initFlowMap();                      

    const frontier = [];                     
    frontier.push({ row, col });             
    this.flowMap[row][col] = { row, col };   

    while (frontier.length > 0) {            
      const cell = frontier.shift();         

      this.getWalkableNeighbors(cell).forEach(next => {   
        if (this.flowMap[next.row][next.col] === false) { 
          frontier.push(next);                            
          this.flowMap[next.row][next.col] = cell;        
        }
      });
    }

    this.flowMap[row][col] = false;
  }

    getNextCell({ row, col }) {
        return this.flowMap[row][col];
  }
}