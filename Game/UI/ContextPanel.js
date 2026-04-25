class ContextPanel extends Component {
    constructor(name = "ContextPanel") {
        super(name)
        this.drawing = true
        this.displayString = "Empty"
    }
    update(ctx) {
        this.drawing = false
    }
    draw(ctx) {
        if (this.drawing) {
            ctx.save()
            ctx.globalAlpha = .5
            ctx.fillStyle = "black"
            ctx.font = Globals.dFont
            ctx.beginPath()
            ctx.rect(Engine.viewportSizeX / 4, Engine.viewportSizeY - Engine.viewportSizeY / 4.5, Engine.viewportSizeX / 2, Engine.viewportSizeY / 12)
            ctx.fill()
            ctx.fillStyle = "white"
            ctx.globalAlpha = 1
            ctx.textAlign = "center"
            ctx.fillText(this.displayString, Engine.viewportSizeX / 2, Engine.viewportSizeY - Engine.viewportSizeY / 6, Engine.viewportSizeX / 2)
            ctx.restore()
        }
    }
}

window.ContextPanel = ContextPanel