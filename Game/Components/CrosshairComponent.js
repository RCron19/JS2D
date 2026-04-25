class CrosshairComponent extends Component {
    constructor() {
        super()
        this.posX = 0
        this.posY = 0
        this.drawing = false
        this.radius = 25
    }
    beginPlay() {

    }
    update(ctx) {
        this.posX = Input.mousePositionScene.x
        this.posY = Input.mousePositionScene.y
    }
    draw(ctx) {
        ctx.save()
        ctx.globalAlpha = .5
        ctx.beginPath()
        ctx.strokeStyle = "red"
        ctx.lineWidth = Globals.lineWidth
        ctx.arc(this.posX, this.posY, this.radius, 0, (Math.PI * 2))
        ctx.moveTo(this.posX + (this.radius / 4), this.posY)
        ctx.lineTo(this.posX + (this.radius), this.posY)
        ctx.moveTo(this.posX - (this.radius / 4), this.posY)
        ctx.lineTo(this.posX - (this.radius), this.posY)
        ctx.moveTo(this.posX, this.posY + (this.radius / 4))
        ctx.lineTo(this.posX, this.posY + (this.radius))
        ctx.moveTo(this.posX, this.posY - (this.radius / 4))
        ctx.lineTo(this.posX, this.posY - (this.radius))
        ctx.stroke()
        ctx.restore()
    }
    getPosAsVector() {
        return new Vector(this.posX, this.posY)
    }
}

window.CrosshairComponent = CrosshairComponent