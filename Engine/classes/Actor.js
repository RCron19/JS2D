class Actor extends GameObject { // Base class for any object that can perform actions through attached components
    damageable = false // If true, the resolveDamage function will be called on damaging hits
    constructor(name = "actor") {
        super(name)
    }
    /**
     * Move the actor by an offset vector
     * @param {*} v The offset vector by which to move
     */
    move(v) { // Move Actor by provided offset
        this.transform.x += v.x
        this.transform.y += v.y
    }
    /**
     * Move the actor to the provided position vector
     * @param {*} v The position vector to move to
     */
    moveTo(v) {
        this.transform.x = v.x
        this.transform.y = v.y
    }
    update(ctx) { // Call update on all components with a valid update()
        for (let component of this.components) {
            if (!component.started) {
                component.beginPlay()
                component.started = true

            }
        }
        for (let component of this.components) {
            if (component.update) {
                component.update(ctx)
            }
        }
    }
    /**
     * If actor damageable = true, applies damage to the actor
     * @param {*} damage The damage to deal
     * @param {*} instigator The actor causing the damage
     */
    resolveDamage(damage, instigator) {
        for (let component of this.components) {
            if (component.resolveDamage) {
                component.resolveDamage(damage, instigator)
            }
        }
    }
    /**
     * Add the actor to the list of actors in the scene
     * @param {*} posX Starting X Position
     * @param {*} posY Starting Y Position
     * @param {*} r Starting rotation (in radians)
     */
    addToScene(posX = 0, posY = 0, r = 0) {
        super.addToScene(posX, posY, r)
        Engine.currentScene.actors.push(this)
    }
}

window.Actor = Actor