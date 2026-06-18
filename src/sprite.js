import Animation from './animation.js';

export default class Sprite {
  constructor() {
    this.animations = {
      'idle': new Animation('Imagenes', '1_IDLE', 15, true),
      'walk': new Animation('Imagenes', '2_WALK', 6, true)
    };
    this.state = 'idle';
  }
  
  setState(newState) {
    if(this.animations[newState]) {
      this.state = newState;
      this.animations[newState].frame = 0;
      this.animations[newState].counter = 0;
    }
  }
  
  update() {
    if(this.animations[this.state]) {
      this.animations[this.state].advance();
    }
  }
  
  render(ctx, x, y) {
    if(this.animations[this.state]) {
      this.animations[this.state].render(ctx, x, y);
    }
  }
}