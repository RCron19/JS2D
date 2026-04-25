class Rectangle extends Mesh {
    constructor(fill = "magenta", stroke = "black", sizeX = 10, sizeY = 20) {
        super()
        this.fill = fill
        this.stroke = stroke
        this.sizeX = sizeX
        this.sizeY = sizeY
    }

    draw(ctx) {
        if (this.transform.r == 0) {
            ctx.fillStyle = this.fill
            ctx.strokeStyle = this.stroke
            ctx.lineWidth = Globals.lineWidth
            ctx.beginPath()
            ctx.rect((this.transform.x - (this.sizeX / 2)), (this.transform.y - (this.sizeY / 2)), this.sizeX, this.sizeY)
            ctx.fill()
            ctx.stroke()
        } else { // If r is not 0, translate the canvas to the actors position and rotate, then draw around the new origin, and restore
            ctx.save()
            ctx.translate(this.transform.x, this.transform.y)
            ctx.rotate(this.transform.r)
            ctx.fillStyle = this.fill
            ctx.strokeStyle = this.stroke
            ctx.lineWidth = Globals.lineWidth
            ctx.beginPath()
            ctx.rect((-this.sizeX / 2), (-this.sizeY / 2), this.sizeX, this.sizeY)
            ctx.fill()
            ctx.stroke()
            ctx.restore()
        }
    }
}

window.Rectangle = Rectangle