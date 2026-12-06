import Matrix2D from "./Matrix2D.js";

export default class Automaton {


  constructor({ rows, cols, aliveProbability, birth, survival }) {
    this.rows = rows;
    this.cols = cols;
    this.birth = new Set(birth);
    this.survival = new Set(survival);
    this.matrix = new Matrix2D(this.rows, this.cols);
    this.randomize(aliveProbability);  
  }

  randomize(probability) {
    this.matrix.forEach((row, col) => {
      const isDead = Math.random() >= probability;
      this.matrix.set(row, col, isDead ? 0 : 1);
    });
  }


  isAlive(row, col) {
    return this.matrix.get(row, col) === 1;
  }

  // Inverse l'état d'une cellule
  switchState(row, col) {
    this.matrix.set(row, col, this.isAlive(row, col) ? 0 : 1);
  }

  // Calcul de la génération suivante
  applyRule() {
    const toSwitch = [];
    this.matrix.forEach((row, col) => {
      const neighbors = this.matrix.getNeighborhoodFlatTorusIndexes(row, col);
      const neighborsAlive = neighbors.filter(([row, col]) => this.isAlive(row, col));
      const nbAlives = neighborsAlive.length;
      const isAlive = this.isAlive(row, col);
      if (
        (isAlive && !this.survival.has(nbAlives))
        || (!isAlive && this.birth.has(nbAlives))
      ) toSwitch.push([row, col]);
    });
    for (const [row, col] of toSwitch) this.switchState(row, col);
  }

  // Donne accès à la grille (pour le dessin)
  getMatrix2D() {
    return this.matrix;
  }

}