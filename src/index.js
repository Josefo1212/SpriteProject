import Sprite from './sprite.js';

const sprite = new Sprite();
const keys = {
  ArrowLeft: false,
  ArrowRight: false,
  ArrowUp: false,
  ArrowDown: false
};

const CONFIG = {
  SPEED: 3,
  SPRITE_SIZE: 120,
  BOTTOM_PADDING: 130
};

let posX = 350;
let posY = 150;

const handleKey = (e, isPressed) => {
  if (e.key in keys) {
    keys[e.key] = isPressed;
    e.preventDefault();
  }
};

document.addEventListener('keydown', (e) => handleKey(e, true));
document.addEventListener('keyup', (e) => handleKey(e, false));

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  const backgroundGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  backgroundGradient.addColorStop(0, '#1a1a3e');
  backgroundGradient.addColorStop(0.5, '#2a1a4e');
  backgroundGradient.addColorStop(1, '#0a0a2a');

  function loop() {
    let moving = false;

    if (keys.ArrowLeft) {
      posX = Math.max(0, posX - CONFIG.SPEED);
      moving = true;
      sprite.flipped = true; // Si el personaje original mira a la derecha, true lo voltea a la izquierda
    }
    if (keys.ArrowRight) {
      posX = Math.min(canvas.width - CONFIG.SPRITE_SIZE, posX + CONFIG.SPEED);
      moving = true;
      sprite.flipped = false; // false lo deja en su dirección original
    }
    if (keys.ArrowUp) {
      posY = Math.max(0, posY - CONFIG.SPEED);
      moving = true;
    }
    if (keys.ArrowDown) {
      posY = Math.min(canvas.height - CONFIG.BOTTOM_PADDING, posY + CONFIG.SPEED);
      moving = true;
    }

    const targetState = moving ? 'walk' : 'idle';
    if (sprite.state !== targetState) {
      sprite.setState(targetState);
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = backgroundGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    ctx.beginPath();

    for (let i = 0; i <= canvas.width; i += 50) {
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
    }
    for (let j = 0; j <= canvas.height; j += 50) {
      ctx.moveTo(0, j);
      ctx.lineTo(canvas.width, j);
    }
    ctx.stroke();

    sprite.update();
    sprite.render(ctx, posX, posY);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.font = '12px Arial';
    ctx.fillText(`X: ${Math.round(posX)} Y: ${Math.round(posY)}`, 10, 25);

    requestAnimationFrame(loop);
  }

  loop();
});