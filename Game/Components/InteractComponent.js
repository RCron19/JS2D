class InteractComponent extends Component {
    constructor(instruction = "Interact") {
        super()
        this.interacting = false // Parent object needs to implement this
        this.interactable = false // Parent object needs to manipulate this
        this.displayString = "Press [F] to " + instruction
        EventSystem.registerListener("Interact", this)
        //this.UICanvas = GameObject.find("UICanvas")
    }
    beginPlay() {
        this.UICanvas = GameObject.find("UICanvas")
    }
    update(ctx) {
        if(this.interactable) {
            this.UICanvas.getComponent("ContextPanel").drawing = true
            this.UICanvas.getComponent("ContextPanel").displayString = this.displayString
        }
        this.interacting = false
        
    }
    handleEvent(event) {
        if(event == "Interact" && this.interactable) {
            this.interacting = true
        }
    }
    // drawUI(ctx) {
    //     if(this.interactable) {
    //         ctx.save()
    //         ctx.globalAlpha = .5
    //         ctx.fillStyle = "black"
    //         ctx.font = Globals.dFont
    //         ctx.rect(Engine.viewportSizeX / 4, Engine.viewportSizeY - Engine.viewportSizeY / 4.5, Engine.viewportSizeX / 2, Engine.viewportSizeY / 12)
    //         ctx.fill()
    //         ctx.fillStyle = "white"
    //         ctx.globalAlpha = 1
    //         ctx.textAlign = "center"
    //         ctx.fillText(this.displayString, Engine.viewportSizeX / 2, Engine.viewportSizeY - Engine.viewportSizeY / 6, Engine.viewportSizeX / 2)
    //         ctx.restore()
    //     }
    // }
}

window.InteractComponent = InteractComponent