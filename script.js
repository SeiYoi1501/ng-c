// Lấy canvas và context
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Kích thước chim
const bird = {
  x: 50,
  y: 150,
  width: 30,
  height: 30,
  gravity: 0.4,   // chim rơi chậm hơn
  lift: -10,      // lực bay lên
  velocity: 0
};

// Ống
let pipes = [];
let frame = 0;
const pipeGap = 160;   // khoảng cách giữa 2 ống
const pipeWidth = 50;
const pipeSpeed = 2.5; // tốc độ ống nhanh hơn chút

// Điểm số
let score = 0;
let isGameOver = false;

// Lắng nghe click chuột (hoặc phím)
document.addEventListener("keydown", flap);
document.addEventListener("click", flap);

function flap() {
  if (!isGameOver) {
    bird.velocity = bird.lift;
  } else {
    resetGame();
  }
}

function resetGame() {
  bird.y = 150;
  bird.velocity = 0;
  pipes = [];
  score = 0;
  frame = 0;
  isGameOver = false;
}

// Vẽ chim (màu tím)
function drawBird() {
  ctx.fillStyle = "purple";
  ctx.fillRect(bird.x, bird.y, bird.width, bird.height);
}

// Vẽ ống
function drawPipes() {
  ctx.fillStyle = "green";
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);
    ctx.fillRect(pipe.x, canvas.height - pipe.bottom, pipeWidth, pipe.bottom);
  });
}

// Cập nhật ống
function updatePipes() {
  if (frame % 100 === 0) {
    let top = Math.random() * (canvas.height / 2);
    let bottom = canvas.height - top - pipeGap;
    pipes.push({ x: canvas.width, top: top, bottom: bottom });
  }

  pipes.forEach(pipe => {
    pipe.x -= pipeSpeed;
  });

  pipes = pipes.filter(pipe => pipe.x + pipeWidth > 0);
}

// Kiểm tra va chạm
function checkCollision() {
  pipes.forEach(pipe => {
    if (
      bird.x < pipe.x + pipeWidth &&
      bird.x + bird.width > pipe.x &&
      (bird.y < pipe.top || bird.y + bird.height > canvas.height - pipe.bottom)
    ) {
      isGameOver = true;
    }
  });

  if (bird.y + bird.height >= canvas.height) {
    isGameOver = true;
  }
}

// Hiển thị điểm
function drawScore() {
  ctx.fillStyle = "black";
  ctx.font = "24px Arial";
  ctx.fillText("Score: " + score, 10, 30);
}

// Vòng lặp game
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!isGameOver) {
    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    updatePipes();

    pipes.forEach(pipe => {
      if (pipe.x + pipeWidth === bird.x) {
        score++;
      }
    });

    drawBird();
    drawPipes();
    drawScore();

    checkCollision();
  } else {
    ctx.fillStyle = "red";
    ctx.font = "40px Arial";
    ctx.fillText("Game Over", 90, canvas.height / 2);
    ctx.font = "20px Arial";
    ctx.fillText("Click or Press any key to Restart", 40, canvas.height / 2 + 40);
  }

  frame++;
  requestAnimationFrame(draw);
}

draw();
