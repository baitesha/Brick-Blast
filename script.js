
const playButton = document.getElementById("playButton");
const menu = document.getElementById("menu");
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Paddle settings
let paddleWidth = 130;
let paddleHeight = 15;
let paddleX = (canvas.width - paddleWidth) / 2;
let paddleY = canvas.height - 40;
let paddleSpeed = 7;

// Ball settings
let ballX = 400;
let ballY = 250;
let ballRadius = 8;
let ballSpeedX = 2;
let ballSpeedY = -2.5;
let ballLaunched = false;
let gameRunning = false;

// Controls
const keys = {};

document.addEventListener("keydown", function (event) {
    keys[event.code] = true;

    if (gameRunning && ["Space", "ArrowLeft", "ArrowRight"].includes(event.code)) {
        event.preventDefault();
    }

    if (event.code === "Space" && gameRunning) {
        ballLaunched = true;
    }
});

document.addEventListener("keyup", function (event) {
    keys[event.code] = false;
});

window.addEventListener("blur", function () {
    for (let key in keys) {
        keys[key] = false;
    }
});

// Brick settings
const brickRows = 4;
const brickColumns = 8;
const brickWidth = 80;
const brickHeight = 25;
const brickPadding = 10;
const brickOffsetTop = 60;
const brickOffsetLeft = 45;

let bricks = [];
let score = 0;

const brickColors = [
    "#e5b94e",
    "#79bb58",
    "#58a9d9",
    "#a855f7"
];

// Start game
playButton.addEventListener("click", function () {
    if (gameRunning) return;

    menu.style.display = "none";
    canvas.style.display = "block";

    gameRunning = true;
    createBricks();
    gameLoop();
});

// Draw paddle
function drawPaddle() {
    ctx.fillStyle = "#79bb58";
    ctx.fillRect(paddleX, paddleY, paddleWidth, paddleHeight);
}

// Draw ball
function drawBall() {
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fill();
}

// Smooth paddle movement
function updatePaddle() {
    if (keys["KeyD"] || keys["ArrowRight"]) {
        paddleX += paddleSpeed;
    }

    if (keys["KeyA"] || keys["ArrowLeft"]) {
        paddleX -= paddleSpeed;
    }

    if (paddleX < 0) {
        paddleX = 0;
    }

    if (paddleX > canvas.width - paddleWidth) {
        paddleX = canvas.width - paddleWidth;
    }
}

// Create bricks
function createBricks() {
    bricks = [];

    for (let row = 0; row < brickRows; row++) {
        for (let col = 0; col < brickColumns; col++) {
            bricks.push({
                x: brickOffsetLeft + col * (brickWidth + brickPadding),
                y: brickOffsetTop + row * (brickHeight + brickPadding),
                color: brickColors[row],
                health: 1,
                active: true
            });
        }
    }
}

// Draw bricks
function drawBricks() {
    for (let brick of bricks) {
        if (brick.active) {
            ctx.fillStyle = brick.color;
            ctx.fillRect(brick.x, brick.y, brickWidth, brickHeight);

            ctx.strokeStyle = "#101b30";
            ctx.lineWidth = 3;
            ctx.strokeRect(brick.x, brick.y, brickWidth, brickHeight);

            ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
            ctx.fillRect(brick.x + 4, brick.y + 4, brickWidth - 8, 4);
        }
    }
}

// Brick collision
function checkBrickCollision() {
    for (let brick of bricks) {
        if (!brick.active) continue;

        if (
            ballX + ballRadius > brick.x &&
            ballX - ballRadius < brick.x + brickWidth &&
            ballY + ballRadius > brick.y &&
            ballY - ballRadius < brick.y + brickHeight
        ) {
            brick.health--;

            if (brick.health <= 0) {
                brick.active = false;
                score += 100;
            }

            ballSpeedY = -ballSpeedY;
            break;
        }
    }
}

// Score
function drawScore() {
    ctx.font = "24px VT323";
    ctx.fillStyle = "white";
    ctx.fillText("SCORE: " + score, 20, 30);
}

// Main game loop
function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    updatePaddle();

    if (ballLaunched) {
        ballX += ballSpeedX;
        ballY += ballSpeedY;

        // Left and right walls
        if (ballX + ballRadius >= canvas.width) {
            ballX = canvas.width - ballRadius;
            ballSpeedX = -Math.abs(ballSpeedX);
        }

        if (ballX - ballRadius <= 0) {
            ballX = ballRadius;
            ballSpeedX = Math.abs(ballSpeedX);
        }

        // Top wall
        if (ballY - ballRadius <= 0) {
            ballY = ballRadius;
            ballSpeedY = Math.abs(ballSpeedY);
        }

        // Paddle collision
        if (
            ballSpeedY > 0 &&
            ballY + ballRadius >= paddleY &&
            ballY <= paddleY &&
            ballX + ballRadius > paddleX &&
            ballX - ballRadius < paddleX + paddleWidth
        ) {
            ballSpeedY = -Math.abs(ballSpeedY);
            ballY = paddleY - ballRadius;
        }

        // Game over
        if (ballY - ballRadius > canvas.height) {
            gameRunning = false;
            alert("Game Over! Score: " + score);
            document.location.reload();
            return;
        }

        checkBrickCollision();

    } else {
        ballX = paddleX + paddleWidth / 2;
        ballY = paddleY - ballRadius;
    }

    drawBricks();
    drawPaddle();
    drawBall();
    drawScore();

    // Launch message
    if (!ballLaunched) {
        ctx.font = "24px VT323";
        ctx.fillStyle = "white";
        ctx.textAlign = "center";

        ctx.fillText(
            "PRESS SPACE TO LAUNCH",
            canvas.width / 2,
            canvas.height / 2 + 50
        );

        ctx.textAlign = "left";
    }

    requestAnimationFrame(gameLoop);
}

