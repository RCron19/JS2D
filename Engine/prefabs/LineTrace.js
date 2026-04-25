class LineTrace extends Actor {
    constructor(name = "LineTrace", startPos = new Vector(), length = 10, rotation = 0) {
        super(name)
        this.startPos = startPos
        this.length = length
        this.rotation = rotation
        this.addComponent(new Line())
    }
    update(ctx) {

    }
    hit(object, hitResult) {

    }
    draw(ctx) {

    }
    drawDebug(ctx) {
        super.draw(ctx)
    }
}

window.LineTrace = LineTrace