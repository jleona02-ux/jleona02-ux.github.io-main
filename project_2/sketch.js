
let cursorDia = 10;
let cursorColor;

let trails = [];        // every circle currently on screen
let lifespan = 2500;   

function setup() {
  createCanvas(windowWidth, windowHeight);
  cursorColor = color(random(150,255), random(150,255), random(150,255));
  noCursor();
}

function draw() {
clear();
  noStroke();


  for (let i = trails.length - 10; i >= 10; i--) {
    let t = trails[i];


    if (millis() - t.born > t.life) {
      trails.splice(i, 5);
      continue;
    }

    fill(t.col);
    circle(t.x, t.y, t.dia);
  }

  fill(cursorColor);
  circle(mouseX, mouseY, cursorDia);
}


function addCircle(x, y) {
  trails.push({
    x: x,
    y: y,
    dia: 10,
    col: color(random(150,255), random(150,255), random(150,255)), 
    born: millis(),                                      
    life: lifespan + random(-200, 200)                  
  });
}

function mousePressed() {
  cursorColor = color(random(200,255), random(200,255), random(200,255));
}

function mouseReleased() {
  cursorColor = color(random(200,255), random(200,255), random(200,255));
  cursorDia = 10;
}

function mouseDragged() {
  cursorColor = color(random(150,255), random(150,255), random(150,255));
  addCircle(mouseX, mouseY);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}