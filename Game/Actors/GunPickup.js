class GunPickup extends Pickup {
    constructor() {
        super("Gun")

    }
    picked() {
        this.player.addComponent(new GunComponent())
        this.player.addComponent(new CrosshairComponent())
        super.picked()
    }
}

window.GunPickup = GunPickup