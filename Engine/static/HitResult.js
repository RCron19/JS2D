class HitResult {
    constructor( blockingHit = false, normal = new Vector(0, 0), penDepth = 0, contactPoint = new Vector(0, 0)) {
        this.blockingHit = blockingHit // Did collision occur?
        this.normal = normal // Direction of force
        this.penDepth = penDepth // Amount of overlap
        this.contactPoint = contactPoint // Location of hit
    }
}

window.HitResult = HitResult