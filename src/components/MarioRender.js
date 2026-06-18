export class MarioRender {
    /**
     * @param {CanvasRenderingContext2D} context - El contexto de dibujo 2D del canvas
     */
    constructor(context) {
        if (!context) {
            throw new Error("[MarioRender] Se requiere un contexto CanvasRenderingContext2D válido.");
        }
        this.ctx = context;

        this.spriteSheet = new Image();
        this.spriteSheet.src = '../../dist/image/spriteMario.jpg'; // O .png según tu archivo

        this.FRAME_WIDTH = 90;   
        this.FRAME_HEIGHT = 105; 

        this.isSpriteLoaded = false;
        this.spriteSheet.onload = () => {
            this.isSpriteLoaded = true;
        };

        this.animFrame = 0;
        this.frameTicks = 0;
    } // <-- Aquí cierra el constructor

    /**
     * Dibuja el frame correcto de Mario
     */
    render(marioState) {
        if (!this.isSpriteLoaded) return; // Este return es legal porque está DENTRO de render()

        if (marioState.status === 'walking') {
            this.frameTicks++;
            if (this.frameTicks % 8 === 0) { 
                this.animFrame = (this.animFrame + 1) % 4; 
            }
        } else {
            this.animFrame = 0; 
        }

        // Llamamos al método pasándole el estado completo
        const { srcX, srcY } = this._calculateSpriteCut(marioState);

        const canvasY = this.ctx.canvas.height - marioState.posY - this.FRAME_HEIGHT;

        this.ctx.drawImage(
            this.spriteSheet,
            srcX, srcY,                           
            this.FRAME_WIDTH, this.FRAME_HEIGHT,  
            marioState.posX, canvasY,             
            this.FRAME_WIDTH, this.FRAME_HEIGHT   
        );
    } // <-- Aquí cierra el método render()

    /**
     * Determina las coordenadas exactas evitando los textos de la imagen
     * @private
     */
    _calculateSpriteCut(marioState) {
        const { status, direction } = marioState;

        const HORIZONTAL_MARGIN = 40; 
        const SPRITE_SPACING = 130;   

        if (status === 'jumping') {
            return { srcX: HORIZONTAL_MARGIN + SPRITE_SPACING, srcY: 310 }; 
        }

        if (status === 'crouching') {
            return { srcX: HORIZONTAL_MARGIN, srcY: 485 };
        }

        if (direction === 'left') {
            return { srcX: HORIZONTAL_MARGIN + (this.animFrame * SPRITE_SPACING), srcY: 155 };
        }

        // Todos estos returns son legales porque están DENTRO de _calculateSpriteCut()
        return { srcX: HORIZONTAL_MARGIN + (this.animFrame * SPRITE_SPACING), srcY: 0 };
    } // <-- Aquí cierra el método _calculateSpriteCut()

} // <-- Aquí cierra la clase MarioRender