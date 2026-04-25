class Door extends Actor {
    constructor(name = "Door", sizeY = 150, sizeXClosed = 25, sizeXOpen = 75, locked = false) {
        super(name)
        this.addComponent(new Rectangle(this.fill, this.stroke, sizeXClosed, sizeY))
        this.addComponent(new DoorController(name, sizeY, sizeXClosed, sizeXOpen, locked))
        this.addComponent(new InteractComponent())
    }
}

window.Door = Door