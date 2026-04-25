class Fence extends Terrain {
    constructor(height = 300, width = 25) {
        super("Fence")
        this.addComponent(new Rectangle("lightgrey", "lightslategrey", width, height))
    }
}

window.Fence = Fence