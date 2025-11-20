// ------------------------------------------------------------
// Étoile-rosace animée
// ------------------------------------------------------------

let points = 8;         // nombre de pointes de l'étoile
let layers = 5;         // couches concentriques
let baseRadius = 50;    // rayon de la couche centrale
let cx, cy;
let t = 0;              // temps pour animation

function setup() {
  createCanvas(600, 600);
  angleMode(RADIANS);
  noFill();
  cx = width / 2;
  cy = height / 2;
}

function draw() {
  background("#26004d");

  // Halo lumineux autour
  drawGlow(cx, cy, 320);

  push();
  translate(cx, cy);

  // Chaque couche de l'étoile-rosace
  for (let l = 1; l <= layers; l++) {
    let r = baseRadius + l * 40; // rayon de la couche
    let wave = 15 * sin(t + l);  // ondulation pour animation

    strokeWeight(2);
    let hue = (l * 40 + t * 50) % 360; // couleur animée
    stroke(color(`hsla(${hue}, 90%, 65%, 0.9)`));

    beginShape();
    for (let i = 0; i < points * 10; i++) {
      let a = TWO_PI * i / (points * 10);
      // rayon modulé pour créer les pointes
      let radius = r + wave * sin(points * a);
      let x = radius * cos(a);
      let y = radius * sin(a);
      vertex(x, y);
    }
    endShape(CLOSE);
  }

  pop();

  t += 0.02; // vitesse de l'animation
}

// ------------------------------------------------------------
// Halo lumineux central
// ------------------------------------------------------------
function drawGlow(x, y, maxR) {
  push();
  noStroke();
  for (let r = maxR; r > 0; r -= 6) {
    let c = color(120, 0, 255);
    c.setAlpha(map(r, 0, maxR, 0, 30));
    fill(c);
    ellipse(x, y, r * 2);
  }
  pop();
}
