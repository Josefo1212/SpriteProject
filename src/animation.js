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
    this.path = path;
    this.name = name;

    this._initImages();
  }

  _initImages() {
    for (let i = 0; i < this.total; i++) {
      const img = new Image();

      img.onload = () => {
        this.loaded++;
        if (i === 0) {
          this.width = 120 * (img.width / img.height);
        }
        this._checkReadiness();
      };

      img.onerror = () => {
        this.loaded++;
        this.images[i] = this._generateFallbackSprite();
        this._checkReadiness();
      };

      img.src = `${this.path}/${this.name}_00${i}.png`;
      this.images.push(img);
    }
  }

  _checkReadiness() {
    if (this.loaded === this.total) {
      this.ready = true;
    }
  }

  _generateFallbackSprite() {
    const canvas = document.createElement('canvas');
    canvas.width = 120;
    canvas.height = 120;
    const ctx = canvas.getContext('2d');

    // Cuerpo
    ctx.fillStyle = '#FF6B35';
    ctx.fillRect(30, 40, 60, 60);

    // Cabeza
    ctx.fillStyle = '#FFD700';
    ctx.beginPath();
    ctx.arc(60, 30, 25, 0, Math.PI * 2);
    ctx.fill();

    // Ojos y pupilas
    ctx.fillStyle = 'white';
    ctx.fillRect(50, 25, 10, 8);
    ctx.fillRect(70, 25, 10, 8);
    ctx.fillStyle = 'black';
    ctx.fillRect(55, 28, 4, 4);
    ctx.fillRect(75, 28, 4, 4);

    return canvas;
  }

  advance() {
    if (!this.ready) return;

    this.counter++;
    if (this.counter > this.rate) {
      this.frame = (this.frame + 1) % this.images.length;
      this.counter = 0;
    }
  }

  render(ctx, x, y, flipped = false) {
    if (!this.ready || !this.images[this.frame]) return;

    if (flipped) {
      ctx.save();
      // Trasladar al centro de la imagen, escalar (voltear) y dibujar
      ctx.translate(x + this.width / 2, y + this.height / 2);
      ctx.scale(-1, 1);
      ctx.drawImage(this.images[this.frame], -this.width / 2, -this.height / 2, this.width, this.height);
      ctx.restore();
    } else {
      ctx.drawImage(this.images[this.frame], x, y, this.width, this.height);
    }
  }
}