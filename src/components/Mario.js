const CONFIG = Object.freeze({
    SPEED: 5,
    GRAVITY: 0.6,
    JUMP_FORCE: 12,
    FLOOR_LEVEL: 20
});

export class Mario {
    constructor() {
        this.state = {
            posX: 50,
            posY: CONFIG.FLOOR_LEVEL,
            velY: 0,
            isJumping: false,
            status: 'idle',
            direction: 'right'
        };
    }

    update(keys) {
        this._applyVerticalPhysics(keys);
        this._applyHorizontalPhysics(keys);
    }

    _applyVerticalPhysics(keys) {
        if (keys.ArrowUp && !this.state.isJumping) {
            this.state.isJumping = true;
            this.state.velY = CONFIG.JUMP_FORCE;
        }

        if (this.state.isJumping) {
            this.state.posY += this.state.velY;
            this.state.velY -= CONFIG.GRAVITY;

            if (this.state.posY <= CONFIG.FLOOR_LEVEL) {
                this.state.posY = CONFIG.FLOOR_LEVEL;
                this.state.isJumping = false;
                this.state.velY = 0;
            }
            this.state.status = 'jumping';
        }
    }

    _applyHorizontalPhysics(keys) {
        if (this.state.isJumping) {
            if (keys.ArrowRight) this.state.posX += CONFIG.SPEED;
            if (keys.ArrowLeft) this.state.posX -= CONFIG.SPEED;
            return;
        }

        if (keys.ArrowDown) {
            this.state.status = 'crouching';
            return;
        }

        if (keys.ArrowRight) {
            this.state.posX += CONFIG.SPEED;
            this.state.direction = 'right';
            this.state.status = 'walking';
        } else if (keys.ArrowLeft) {
            this.state.posX -= CONFIG.SPEED;
            this.state.direction = 'left';
            this.state.status = 'walking';
        } else {
            this.state.status = 'idle';
        }
    }
}