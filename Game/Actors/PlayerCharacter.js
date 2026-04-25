class PlayerCharacter extends Actor { // A character specifically designed for the playerController (not implemented)
    constructor(name = "PlayerCharacter") {
        super(name)
        this.addComponent(new AdvancedMovementComponent())
        this.addComponent(new AdvancedMovementController())
        this.addComponent(new Rectangle("wheat", "tan", 65, 125))
        this.addComponent(new Physics(10))
        this.statComp = new StatComponent(10, 5)
        this.addComponent(this.statComp)
        this.damageable = true
        this.invComp = new InventoryComponent()
        this.addComponent(this.invComp)
        this.layer = 2
        this.addComponent(new PlayerController(this.invComp))

    }
    beginPlay() {
        PlayerData.load()
        if(this.getComponent("InventoryComponent").slots.includes("Gun")) {
            this.addComponent(new GunComponent())
            this.addComponent(new CrosshairComponent())
        }
    }
}

window.PlayerCharacter = PlayerCharacter