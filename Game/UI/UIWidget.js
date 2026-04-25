class UIWidget extends Component {
    constructor(viewportPosX = 0, viewportPosY = 0, sizeX = 50, sizeY = 50, backgroundColor = "black", backgroundOpacity = .5) {
        super()
        this.viewportPosX = viewportPosX
        this.viewportPosY = viewportPosY
        this.sizeX = sizeX
        this.sizeY = sizeY
        this.backgroundColor = backgroundColor
        this.backgroundOpacity = backgroundOpacity
        this.drawing = false
    }
    draw(ctx) {
        if (this.drawing) {
            ctx.save()
            ctx.globalAlpha = this.backgroundOpacity
            ctx.fillStyle = this.backgroundColor
            ctx.beginPath()
            ctx.rect(this.viewportPosX, this.viewportPosY, this.sizeX, this.sizeY)
            ctx.fill()
            ctx.restore()
        }
    }

}

window.UIWidget = UIWidget