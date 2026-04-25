class BreakBlock extends Actor {
    constructor(name = "BreakBlock", sizeX = 250, sizeY = 50, fill = "lightgrey", stroke = "lightslategrey") {
        super(name)
        this.addComponent(new Rectangle(fill, stroke, sizeX, sizeY))
        this.reciever = new PanelReciever("Panel1")
        this.addComponent(this.reciever)
    }
    update(ctx) {
        super.update(ctx)
        if(this.reciever.triggered) {
            this.destroy()
        }
    }
}
window.BreakBlock = BreakBlock