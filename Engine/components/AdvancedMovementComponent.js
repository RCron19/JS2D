class AdvancedMovementComponent extends Component { 
    /**
     * Natural movement component for walk, run, jump. Attached actor MUST have a physics component
     * @param {*} walkForce Force to apply while walking (default 6000)
     * @param {*} sprintForce Force to apply while sprinting(default 10000)
     * @param {*} jumpImpulse Impulse to apply when jumping(default 5000)
     */
    constructor(walkForce = 6000, sprintForce = 10000, jumpImpulse = 5000) {
        super()
        this.walkForce = new Vector(walkForce, 0)
        this.sprintForce = new Vector(sprintForce, 0)
        this.jumpImpulse = new Vector(0, -jumpImpulse)
        this.force = walkForce
    }
    beginPlay() {
        this.physics = this.parent.physics
    }
    update(ctx) { 
        this.force = this.walkForce
        if(Input.keysdown.includes("Sprint") && this.physics.onGround) {
            this.force = this.sprintForce
        }
    }
    /**
     * Apply a force to the actor towards the right
     */
    moveRight() {
        if(this.physics.onGround) {
            this.physics.applyForce(new Vector(this.force.x, 0))
        } else this.physics.applyForce(new Vector((this.force.x / 2.5), 0))
    }
    /**
     * Apply a force to the actor towards the left
     */
    moveLeft() {
        if(this.physics.onGround) {
            this.physics.applyForce(new Vector(-this.force.x, 0))
        } else this.physics.applyForce(new Vector((-this.force.x / 2.5), 0))
    }
    /**
     * Apply an impulse to the actor causing a jump
     */
    jump() {
        if (this.physics.onGround) {
            this.physics.applyImpulse(this.jumpImpulse)
        }
    }
}

window.AdvancedMovementComponent = AdvancedMovementComponent