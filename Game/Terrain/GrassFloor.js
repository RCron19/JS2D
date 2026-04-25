class GrassFloor extends Terrain {
    constructor(length = 10000, height = 1000) {
        super("GrassFloor")
        this.addComponent(new Rectangle("olivedrab", "forestgreen", length, height))
    }
}

window.GrassFloor = GrassFloor