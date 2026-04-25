class Pickup extends Actor {
    constructor(name = "Pickup") {
        super(name)
        this.addComponent(new Circle("chartreuse", "cyan", 25))
        let temp = "pick up " + name
        this.interactComp = new InteractComponent(temp)
        this.addComponent(new Physics())
        this.addComponent(this.interactComp)
        this.player = GameObject.find("PlayerCharacter")
        //this.blocking = false
    }
    draw(ctx) {
        super.draw(ctx)
        ctx.fillStyle = "black"
        ctx.font = Globals.dfont
        ctx.textAlign = "center"
        ctx.fillText(this.name, this.transform.x, this.transform.y, 50)
    }
    update(ctx) {
        if(Vector.distance(this.player.transform.getPosAsVector(), this.transform.getPosAsVector()) < 100) {
            this.interactComp.interactable = true
        } else this.interactComp.interactable = false

        if (this.interactComp.interacting == true) {
            this.picked()
        }
        super.update(ctx)
    }
    picked() {
        this.player.getComponent("InventoryComponent").addItem(this.name)
        this.destroy()
    }

}

window.Pickup = Pickup