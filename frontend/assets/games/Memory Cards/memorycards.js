var errors = 0;
var cardList = [
    "darkness",
    "double",
    "fairy",
    "fighting",
    "fire",
    "grass",
    "lightning",
    "metal",
    "psychic",
    "water"
]
console.log("hello")
var cardSet;
var board = [];
var rows = 4;
var columns = 5;

var card1Selected;
var card2Selected;

window.onload = function() {
    shuffleCards();
    startGame();
}

function shuffleCards() {
    cardSet = cardList.concat(cardList); //two of each card
    console.log(cardSet);
    //shuffle
    for (let i = 0; i < cardSet.length; i++) {
        let j = Math.floor(Math.random() * cardSet.length); //get random index
        //swap
        let temp = cardSet[i];
        cardSet[i] = cardSet[j];
        cardSet[j] = temp;
    }
    console.log(cardSet);
}

function startGame() {
    //arrange the board 4x5
    for (let r = 0; r < rows; r++) {
        let row = [];
        for (let c = 0; c < columns; c++) {
            let cardImg = cardSet.pop();
            row.push(cardImg); //JS

            // <img id="0-0" class="card" src="water.jpg">
            let card = document.createElement("img");
            card.id = r.toString() + "-" + c.toString();
            card.src = cardImg + ".jpg";
            card.classList.add("card");
            card.addEventListener("click", selectCard);
            document.getElementById("board").append(card);
        }
        board.push(row);
    }

    console.log(board);
    setTimeout(hideCards, 1000);
}

function hideCards() {
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            let card = document.getElementById(r.toString() + "-" + c.toString());
            card.src = "/frontend/assets/games/Memory Cards/back.jpg";
        }
    }
}

function selectCard() {
    if (this.src.includes("back")) {
        if (!card1Selected) {
            card1Selected = this;

            let coords = card1Selected.id.split("-"); //"0-1" -> ["0", "1"]
            let r = parseInt(coords[0]);
            let c = parseInt(coords[1]);

            card1Selected.src = board[r][c] + ".jpg";
        } else if (!card2Selected && this != card1Selected) {
            card2Selected = this;

            let coords = card2Selected.id.split("-"); //"0-1" -> ["0", "1"]
            let r = parseInt(coords[0]);
            let c = parseInt(coords[1]);

            card2Selected.src = board[r][c] + ".jpg";
            setTimeout(update, 1000);
        }
    }
}

function update() {
    //if cards aren't the same, flip both back
    if (card1Selected.src != card2Selected.src) {
        card1Selected.src = "/frontend/assets/games/Memory Cards/back.jpg";
        card2Selected.src = "/frontend/assets/games/Memory Cards/back.jpg";
        errors += 1;
        document.getElementById("errors").innerText = errors;
    }

    card1Selected = null;
    card2Selected = null;
}

// Function to restart the game
function restartGame() {
    // Clear the board
    document.getElementById("board").innerHTML = "";
    // Reset variables
    cardSet = null;
    board = [];
    card1Selected = null;
    card2Selected = null;
    errors = 0;
    // Restart the game
    shuffleCards();
    startGame();
}
// Function to check if all cards have been matched
function checkWin() {
    let allMatched = true;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < columns; c++) {
            let card = document.getElementById(r.toString() + "-" + c.toString());
            if (card.src.includes("back")) {
                allMatched = false;
                break;
            }
        }
        if (!allMatched) break;
    }
    if (allMatched) {
        // Display "You won" message
        let winMessage = document.createElement("h2");
        winMessage.innerText = "You won the game!";
        document.body.appendChild(winMessage);
    }
}

function update() {
    //if cards aren't the same, flip both back
    if (card1Selected.src != card2Selected.src) {
        card1Selected.src = "/frontend/assets/games/Memory Cards/back.jpg";
        card2Selected.src = "/frontend/assets/games/Memory Cards/back.jpg";
        errors += 1;
        document.getElementById("errors").innerText = errors;
    } else {
        // Check if all cards have been matched after each successful match
        checkWin();
    }

    card1Selected = null;
    card2Selected = null;
}

//Exit
if (document.getElementById("exitBtn")) {
  const logoutbtn = document.getElementById("exitBtn");

  logoutbtn.addEventListener("click", function () {
    window.location.href = "/frontend/pages/games-menu/Menu.html";
  });
}

