class AccessPanel extends Actor {
    constructor(name = "AccessPanel", target = null) {
        super(name)
        this.addComponent(new Rectangle("grey", "darkslategrey", 75, 75))
        this.addComponent(new PanelController(name))
        this.addComponent(new InteractComponent("Open Panel"))
        this.player = GameObject.find("PlayerCharacter")
        this.blocking = false
        this.complete = false
        this.innerStroke = "black"
        this.innerFill = "white"
    }
}

window.AccessPanel = AccessPanel