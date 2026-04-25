class CollisionVolume extends Actor {
    hitActors
    previousActors
    actorsEnteredThisFrame
    actorsLeftThisFrame
    /**
     * Invisible volume that tracks actors which are in contact with it
     * @param {*} name Volume name
     * @param {*} shape "circle" or "rect"
     * @param {*} sizeX Width
     * @param {*} sizeY Height
     */
    constructor(name = "Collision Volume", shape = "rect", sizeX = 10, sizeY = 10) {
        super(name)
        if (shape == "circle") {
            this.addComponent(new Circle("magenta", "pink", sizeX))
        } else this.addComponent(new Rectangle("magenta", "pink", sizeX, sizeY))
        this.hitActors = []
        this.previousActors = []
        this.actorsEnteredThisFrame = []
        this.actorsLeftThisFrame = []
        this.blocking = false
    }
    update(ctx) {
        if (this.hitActors.length < this.previousActors.length) { // This will break if 1 actor leaves and another enters in the same frame
            for(const actor of this.previousActors) {
                if(!this.hitActors.includes(actor)) {
                    this.actorsLeftThisFrame.push(actor)
                }
            }
        }
        this.previousActors = this.hitActors
        this.hitActors = []
        this.actorsEnteredThisFrame = []
        this.actorsLeftThisFrame = []
    }
    hit(object, hit) {
        if (!this.hitActors.includes(object)) {
            this.hitActors.push(object)
        }
        if(!this.previousActors.includes(object)) {
            this.actorsEnteredThisFrame.push(object)
        }
    }
    draw(ctx) {

    }
    drawDebug(ctx) {
        super.draw(ctx)
    }
}

window.CollisionVolume = CollisionVolume