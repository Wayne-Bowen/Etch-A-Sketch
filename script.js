const container = document.querySelector("#container");
const button = document.querySelector("#resizeBtn");


createGrid(16);

button.addEventListener('click', () => {
    let userInput =prompt("Enter number of squares per side (max 100)");
    userInput= Number(userInput);

if (userInput > 0 && userInput <= 100) {
    createGrid(userInput);
}else {
        alert("Please enter a number between 1 and 100.");
}
})
function createGrid(size) {
     container.innerHTML = "";
     const totalSquares = size * size;
     const squareSize = 960 / size;

    for ( let i = 0; i < totalSquares; i++) {
    const square = document.createElement("div");

    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    
    square.classList.add("square");
    square.addEventListener("mouseover", () => {
        square.style.backgroundColor = "black";
    })
    container.appendChild(square);
}
     
}