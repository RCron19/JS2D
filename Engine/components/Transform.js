class Transform extends Component { // Component which houses transform (location, scale, rotation) data for an actor. Automatically created and attached to each actor at creation
    x = 0 // Location x
    y = 0 // location y
    sX = 1 // Scale x
    sY = 1 // Scale y
    r = 0 // Rotation (radians)

    getPosAsVector() {
        return new Vector(this.x, this.y)
    }
}

window.Transform = Transform