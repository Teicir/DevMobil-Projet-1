// ==========================================================
// Petites fonctions de calcul, utilisables partout.
// "export" (sans default) : on les importe avec des accolades,
// par ex. import { moduloEuclidian } from '../lib/math.js';
// ==========================================================

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


// Un modulo qui ne donne jamais de résultat négatif.

export function moduloEuclidian(op1, op2) {
  return ((op1 % op2) + op2) % op2;
}