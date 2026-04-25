class PopUpPanel extends Component {
    constructor() {
        super()
        this.drawing = false
        this.message = "Empty"
        this.duration = 3
        this.timeToDuration = 0
    }
    beginPlay() {
        this.sendMessage(Engine.currentScene.levelName)
    }
    update(ctx) {
        if(this.drawing) {
            this.timeToDuration += Time.deltaTime
            if(this.timeToDuration > this.duration) {
                this.drawing = false
            }
        }
    }
    draw(ctx) {
        if(this.drawing) {
            ctx.save()
            ctx.globalAlpha = .5
            ctx.fillStyle = "black"
            ctx.font = Globals.dFont
            ctx.beginPath()
            ctx.rect(Engine.viewportSizeX / 4, Engine.viewportSizeY / 9, Engine.viewportSizeX / 2, Engine.viewportSizeY / 12)
            ctx.fill()
            ctx.fillStyle = "white"
            ctx.globalAlpha = 1
            ctx.textAlign = "center"
            ctx.fillText(this.message, Engine.viewportSizeX / 2, Engine.viewportSizeY / 6, Engine.viewportSizeX / 2)
            ctx.restore()
        }
    }
    sendMessage(message = "Empty", duration = this.duration) {
        this.drawing = true
        this.message = message
        this.duration = duration
        this.timeToDuration = 0
    }
}

window.PopUpPanel = PopUpPanel