export default class Animation {
  constructor(path, name, rate) {
    this.images = [];
    this.height = 120;
    this.width = 120;
    this.frame = 0;
    this.rate = rate;
    this.counter = 0;
    this.loaded = 0;
    this.total = 5;
    this.ready = false;
    
    for(let i = 0; i < this.total; i++) {
      const img = new Image();
      img.onload = () => {
        this.loaded++;
        if(i === 0) {
          this.width = 120 * (img.width / img.height);
        }
        if(this.loaded === this.total) {
          this.ready = true;
        }
      };
      img.onerror = () => {
        this.loaded++;
        const canvas = document.createElement('canvas');
        canvas.width = 120;
        canvas.height = 120;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FF6B35';
        ctx.fillRect(30, 40, 60, 60);
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(60, 30, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.fillRect(50, 25, 10, 8);
        ctx.fillRect(70, 25, 10, 8);
        ctx.fillStyle = 'black';
        ctx.fillRect(55, 28, 4, 4);
        ctx.fillRect(75, 28, 4, 4);
        this.images[i] = canvas;
        if(this.loaded === this.total) {
          this.ready = true;
        }
      };
      img.src = `${path}/${name}_00${i}.png`;
      this.images.push(img);
    }
  }
  
  advance() {
    if(!this.ready) return;
    this.counter++;
    if(this.counter > this.rate) {
      this.frame = (this.frame + 1) % this.images.length;
      this.counter = 0;
    }
  }
  
  render(ctx, x, y) {
    if(!this.ready || !this.images[this.frame]) return;
    ctx.drawImage(this.images[this.frame], x, y, this.width, this.height);
  }
}