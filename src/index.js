import Sprite from './sprite.js';

const sprite = new Sprite();
const keys = {
  ArrowLeft: false,
  ArrowRight: false,
  ArrowUp: false,
  ArrowDown: false
};

let posX = 350;
let posY = 150;
const SPEED = 3;

document.addEventListener('keydown', (e) => {
  if (e.key in keys) {
    keys[e.key] = true;
    e.preventDefault();
  }
});

document.addEventListener('keyup', (e) => {
  if (e.key in keys) {
    keys[e.key] = false;
    e.preventDefault();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');

  function loop() {
    let moving = false;

    if (keys.ArrowLeft) {
      posX -= SPEED;
      if (posX < 0) posX = 0;
      moving = true;
    }
    if (keys.ArrowRight) {
      posX += SPEED;
      if (posX > canvas.width - 120) posX = canvas.width - 120;
      moving = true;
    }
    if (keys.ArrowUp) {
      posY -= SPEED;
      if (posY < 0) posY = 0;
      moving = true;
    }
    if (keys.ArrowDown) {
      posY += SPEED;
      if (posY > canvas.height - 130) posY = canvas.height - 130;
      moving = true;
    }

    if (moving) {
      if (sprite.state !== 'walk') {
        sprite.setState('walk');
      }
    } else {
      if (sprite.state !== 'idle') {
        sprite.setState('idle');
      }
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#1a1a3e');
    gradient.addColorStop(0.5, '#2a1a4e');
    gradient.addColorStop(1, '#0a0a2a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for(let i = 0; i <= canvas.width; i += 50) {
      ctx.strokeStyle = 'rgba(255,255,255,0.03)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    sprite.update();
    sprite.render(ctx, posX, posY);

    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.font = '12px Arial';
    ctx.fillText(`X: ${Math.round(posX)} Y: ${Math.round(posY)}`, 10, 25);

    requestAnimationFrame(loop);
  }
  
  loop();
});