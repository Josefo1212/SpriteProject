import Animation from './animation.js';

export default class Sprite {
  constructor() {
    this.animations = {
      'idle': new Animation('Imagenes', '1_IDLE', 15, true),
      'walk': new Animation('Imagenes', '2_WALK', 6, true),
      'run': new Animation('Imagenes', '3_RUN', 3, true),
      'jump': new Animation('Imagenes', '4_JUMP', 8, false),
      'attack': new Animation('Imagenes', '5_ATTACK', 5, false),
      'hurt': new Animation('Imagenes', '6_HURT', 10, false),
      'die': new Animation('Imagenes', '7_DIE', 15, false)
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