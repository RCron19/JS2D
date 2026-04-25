class Grid extends Actor {
    constructor(name = "Grid", segments = 10, gap = 50) {
        super(name)
        this.segments = segments
        this.gap = gap
    }
    draw(ctx) {
        super.draw(ctx)
        ctx.lineWidth = Globals.lineWidthThin
        ctx.strokeStyle = "darkgrey"
        let size = this.gap * this.segments
        let distX = 0
        let distY = 0
        while (distX <= this.segments) {
            ctx.beginPath()
            ctx.moveTo((-size / 2) + (distX * this.gap), -size / 2)
            ctx.lineTo((-size / 2) + (distX * this.gap), size / 2)
            ctx.stroke()
            distX++
        }
        while (distY <= this.segments) {
            ctx.beginPath()
            ctx.moveTo(-size / 2, (-size / 2) + (distY * this.gap))
            ctx.lineTo(size / 2, (-size / 2) + (distY * this.gap))
            ctx.stroke()
            distY++
        }
        ctx.strokeStyle = "red"
        ctx.beginPath()
        ctx.rect(0, 0, 1, 1)
        ctx.stroke()
    }
}

window.Grid = Grid