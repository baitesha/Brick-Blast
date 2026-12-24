const playButton = document.getElementById("playButton");
const menu = document.getElementById("menu");
const canvas = document.getElementById("gameCanvas");

playButton.addEventListener("click", function () {
    menu.style.display = "none";
    canvas.style.display = "block";
    createBricks()
    gameLoop();
});
const ctx = canvas.getContext("2d");
let paddleX = 350;
let paddleY = 460;
let paddleWidth = 100;
let paddleHeight = 15;
let paddleSpeed = 5;
let ballX = 400;
let ballY = 250;
let ballRadius = 10;
let ballSpeedX = 3;
let ballSpeedY = -3;
function drawPaddle() {
    ctx.fillStyle = "#79bb58";
    ctx.fillRect(paddleX, paddleY, paddleWidth, paddleHeight);
}

function drawBall() {
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fill();
}

// Первоначальная отрисовка
drawPaddle();
drawBall();
document.addEventListener("keydown", function (event) {
    if (event.key === "d") {
        paddleX = paddleX + paddleSpeed;
    }
    if (event.key === "a") {
        paddleX = paddleX - paddleSpeed;
    }
    if (paddleX < 0) {
        paddleX = 0;
    }
    if (paddleX > canvas.width - paddleWidth) {
        paddleX = canvas.width - paddleWidth;
    }
});
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ballX += ballSpeedX;
    ballY += ballSpeedY;
    if (ballX + ballRadius > canvas.width || ballX - ballRadius < 0) {
        ballSpeedX = -ballSpeedX;
    }
    if (ballY - ballRadius < 0) {
        ballSpeedY = -ballSpeedY;
    }
    if (
        ballSpeedY > 0 &&
        ballY + ballRadius > paddleY &&
        ballY <= paddleY &&
        ballX > paddleX &&
        ballX < paddleX + paddleWidth
    ) {
        ballSpeedY = -ballSpeedY;
        ballY = paddleY - ballRadius;
    }
    if (ballY + ballRadius > canvas.height) {
        alert("Game Over!");
        document.location.reload();
    }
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
    drawBricks();
    drawPaddle();
    drawBall();
    requestAnimationFrame(gameLoop);
}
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
function drawBricks() {
    for (let brick of bricks) {
        if (brick.active) {
            ctx.strokeStyle = "#101b30";
            ctx.lineWidth = 3;
            ctx.strokeRect(brick.x, brick.y, brickWidth, brickHeight);

            ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
            ctx.fillRect(brick.x + 4, brick.y + 4, brickWidth - 8, 4);
            ctx.fillStyle = brick.color;
            ctx.fillRect(brick.x, brick.y, brickWidth, brickHeight);
        }
    }
}