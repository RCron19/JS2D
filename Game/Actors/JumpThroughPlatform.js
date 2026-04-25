class JumpThroughPlatform extends Actor {
    constructor(sizeX = 150, sizeY = 25, fill = "goldenrod", stroke = "black") {
        super("JumpThroughPlatform")
        this.sizeY = sizeY
        this.addComponent(new Rectangle(fill, stroke, sizeX, sizeY))
        this.blocking = false
        this.player = GameObject.find("PlayerCharacter")
    }
    update(ctx) {
        if (this.player.transform.y + (this.player.mesh.sizeY / 2) > this.transform.y - (this.sizeY / 2) + 5 || 
            Input.keysdown.includes("MoveDown")) {
            this.blocking = false
        } else {
            this.blocking = true
        }
    }
}

window.JumpThroughPlatform = JumpThroughPlatform