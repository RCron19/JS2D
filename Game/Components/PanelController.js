class PanelController extends Component { // Controls logic for access panels
    constructor(name = "PanelController") {
        super()
        this.player = GameObject.find("PlayerCharacter")
        this.complete = false
        this.innerStroke = "black"
        this.innerFill = "white"
        this.name = name
    }
    beginPlay() {
        this.interactComp = this.parent.getComponent("InteractComponent")
        this.pair = Engine.currentScene.gameObjects.find(go =>
            go.components.some(c => c instanceof PanelReciever && c.name === this.name) 
          )
        console.log(this.pair)
    }
    update(ctx) {
        if(this.complete) {
            this.innerFill = "green"
            this.innerStroke = "darkgreen"
        } else {
            this.innerFill = "red"
            this.innerStroke = "darkred"
        }
        if(!this.complete && Vector.distance(this.player.transform.getPosAsVector(), this.transform.getPosAsVector()) < 100) {
            this.interactComp.interactable = true
        } else this.interactComp.interactable = false

        if (this.interactComp.interacting == true) {
            this.triggered()
        }
    }
    draw(ctx) { //Drawing indicator light
        ctx.fillStyle = this.innerFill
        ctx.strokeStyle = this.innerStroke
        ctx.lineWidth = Globals.lineWidth
        ctx.beginPath()
        ctx.rect(this.transform.x - 25, this.transform.y - 25, 25, 25)
        ctx.fill()
        ctx.stroke()
    }
    triggered() {
        this.complete = true
        this.pair.getComponent("PanelReciever").triggered = true
    }
}

window.PanelController = PanelController