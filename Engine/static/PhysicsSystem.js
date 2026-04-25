class PhysicsSystem {

    static defaultMass = 1
    static defaultForce = 0
    static defaultFriction = .1
    static defaultVelocity = 0
    /**
     * Called by the scene to handle collisions between objects in the scene and update their physics components, if they have one
     * @param {*} object1 GameObject 1
     * @param {*} object2 GameObject 2
     * @param {*} hitResult HitResult object containing useful information about a collision
     * @returns Nothing
     */
    static resolveCollision(object1, object2, hitResult) {
        // If either object has no physics component, assign inverse mass of 0, making it immovable
        let physics1 = object1.physics || { inverseMass: 0, blocking: true, velocity: new Vector(0, 0), bounciness: 0, applyImpulse: () => {}, angularVelocity: 0 }
        let physics2 = object2.physics || { inverseMass: 0, blocking: true, velocity: new Vector(0, 0), bounciness: 0, applyImpulse: () => {}, angularVelocity: 0 }

        // If both are immovable, no point in continuing (this should never happen in theory)
        if (physics1.inverseMass == 0 && physics2.inverseMass == 0) return
        // If either are non-blocking, no point in continuing
        if (object1.blocking == false || object2.blocking == false) return
        let normal = hitResult.normal
        let penDepth = hitResult.penDepth
        let contactPoint = hitResult.contactPoint


        // Amount to displace the colliding objects
        let factor = .8 // Factor to reduce sinking effect
        let correction = Vector.multiply(normal, penDepth * factor / (physics1.inverseMass + physics2.inverseMass))

        // console.log(normal)
        // console.log(penDepth)
        // console.log(correction)
        // console.log(physics1.inverseMass)
        // console.log(physics2.inverseMass)

        // console.log(Vector.sub(object1.transform, Vector.multiply(correction, physics1.inverseMass)))
        // console.log(Vector.add(object2.transform, Vector.multiply(correction, physics2.inverseMass)))
        
        // Only move movable objects
        if (physics1.inverseMass > 0) object1.moveTo(Vector.sub(object1.transform, Vector.multiply(correction, physics1.inverseMass)))
        if (physics2.inverseMass > 0) object2.moveTo(Vector.add(object2.transform, Vector.multiply(correction, physics2.inverseMass)))
        
        // console.log(object1.transform.getPosAsVector())
        // console.log(object2.transform.getPosAsVector())

        if (physics1.inverseMass > 0 && normal.y >= 0.7) { //&& object2 instanceof Terrain
            physics1.onGround = true
        }
        if (physics2.inverseMass > 0 && normal.y <= -0.7) {//&& object2 instanceof Terrain
            physics2.onGround = true
        }


        let relativeVelocity = Vector.sub(physics2.velocity, physics1.velocity)
        let velocityAlongNormal = Vector.dot(relativeVelocity, normal)

        if (velocityAlongNormal > 0) return // Objects are already separating, nothing to be done

        let restitution = Math.min(physics1.bounciness, physics2.bounciness)
        let impulseScalar = -(1 + restitution) * velocityAlongNormal / (physics1.inverseMass + physics2.inverseMass)
        //impulseScalar = Math.max(-10, Math.min(impulseScalar, 10));
        let impulse = Vector.multiply(normal, impulseScalar)
        let contact1 = Vector.sub(hitResult.contactPoint, object1.transform)
        let contact2 = Vector.sub(hitResult.contactPoint, object2.transform)

        if (physics1.inverseMass > 0) physics1.applyImpulse(Vector.multiply(impulse, -1))
        if (physics2.inverseMass > 0) physics2.applyImpulse(impulse)

        // let torque1 = Vector.cross(contact1, impulse)
        // let torque2 = Vector.cross(contact2, impulse)

        // if (physics1.inverseMass > 0) physics1.angularVelocity += torque1 * physics1.inverseMass
        // if (physics2.inverseMass > 0) physics2.angularVelocity -= torque2 * physics2.inverseMass

    }
}

window.PhysicsSystem = PhysicsSystem