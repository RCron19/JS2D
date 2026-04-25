class Mesh extends Component { // Base class for the actual "physical" representation of objects, this is what determines collision and physics simulations

    AABB // Axis-aligned bounding box, used for broad phase collision detection

    constructor() {
        super()
        this.AABB = { minX: 0, minY: 0, maxX: 0, maxY: 0 }
    }
    beginPlay() {
        super.beginPlay()
        this.updateAABB()
    }
    update(ctx) {
        this.updateAABB()
    }
    /**
     * Updates the axis aligned bounding box for the mesh
     */
    updateAABB() { 
        let corners = Collisions.findCorners(this)

        let minX = corners[0].x
        let minY = corners[0].y
        let maxX = corners[0].x
        let maxY = corners[0].y

        for (let i = 1; i < corners.length; i++) {
            if (corners[i].x < minX) minX = corners[i].x
            if (corners[i].y < minY) minY = corners[i].y
            if (corners[i].x > maxX) maxX = corners[i].x
            if (corners[i].y > maxY) maxY = corners[i].y
        }

        this.AABB = { minX, minY, maxX, maxY }
    }
}

window.Mesh = Mesh