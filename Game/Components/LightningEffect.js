class LightningEffect extends Component {
    constructor() {
        super()
        this.flashing = false
        this.delay = 1
        this.timeToDelay = 0
        this.flashAlpha = 0
        this.flashDuration = .5
        this.flashProgress = 0
    }
    update(ctx) {
        if(this.timeToDelay > this.delay) {
            if(this.flashProgress < this.flashDuration) {
                this.flashing = true
                this.flashProgress += Time.deltaTime
                if(this.flashProgress < this.flashDuration / 2) { //Fade out
                    this.flashAlpha = 1 - this.flashProgress / (this.flashDuration)
                } else { //Flash over, reset
                    this.timeToDelay = 0
                    this.delay = Math.random() * 10
                    this.flashProgress = 0
                }
            }
        } else {
            this.timeToDelay += Time.deltaTime
            this.flashing = false
        }
    }
    draw(ctx) {
        if(this.flashing && this.flashAlpha > 0) {
            ctx.save()
            ctx.globalAlpha = this.flashAlpha
            ctx.fillStyle = "white"
            ctx.beginPath()
            ctx.rect(this.transform.x, this.transform.y, Engine.viewportSizeX, Engine.viewportSizeY)
            ctx.fill()
            ctx.restore()
        }
    }
}

window.LightningEffect = LightningEffect