class StatPanel extends Actor {
    playerCharacter
    constructor(name = "StatPanel", playerCharacter = null) {
        super(name)
        this.playerCharacter = playerCharacter
        this.addComponent(new HealthBar(playerCharacter.getComponent("StatComponent"), "red", "black", 25, 100, 0, 0))
        this.addComponent(new EnergyBar(playerCharacter.getComponent("StatComponent"), "blue", "black", 25, 100, 0, 25))
    }
    draw(ctx) {

    }
    drawUI(ctx) {
        super.draw(ctx)
    }

}
window.StatPanel = StatPanel