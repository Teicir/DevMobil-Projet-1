// StageRenderer : dessine tout ce qu'on voit à l'écran :
export default class StageRenderer {

  // ctx : le contexte du canvas
  constructor({
    stage,
    ctx,
    layout,
    colorFree = '#e8dcc8',
    colorWall = '#3b2a20',
    colorDestination = 'seagreen',
    colorUnreachable = 'crimson',
  }) {
    this.stage = stage;
    this.ctx = ctx;
    this.layout = layout;
    this.colorFree = colorFree;
    this.colorWall = colorWall;
    this.colorDestination = colorDestination;
    this.colorUnreachable = colorUnreachable;
  }

  render(circle, destination, reachable) {
    this.clear();
    this.drawStage();
    if (destination !== null) this.drawDestination(destination, reachable);
    circle.draw(this.ctx);
  }

  clear() {
    this.ctx.canvas.width = this.ctx.canvas.clientWidth;
    this.ctx.canvas.height = this.ctx.canvas.clientHeight;
  }

  drawStage() {
    const size = this.layout.cellSize;
    this.stage.getMatrix2D().forEach((row, col) => {
      const corner = this.layout.cellCorner(row, col);   // case → pixels (le coin)
      this.ctx.fillStyle = this.stage.isFree(row, col) ? this.colorFree : this.colorWall;
      this.ctx.fillRect(corner.x + 1, corner.y + 1, size - 1, size - 1);
    });
  }

  drawDestination(cell, reachable) {
    const size = this.layout.cellSize;
    const corner = this.layout.cellCorner(cell.row, cell.col);
    this.ctx.fillStyle = reachable ? this.colorDestination : this.colorUnreachable;
    this.ctx.fillRect(corner.x + 3, corner.y + 3, size - 5, size - 5);
  }

}