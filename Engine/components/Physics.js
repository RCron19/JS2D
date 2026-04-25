class Physics extends Component {
    /**
     * Component which houses gravity and other physics related functionality
     * @param {*} mass The mass of the actor
     * @param {*} bounciness The restitution of the actor
     * @param {*} friction Friction of the actor
     * @param {*} gravityScale Scale of gravity
     * @param {*} applyAirResist Whether to apply air resist
     */
    constructor(mass = 10, bounciness = .5, friction = 1, gravityScale = 1, applyAirResist = true) {
        super()
        this.mass = mass
        this.bounciness = bounciness
        this.friction = friction * 5
        this.gravityScale = gravityScale
        this.velocity = new Vector()
        this.angularVelocity = 0
        this.inverseMass = mass == 0 ? 0 : 1 / mass
        this.acceleration = new Vector(0, 0)
        this.onGround = false
        this.applyAirResist = applyAirResist
    }
    /**
     * Apply a force to the actor
     * @param {*} force The force vector to apply to the actor
     */
    applyForce(force) {
        this.acceleration = Vector.add(this.acceleration, Vector.multiply(force, this.inverseMass))
    }
    /**
     * Apply an impulse to the actor
     * @param {*} impulse The impulse to apply to the actor 
     */
    applyImpulse(impulse) {
        this.velocity = Vector.add(this.velocity, Vector.multiply(impulse, this.inverseMass))
    }

    update(ctx) {
        if (this.inverseMass == 0) return
        // Apply gravity
        if (this.gravityScale > 0) {
            this.applyForce(new Vector(0, Globals.gravity * this.mass * this.gravityScale))
        }
        // Apply acceleration
        this.velocity = Vector.add(this.velocity, Vector.multiply(this.acceleration, Time.deltaTime))
        // Apply friction
        if (this.onGround) {
            if (Vector.magnitude(this.velocity) > 0.1) { // Only apply if moving
                this.velocity = Vector.multiply(this.velocity, 1 - (this.friction * Time.deltaTime));
            } else {
                this.velocity = new Vector(0, 0) // Fully stop if below threshold
            }
        } else {
            if (Vector.magnitude(this.velocity) > 0.1) { // Only apply if moving
                if(this.applyAirResist) {
                    this.velocity = Vector.multiply(this.velocity, 1 - (Globals.airResistance * Time.deltaTime));
                }
            } else {
                this.velocity = new Vector(0, 0) // Fully stop if below threshold
            }
        }

        // Update position based on velocity
        this.parent.move(Vector.multiply(this.velocity, Time.deltaTime))
        // Reset acceleration
        this.acceleration = new Vector(0, 0)
        // Clamp rotation
        if (Math.abs(this.transform.r) > Math.PI * 2) {
            this.transform.r = 0
        }
    }
}

window.Physics = Physics