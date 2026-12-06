// fait avancer le cercle de case en case, en suivant
// Elle ne sait pas comment les panneaux ont été calculés, ni comment dessiner.
export default class PathFollower {

  // layout : le traducteur cases ↔ pixels (pour les centres des cases)
  constructor({ circle, cell, stage, layout, tweens, speed = 0.1 }) {
    this.circle = circle;
    this.cell = cell;
    this.stage = stage;
    this.layout = layout;
    this.tweens = tweens;
    this.speed = speed;
    this.moving = false;        
  }


  isMoving() {
    return this.moving;
  }

  isAt({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }

  hasPath() {
    return this.stage.getNextCell(this.cell) !== false;
  }

  moveToNextCell() {
    // 1. On lit le panneau de la case du cercle
    const next = this.stage.getNextCell(this.cell);
    if (next === false) {        // pas de panneau : arrivé (ou pas de chemin)
      this.moving = false;
      return;                    
    }
    this.moving = true;

 
    const start = this.circle.position.clone();               
    const end = this.layout.cellCenter(next.row, next.col);   

    const distance = Math.hypot(end.x - start.x, end.y - start.y);
    const duration = distance / this.speed;

    this.tweens.create({
      from: 0,
      to: 1,
      dur: duration,
      ease: 'linear',            
      
      animate: progress => {
        this.circle.position = start.clone().lerp(end, progress);
      },
     
      onComplete: () => {
        this.cell = next;
        this.moveToNextCell();
      },
    });
  }

}