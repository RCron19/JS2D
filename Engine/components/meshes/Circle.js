class Circle extends Mesh {
    constructor(fill = "magenta", stroke = "black", radius = 10, ) {
        super()
        this.fill = fill
        this.stroke = stroke
        this.radius = radius
        this.sizeX = radius
        this.sizeY = radius
    }

    draw(ctx) {
        ctx.beginPath()
        ctx.fillStyle = this.fill
        ctx.strokeStyle = this.stroke
        ctx.lineWidth = Globals.lineWidth
        ctx.arc(this.transform.x, this.transform.y, (this.radius * this.transform.sX), 0, (Math.PI * 2))
        ctx.fill()
        ctx.stroke()
    }
}

window.Circle = Circle