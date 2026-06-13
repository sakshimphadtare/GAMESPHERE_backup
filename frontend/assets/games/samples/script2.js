// Canvas setup
let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");
let canvasWidth = 800;
let canvasHeight = 600;
canvas.width = canvasWidth;
canvas.height = canvasHeight;

// Paddle setup
let paddleWidth = 100;
let paddleHeight = 10;
let paddleX = (canvasWidth - paddleWidth) / 2;

// Ball setup
let ballRadius = 10;
let ballX = canvasWidth / 2;
let ballY = canvasHeight - 30;
let ballSpeedX = 5;
let ballSpeedY = -5;

// Game over flag
let gameOver = false;

// Brick setup
let brickRowCount = 5;
let brickColumnCount = 8;
let brickWidth = 75;
let brickHeight = 20;
let brickPadding = 10;
let brickOffsetTop = 30;
let brickOffsetLeft = 30;

let bricks = [];
for (let c = 0; c < brickColumnCount; c++) {
    bricks[c] = [];
    for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
    }
}



// Event listener for mouse movement
canvas.addEventListener("mousemove", function(event) {
    let mouseX = event.clientX - canvas.offsetLeft;
    if (mouseX > 0 && mouseX < canvasWidth) {
        paddleX = mouseX - paddleWidth / 2;
    }
});

// Draw functions
function drawPaddle() {
    ctx.beginPath();
    ctx.rect(paddleX, canvasHeight - paddleHeight, paddleWidth, paddleHeight);
    ctx.fillStyle = "#0095DD";
    ctx.fill();
    ctx.closePath();
}

function drawBall() {
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fillStyle = "#0095DD";
    ctx.fill();
    ctx.closePath();
}

function drawGameOver() {
    ctx.font = "30px Arial";
    ctx.fillStyle = "#0095DD";
    ctx.fillText("Game Over", canvasWidth / 2 - 100, canvasHeight / 2);
}

function draw() {
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    drawPaddle();
    drawBall();
    
    // Ball movement
    ballX += ballSpeedX;
    ballY += ballSpeedY;

    // Ball collision with walls
    if (ballX + ballSpeedX > canvasWidth - ballRadius || ballX + ballSpeedX < ballRadius) {
        ballSpeedX = -ballSpeedX;
    }
    if (ballY + ballSpeedY < ballRadius) {
        ballSpeedY = -ballSpeedY;
    } else if (ballY + ballSpeedY > canvasHeight - ballRadius) {
        // Ball collision with paddle
        if (ballX > paddleX && ballX < paddleX + paddleWidth) {
            ballSpeedY = -ballSpeedY;
        } else {
            // Game over
            gameOver = true;
        }
    }

    if (gameOver) {
        drawGameOver();
    } else {
        requestAnimationFrame(draw);
    }
}

draw();

