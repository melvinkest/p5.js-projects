// Declaring a variable to store our webcam video feed
let video;

function setup() {
  // Canvas Creation
  createCanvas(640, 480);
  
  // To allow the use video feed from the default webcam
  video = createCapture(VIDEO);
  
  // Setting the resolution of the video to match our canvas size
  video.size(640, 480);
  
  // Hiding the HTML video element below the canvas
  video.hide();
  
  // Setting the thickness of the lines
  strokeWeight(1.5);

  noFill();
}

function draw() {
  background(0);
  video.loadPixels(); //Load the pixel data of the video

  //Start at y=0, move down the screen in steps of 10 pixels
  for (let y = 0; y < video.height; y += 10) {
    beginShape();//To draw a single continuous thread across the screen
    stroke(100, 200, 255, 150);//Line Color
    
    //Move across the current row in steps of 20 pixels
    for (let x = 0; x < video.width; x += 20) {
      
      // Calculate the specific position for the current (x, y)
      // Then multiply by 4 because each pixel has 4 values: Red, Green, Blue, and Alpha
      let index = (x + y * video.width) * 4;
      
      // Grab the Red value to represent the brightness of that spot
      let bright = video.pixels[index];
      
      // Translate brightness into a vertical shift
      // This makes the line bend based on the light in the video
      let offset = map(bright, 0, 255, -15, 15);
      
      // Place a point for our curve at the current x, shifted by the brightness offset
      curveVertex(x, y + offset);
    }
    
    // Stop drawing this specific thread and move to the next row
    endShape();
  }
}