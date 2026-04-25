class BackgroundTree extends Terrain {
    constructor(height = 300, width = 300) {
        super("BackgroundTree")
        this.sizeX = width
        this.sizeY = height
        this.blocking = false
        this.addComponent(new Circle("white", "white", 50))
        this.layer = -1
    }
    draw(ctx) {
        //Trunk
        ctx.fillStyle = "saddlebrown" 
        ctx.strokeStyle = "sandybrown"
        ctx.lineWidth = Globals.lineWidth
        ctx.beginPath()
        ctx.rect((this.transform.x - (this.sizeX / 6)), (this.transform.y), this.sizeX / 3, -this.sizeY)
        ctx.fill()
        ctx.stroke()
        //Leaves
        ctx.fillStyle = "chartreuse" 
        ctx.strokeStyle = "limegreen"
        ctx.lineWidth = Globals.lineWidth
        ctx.beginPath()
        ctx.rect((this.transform.x - (this.sizeX / 2)), (this.transform.y - this.sizeY), this.sizeX, -this.sizeY)
        ctx.fill()
        ctx.stroke()
    }
}

window.BackgroundTree = BackgroundTree