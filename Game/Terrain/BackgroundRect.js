class BackgroundRect extends Terrain {
    constructor(sizeX = 50, sizeY = 50, fill = "magenta", stroke = "black", name = "Rect") {
        super(name)
        this.addComponent(new Rectangle(fill, stroke, sizeX, sizeY))
        this.blocking = false
        this.layer = -1
    }
}

window.BackgroundRect = BackgroundRect