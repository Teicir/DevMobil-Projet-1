import Vector2D from './Vector2D.js';

export default class Circle {

  constructor({position, radius, color, blurColor = color}) {
    if (!Vector2D.isVector2D(position)) throw new TypeError('Position must be a Vector2D instance');

    this.position = position;
    this.radius = radius;
    this.color = color;
    this.blurColor = blurColor;
  }


  draw(ctx) {
    ctx.shadowBlur = this.radius;           // taille du halo
    ctx.shadowColor = this.blurColor;       // couleur du halo
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }


}