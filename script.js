const bodyEl = document.querySelector("body");
const containerDiv = document.querySelector(".container");

const btn = document.querySelector(".btn");

function createCells(gridSize) {
  const totalCells = gridSize * gridSize;

  for (let i = 0; i < totalCells; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");

    cell.style.width = `calc(100% / ${gridSize})`;
    cell.style.height = `calc(100% / ${gridSize})`;

    containerDiv.appendChild(cell);

    cell.addEventListener("mouseenter", (e) => {
      cell.style.backgroundColor = `rgb(${randomRGBColor()}, ${randomRGBColor()}, ${randomRGBColor()})`;
    });
  }
}
createCells(16);

btn.addEventListener("click", (e) => {
  let userInput = prompt("How many cells do you want to create?: ", 0);
  if (userInput > 100) {
    alert("The maximum number of cells is 100");
    return;
  }
  containerDiv.innerHTML = "";
  createCells(userInput);
});

function randomRGBColor() {
  return Math.floor(Math.random() * 256);
}
