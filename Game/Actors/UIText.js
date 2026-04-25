class UIText extends Actor {
    constructor(name = "UIText") {
        super(name)
        this.addComponent(new TextComponent("blue", "30px Comic Sans"))
    }
    update(ctx) {

    }
    draw(ctx) {

    }
    drawUI(ctx) {
        super.draw(ctx)
    }
    handleEvent(event) {
        
    }
}

window.UIText = UIText