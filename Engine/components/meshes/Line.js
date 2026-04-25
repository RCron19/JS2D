class Line extends Mesh {
    constructor(stroke = Globals.dStroke, length = 10) {
        super()
        this.stroke = stroke
        this.length = length
        this.sizeX = length
        this.sizeY = 1
    }
    draw(ctx) {
        if (this.transform.r == 0) {
            ctx.beginPath()
            ctx.strokeStyle = this.stroke
            ctx.lineWidth = Globals.lineWidth
            ctx.moveTo((this.transform.x - (this.length / 2)), this.transform.y)
            ctx.lineTo((this.transform.x + (this.length / 2)), this.transform.y)
            ctx.stroke()
        } else { // If r is not 0, translate the canvas to the actors position and rotate, then draw around the new origin, and restore
            ctx.save()
            ctx.translate(this.transform.x, this.transform.y)
            ctx.rotate(this.transform.r)
            ctx.beginPath()
            ctx.strokeStyle = this.stroke
            ctx.lineWidth = Globals.lineWidth
            ctx.moveTo(-(this.length / 2), 0)
            ctx.lineTo((this.length / 2), 0)
            ctx.stroke()
            ctx.restore()
        }
    }
}

window.Line = Line