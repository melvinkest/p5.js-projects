// The final sentence
let targetText = "COMPARISON IS THE THIEF OF \nJOY";

// An array to hold the characters currently being shown on screen
let currentDisplay = [];

// A string containing all the 'glitchy' characters to use during the effect
let symbols = "!@#$%^&*()_+<>?:{}|";

function setup() {
  // Canvas of 600 pixels wide and 400 pixels high
  createCanvas(600, 400);

  // Monospaced font so characters don't jump around when they change
  textFont("Courier New");

  // Font size
  textSize(32);

  // Fill our display array with random symbols to start with
  // It starts at the same length as our target text
  for (let i = 0; i < targetText.length; i++) {
    currentDisplay[i] = symbols.charAt(floor(random(symbols.length)));
  }
}

function draw() {
  // Dark green background for that terminal look
  background(10, 15, 10);

  // Set the text color to a classic 'Call of Duty' green
  fill(0, 255, 70);

  // Speed Control
  if (frameCount % 5 === 0) {
    let unfixedIndices = [];

    // Find every character position that doesn't match the target text yet
    for (let i = 0; i < targetText.length; i++) {
      if (currentDisplay[i] !== targetText[i]) {
        unfixedIndices.push(i);
      }
    }

    // In case there are still 'unfixed' characters left
    if (unfixedIndices.length > 0) {
      // Pick one random position from the list of unfixed characters
      let randomIndex = random(unfixedIndices);

      // To change that position to its final, correct letter
      currentDisplay[randomIndex] = targetText[randomIndex];
    }
  }

  // Combine the array of characters back into a single string for display
  let displayText = currentDisplay.join("");

  // To make the text stay in the middle of the screen
  text(displayText, 50, height / 2);

  // A Faint green color for the horizontal lines
  stroke(0, 255, 0, 20);

  // To Draw thin lines across the whole screen
  for (let i = 0; i < height; i += 4) {
    line(0, i, width, i);
  }
}
