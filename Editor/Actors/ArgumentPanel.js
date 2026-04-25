class ArgumentPanel extends Actor {
    constructor(name = "ArgumentPanel") {
        super(name)
        this.actor = null
        this.drawing = false
        this.argsString = ""
    }
    update(ctx) {
        if (this.actor) {
            this.drawing = true

            if ( // Transform button
                Input.mouseDownThisFrame &&
                Input.mousePositionViewport.x > Engine.viewportSizeX - 300 &&
                Input.mousePositionViewport.x < Engine.viewportSizeX - 150 &&
                Input.mousePositionViewport.y > Engine.viewportSizeY - 240 &&
                Input.mousePositionViewport.y < Engine.viewportSizeY - 190
            ) {
                let userInput = prompt("Please enter transform values as (x y r):", this.actor.transform.x + " " + this.actor.transform.y + " " + this.actor.transform.r * (180 / Math.PI))
                if (userInput != null) {
                    let args = userInput.trim().split(/\s+/)
                    let [arg1 = this.actor.transform.x, arg2 = this.actor.transform.y, arg3 = this.actor.transform.r] = args
                    arg1 = Number(arg1)
                    arg2 = Number(arg2)
                    arg3 = Number(arg3)
                    this.actor.transform.x = arg1
                    this.actor.transform.y = arg2
                    this.actor.transform.r = arg3 * (Math.PI / 180)
                }
            }
            if ( // Arguments button
                Input.mouseDownThisFrame &&
                Input.mousePositionViewport.x > Engine.viewportSizeX - 300 &&
                Input.mousePositionViewport.x < Engine.viewportSizeX - 150 &&
                Input.mousePositionViewport.y > Engine.viewportSizeY - 140 &&
                Input.mousePositionViewport.y < Engine.viewportSizeY - 90
            ) {
                let userInput = prompt("Please enter constructor arguments as (arg1, arg2, arg3)", this.actor.getComponent("AssetDataComponent").args)
                if (userInput != null) {
                    this.argsString = userInput
                    this.actor.getComponent("AssetDataComponent").args = userInput
                }
            }
            if ( // Remove button
                Input.mouseDownThisFrame &&
                Input.mousePositionViewport.x > Engine.viewportSizeX - 300 &&
                Input.mousePositionViewport.x < Engine.viewportSizeX - 150 &&
                Input.mousePositionViewport.y > Engine.viewportSizeY - 90 &&
                Input.mousePositionViewport.y < Engine.viewportSizeY - 40
            ) {
                this.actor.destroy()
            }
        } else this.drawing = false
    }
    drawUI(ctx) {
        if (this.drawing) {
            ctx.fillStyle = "black"
            ctx.strokeStyle = "black"
            ctx.lineWidth = Globals.lineWidthThin
            ctx.font = Globals.dFont


            ctx.fillText(this.actor.name, Engine.viewportSizeX - 285, Engine.viewportSizeY - 300, 125)

            ctx.fillText("Transform", Engine.viewportSizeX - 285, Engine.viewportSizeY - 250, 125)
            ctx.fillStyle = "lightgrey"
            ctx.beginPath()
            ctx.rect(Engine.viewportSizeX - 300, Engine.viewportSizeY - 240, 150, 50)
            ctx.fill()
            ctx.stroke()
            ctx.fillStyle = "black"
            ctx.fillText(Math.round(this.actor.transform.x) + ", " + Math.round(this.actor.transform.y) + ", " + Math.round(this.actor.transform.r * (180 / Math.PI)), Engine.viewportSizeX - 285, Engine.viewportSizeY - 200, 125)

            ctx.fillText("Arguments", Engine.viewportSizeX - 285, Engine.viewportSizeY - 150, 125)
            ctx.fillStyle = "lightgrey"
            ctx.beginPath()
            ctx.rect(Engine.viewportSizeX - 300, Engine.viewportSizeY - 140, 150, 50)
            ctx.fill()
            ctx.stroke()
            ctx.fillStyle = "black"
            ctx.fillText(this.actor.getComponent("AssetDataComponent").args, Engine.viewportSizeX - 285, Engine.viewportSizeY - 100, 125)

            ctx.fillStyle = "lightgrey"
            ctx.beginPath()
            ctx.rect(Engine.viewportSizeX - 300, Engine.viewportSizeY - 90, 150, 50)
            ctx.fill()
            ctx.stroke()
            ctx.fillStyle = "black"
            ctx.fillText("Remove", Engine.viewportSizeX - 285, Engine.viewportSizeY - 50, 125)


            ctx.beginPath()
            ctx.rect(Engine.viewportSizeX - 300, Engine.viewportSizeY - 350, 150, 350)
            ctx.stroke()
        }
    }
    selectActor(actor) {
        this.actor = actor
    }
    clearActor() {
        this.actor = null
    }
}

window.ArgumentPanel = ArgumentPanel