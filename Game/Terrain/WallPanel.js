class WallPanel extends Terrain {
    constructor(height = 300, width = 25) {
        super("WallPanel")
        this.addComponent(new Rectangle("slategrey", "darkslategrey", width, height))
        this.blocking = false
        this.layer = -1
    }
}

window.WallPanel = WallPanel