class BackgroundCircle extends Terrain {
    constructor(radius = 50, fill = "magenta", stroke = "black", name = "Circle") {
        super(name)
        this.addComponent(new Circle(fill, stroke, radius))
        this.blocking = false
        this.layer = -1
    }
}

window.BackgroundCircle = BackgroundCircle