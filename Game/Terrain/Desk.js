class Desk extends Terrain {
    constructor(sizeX = 150, sizeY = 75) {
        super("Desk")
        this.sizeX = sizeX
        this.sizeY = sizeY
        this.addComponent(new Circle("white", "white", 50))
        this.blocking = false
    }
    draw(ctx) {
        // Top
        ctx.fillStyle = "darkgrey" 
        ctx.strokeStyle = "dimgrey"
        ctx.lineWidth = Globals.lineWidth
        ctx.beginPath()
        ctx.rect((this.transform.x - (this.sizeX / 2)), (this.transform.y - (this.sizeY / 2)), this.sizeX, this.sizeY / 2)
        ctx.fill()
        ctx.stroke()
        // Leg 1
        ctx.fillStyle = "darkgrey" 
        ctx.strokeStyle = "dimgrey"
        ctx.lineWidth = Globals.lineWidth
        ctx.beginPath()
        ctx.rect((this.transform.x - (this.sizeX / 2)), (this.transform.y), this.sizeX / 6, this.sizeY / 2)
        ctx.fill()
        ctx.stroke()
        // Leg 2
        ctx.fillStyle = "darkgrey" 
        ctx.strokeStyle = "dimgrey"
        ctx.lineWidth = Globals.lineWidth
        ctx.beginPath()
        ctx.rect((this.transform.x + (this.sizeX / 2) - this.sizeX / 6), (this.transform.y), this.sizeX / 6, this.sizeY / 2)
        ctx.fill()
        ctx.stroke()
    }
}

window.Desk = Desk