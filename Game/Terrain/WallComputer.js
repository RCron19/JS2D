class WallComputer extends Terrain {
    constructor(sizeX = 75, sizeY = 75, text = ">system offline") {
        super("WallComputer")
        this.text = text
        this.sizeX = sizeX
        this.sizeY = sizeY
        this.blocking = false
        this.addComponent(new Rectangle("seagreen", "darkslategrey", sizeX, sizeY))
    }
    draw(ctx) {
        super.draw(ctx)
        ctx.fillStyle = "springgreen"
        ctx.font = Globals.computerFont
        ctx.fillText(this.text, this.transform.x - (this.sizeX / 2) + 5, this.transform.y - (this.sizeY / 2) + 40, this.sizeX - 10)
    }
}  

window.WallComputer = WallComputer