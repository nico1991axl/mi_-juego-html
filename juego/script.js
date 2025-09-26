const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

let player = { x: 50, y: 50, size: 30, speed: 5 };
let ball = randomBall();
let score = 0;
const keys = {};

function randomBall() {
  return {
    x: Math.random() * (canvas.width - 20),
    y: Math.random() * (canvas.height - 20),
    size: 20
  };
}

window.addEventListener('keydown', e => keys[e.key] = true);
window.addEventListener('keyup',   e => keys[e.key] = false);

function update() {
  if (keys['ArrowUp'] && player.y > 0) player.y -= player.speed;
  if (keys['ArrowDown'] && player.y + player.size < canvas.height) player.y += player.speed;
  if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
  if (keys['ArrowRight'] && player.x + player.size < canvas.width) player.x += player.speed;

  // Colisión con la pelota
  if (player.x < ball.x + ball.size &&
      player.x + player.size > ball.x &&
      player.y < ball.y + ball.size &&
      player.y + player.size > ball.y) {
    score++;
    document.getElementById('score').textContent = score;
    ball = randomBall();
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Jugador
  ctx.fillStyle = 'dodgerblue';
  ctx.fillRect(player.x, player.y, player.size, player.size);

  // Pelota
  ctx.fillStyle = 'red';
  ctx.beginPath();
  ctx.arc(ball.x + ball.size/2, ball.y + ball.size/2, ball.size/2, 0, Math.PI * 2);
  ctx.fill();
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
