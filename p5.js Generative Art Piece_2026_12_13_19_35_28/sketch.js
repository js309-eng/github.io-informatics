function setup() {
  createCanvas(600, 600);
  background("lightblue");

  fill("white")
  circle(150, 300, 250); 
  
  fill("lightgreen")
  circle(150, 300, 125)

  fill("black")
  circle(150 + random(-10, 10), 300 + random(-10, 10), 50);

  fill("white")
  circle(450, 300, 250)

  fill("lightgreen")
  circle(450, 300, 125)

  fill("black")
  circle(450 + random(-10, 10), 300 + random(-10, 10), 50);

  circle(300, 450, 75)

  fill("pink")
  circle(300 + random(-7.5, 7.5), 475 + random(-7.5, 7.5), 25);
}
