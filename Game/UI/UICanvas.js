class UICanvas extends Actor {
    constructor(name = "UICanvas") {
        super(name)
        this.sizeX = Engine.viewportSizeX
        this.sizeY = Engine.viewportSizeY
        this.addComponent(new HealthBar(GameObject.find("PlayerCharacter").getComponent("StatComponent"), "red", "black", 25, 100, 50, 12.5))
        this.addComponent(new EnergyBar(GameObject.find("PlayerCharacter").getComponent("StatComponent"), "blue", "black", 25, 100, 50, 37.5))
        this.addComponent(new ContextPanel())
        this.addComponent(new PopUpPanel())
        this.addComponent(new UIWidget(300, 300, 100, 100))
    }
    draw(ctx) {

    }
    drawUI(ctx) {
        super.draw(ctx)
    }
}

window.UICanvas = UICanvas