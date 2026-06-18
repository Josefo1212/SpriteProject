import Animation from './animation.js';

export default class Sprite {
  constructor() {
    this.animations = {
      'idle': new Animation('Imagenes', '1_IDLE', 15),
      'walk': new Animation('Imagenes', '2_WALK', 6)
    };
    this.state = 'idle';
    this.flipped = false;
  }

  setState(newState) {
    const targetAnimation = this.animations[newState];
    if (targetAnimation) {
      this.state = newState;
      targetAnimation.frame = 0;
      targetAnimation.counter = 0;
    }
  }

  update() {
    this.animations[this.state]?.advance();
  }

  render(ctx, x, y) {
    this.animations[this.state]?.render(ctx, x, y, this.flipped);
  }
}