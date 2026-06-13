let currMoleTile;
let currPlantTile;
let score = 0;
let gameOver = false;

window.onload = function () {
    setGame();
    const resetBtn = document.getElementById("resetBtn");
    resetBtn.addEventListener("click", resetGame);


}

function setGame() {
    // setting up the grid for game board in html
    for (i = 0; i < 9; i++) {   // i goes from 0 to 8,means it stops at 9
        // <div id="0-8"></div>
        tile = document.createElement("div");
        tile.id = i.toString();
        tile.addEventListener("click", selectTile)
        document.getElementById("board").appendChild(tile);
    }
    setInterval(setMole, 1000);  //1000 ms=1s
    setInterval(setPlant, 2000);  //2000 ms=2s


}
function getRandomTile() {
    //math.random --> 0-1 --> (0-1) * 9 = (0-9) --> round down to (0-8) integers
    let num = Math.floor(Math.random() * 9);
    return num.toString();
}


function setMole() {
    if (gameOver) {
        return;
    }
    if (currMoleTile) {
        currMoleTile.innerHTML = "";

    }

    let mole = document.createElement("img");
    mole.src = "/frontend/assets/games/WhackaMole/monty-mole.png";

    let num = getRandomTile();
    if (currPlantTile && currPlantTile.id == num) {
        return;
    }
    currMoleTile = document.getElementById(num);
    currMoleTile.appendChild(mole);

}
function setPlant() {
    if (gameOver) {
        return;
    }
    if (currPlantTile) {
        currPlantTile.innerHTML = " ";
    }
    let plant = document.createElement("img");
    plant.src = "/frontend/assets/games/WhackaMole/piranha-plant.png";

    let num = getRandomTile();
    if (currMoleTile && currMoleTile.id == num) {
        return;
    }
    currPlantTile = document.getElementById(num);
    currPlantTile.appendChild(plant);
}
function selectTile() {
    if (gameOver) {
        return;
    }

    if (this == currMoleTile) {
        score += 10;
        document.getElementById("score").innerText = score.toString(); //updates the score
    }
    else if (this == currPlantTile) {
        document.getElementById("score").innerText = "GAME OVER: " + score.toString();
        gameOver = true;
    }
}
//Exit
if (document.getElementById("exitBtn")) {
    const logoutbtn = document.getElementById("exitBtn");

    logoutbtn.addEventListener("click", function () {
        window.location.href = "/frontend/pages/games-menu/Menu.html";
    });
}

//Reset Function
function resetGame() {
    score = 0;
    gameOver = false;
    document.getElementById("score").innerText = score.toString();

    if (currMoleTile) {
        currMoleTile.innerHTML = "";
        currMoleTile = null;
    }

    if (currPlantTile) {
        currPlantTile.innerHTML = "";
        currPlantTile = null;
    }
} 