function setup() {
  // Canvas Creation(width,height)
  createCanvas(600, 600);
  
  // Using degrees instead of radians for easier math with rotation
  angleMode(DEGREES);
}

function draw() {
  // Dark blue background
  background(10, 10, 25);
  
  // Move the origin point to the center of the canvas
  translate(width / 2, height / 2);

  // To get the current time from the computer's clock
  let hr = hour();
  let mn = minute();
  let sc = second();
  
  // Map the hour to a circle size
  let sunSize = map(hr % 12, 0, 12, 40, 150);
  
  noStroke();
  fill(255, 200, 50, 150);
  
  // To draw the sun and 'sin(frameCount * 2) * 5'to make it pulse slightly
  circle(0, 0, sunSize + sin(frameCount * 2) * 5);

  
  //The Planet Orbiting
  // Map minutes (0-60) to determine how far out the planet's path is
  let orbitDist = map(mn, 0, 60, 80, 250);
  
  noFill();
  stroke(255, 50); // A White line for the orbit path
  circle(0, 0, orbitDist * 2);

  //The Small Moon
  // 'push' saves the current drawing state
  push();
  
  // Map seconds to a rotation angle
  let angle = map(sc, 0, 60, 0, 360);
  rotate(angle);
  
  // The Planet: Drawn at the current orbit distance
  fill(100, 150, 255);
  noStroke();
  circle(orbitDist, 0, 20);
  
  // The Moon: Spinning around the planet
  push();
  // Set the moon's center at the planet's location
  translate(orbitDist, 0);
  // Spin the moon based on the frame count
  rotate(frameCount * 7);
  fill(200);
  // Place the moon 25 pixels away from the planet
  circle(25, 0, 8);
  pop(); // Restore to planet position
  pop(); // Restore to center of screen

}