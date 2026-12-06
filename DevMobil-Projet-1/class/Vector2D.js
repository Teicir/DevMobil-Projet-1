// Sert pour les positions (où est le cercle, où est le centre d'une case).
export default class Vector2D {


  constructor({ x, y }) {
    this.x = x;
    this.y = y;
  }

  static isVector2D(value) {
    return value instanceof Vector2D;
  }


  clone() {
    return new Vector2D({ x: this.x, y: this.y });
  }

  lerp(other, t) {
    this.x += (other.x - this.x) * t;
    this.y += (other.y - this.y) * t;
    return this;
  }

}