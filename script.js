// ===============================
// Part 2: Functions with Parameters
// ===============================

// Global variable for demonstration
let lastCalculatedArea = 0;

// Function to calculate area
function calculateArea() {
  // Local variables (function scope)
  let width = document.getElementById("width").value;
  let height = document.getElementById("height").value;

  // Convert to numbers
  width = Number(width);
  height = Number(height);

  // Calculate and store in global variable
  lastCalculatedArea = width * height;

  // Display result
  document.getElementById("areaResult").textContent =
    `The area is: ${lastCalculatedArea}`;
}

// ===============================
// Part 3: JS + CSS Combined Animation
// ===============================

function triggerAnimation() {
  const box = document.getElementById("animatedBox");
  box.classList.add("animate");
}

function resetAnimation() {
  const box = document.getElementById("animatedBox");
  box.classList.remove("animate");
}
