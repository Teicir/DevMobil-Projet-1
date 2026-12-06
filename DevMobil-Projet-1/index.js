// ==========================================================
// IMPORTS
// ==========================================================
import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import StageRenderer from "./class/StageRenderer.js";
import GridLayout from "./class/GridLayout.js";
import PathFollower from "./class/PathFollower.js";
import Circle from "./class/Circle.js";
import Tweens from "./class/Tweens.js";


// CANVAS
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
ctx.canvas.width = ctx.canvas.clientWidth;
ctx.canvas.height = ctx.canvas.clientHeight;


const cellSize = 20;
const rows = Math.floor(ctx.canvas.clientHeight / cellSize);
const cols = Math.floor(ctx.canvas.clientWidth / cellSize);
const layout = new GridLayout(cellSize);


// Fabrique un terrain : hasard à 55 %, puis 8 générations de la règle B678/S345678
function createStage() {
  const stage = new AutomatonWithPathfinding({
    rows,
    cols,
    aliveProbability: 0.55,          // 55 % de sol au départ
    birth: [6, 7, 8],                // B678
    survival: [3, 4, 5, 6, 7, 8],    // S345678
  });
  for (let i = 0; i < 8; i++) {
    stage.applyRule();               // une génération
  }
  return stage;
}


const tweens = new Tweens();     // le gestionnaire d'animations 

let stage;                       
let circle;                      
let follower;                   
let renderer;                   
let destination = null;         
let reachable = true;            

// Prépare une partie complète : un terrain, un cercle, son suiveur, le dessinateur.
function startNewStage() {

  stage = createStage();
  while (stage.getFreeCells().length === 0) {
    stage = createStage();
  }


  const startCell = stage.getRandomFreeCell();
  circle = new Circle({
    position: layout.cellCenter(startCell.row, startCell.col),
    radius: cellSize * 0.35,
    color: 'royalblue',          
    blurColor: 'deepskyblue',    
  });


  follower = new PathFollower({
    circle,
    cell: startCell,
    stage,
    layout,
    tweens,
    speed: 0.1,                  // 0,1 px/ms = 100 px par seconde
  });


    renderer = new StageRenderer({
    stage,
    ctx,
    layout,
    colorFree: '#edd9a3',        
    colorWall: '#9c5b2e',        
  });


  destination = null;
  reachable = true;
}

startNewStage();


const newStageButton = document.querySelector('#new-stage');

newStageButton.addEventListener('click', () => {

  if (follower.isMoving()) return;


  startNewStage();
});



// La destination
canvas.addEventListener('pointerdown', event => {

  if (follower.isMoving()) return;


  const cell = layout.cellAt(event.clientX, event.clientY);


  if (!stage.isWalkable(cell.row, cell.col)) return;


  destination = cell;

  if (follower.isAt(destination)) {
    reachable = true;
    return;
  }

  stage.flowFieldTo(destination.row, destination.col);

  reachable = follower.hasPath();
  if (!reachable) return;          

  follower.moveToNextCell();
});

function tickUpdate(dt) {
  tweens.update(dt);                         
}

function tickRender() {
  renderer.render(circle, destination, reachable);  
}

MainLoop.setSimulationTimestep(1000 / 60);
MainLoop
  .setUpdate(tickUpdate)
  .setDraw(tickRender)
  .start();

// Pause automatique quand l'onglet est caché
document.addEventListener('visibilitychange', () => {
  document.hidden ? MainLoop.stop() : MainLoop.start();
});