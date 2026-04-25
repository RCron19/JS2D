class DoorController extends Component {
    constructor(name = "Door", sizeY = 150, sizeXClosed = 25, sizeXOpen = 75, locked = false) {
        super()
        this.name = name
        this.sizeXOpen = sizeXOpen
        this.sizeXClosed = sizeXClosed
        this.sizeY = sizeY
        this.fill = "yellow"
        this.stroke = "black"
        this.open = false
        this.locked = locked
        this.player = GameObject.find("PlayerCharacter")
    }
    beginPlay() {
        this.interactComp = this.parent.getComponent("InteractComponent")
    }
    update(ctx) {
        if (!this.locked) {
            if (this.open) {
                this.parent.blocking = false
                this.parent.mesh.sizeX = this.sizeXOpen
                this.parent.mesh.fill = "greenyellow"
            } else {
                this.parent.blocking = true
                this.parent.mesh.sizeX = this.sizeXClosed
                this.parent.mesh.fill = "yellow"
            }
        } else this.parent.mesh.fill = "crimson"
        if (Vector.distance(this.player.transform.getPosAsVector(), this.transform.getPosAsVector()) < 100) {
            this.interactComp.interactable = true
        } else this.interactComp.interactable = false
        if (this.interactComp.interacting == true) {
            if (!this.locked) {
                if (this.open) {
                    this.open = false
                } else this.open = true
            } else {
                if (this.player.getComponent("InventoryComponent").keys.includes(this.name)) {
                    this.locked = false
                } else {
                    GameObject.find("UICanvas").getComponent("PopUpPanel").sendMessage("Door Locked")
                }
            }
        }
    }
}

window.DoorController = DoorController