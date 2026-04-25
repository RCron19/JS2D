class Vector {
    constructor(x = 0, y = 0) {
        this.x = x
        this.y = y
    }
    /**
     * Add 2 Vectors
     * @param {*} v1 Vector 1 
     * @param {*} v2 Vector 2
     * @returns A Vector object
     */
    static add(v1, v2) { // Add 2 vectors
        return new Vector(v1.x + v2.x, v1.y + v2.y)
    }
    /**
     * Subtract 2 Vectors(v1-v2)
     * @param {*} v1 Vector 1
     * @param {*} v2 Vector 2
     * @returns A Vector object
     */
    static sub(v1, v2) { // Subtract 2 vectors
        return new Vector(v1.x - v2.x, v1.y - v2.y)
    }
    /**
     * Multiply a Vector by a scalar
     * @param {*} v The Vector to scale
     * @param {*} scalar The scalar
     * @returns A Vector object
     */
    static multiply(v, scalar) { // Multipy a vector by a scalar
        return new Vector(v.x * scalar, v.y * scalar)
    }
    /**
     * Divide a Vector by a scalar
     * @param {*} v The Vector to scale
     * @param {*} scalar The scalar
     * @returns A Vector object
     */
    static divide(v, scalar) { // Divide a vector by a scalar
        if (scalar == 0) return new Vector(0, 0)
        return new Vector(v.x / scalar, v.y / scalar)
    }
    /**
     * Take the dot product of 2 Vectors
     * @param {*} v1 Vector 1
     * @param {*} v2 Vector 2
     * @returns A float
     */
    static dot(v1, v2) { // Dot product of 2 vectors (similarity of angles, > 0 = less than 90 dif | 0 = perpendicular | < 0 = greater than 90 dif
        return (v1.x * v2.x + v1.y * v2.y)
    }
    /**
     * Take the cross product of 2 Vectors
     * @param {*} v1 Vector 1
     * @param {*} v2 Vector 2
     * @returns A Vector object
     */
    static cross(v1, v2) { // Cross product of 2 vectors (finds the normal)
        return v1.x * v2.y - v1.y * v2.x
    }
    /**
     * Find the squared hypotenuse of 2 Vectors
     * @param {*} v1 Vector 1
     * @param {*} v2 Vector 2
     * @returns A Vector object
     */
    static hypot2(v1, v2) { // Squared hypotenuse of 2 vectors, mainly for line-circle collision
        return Vector.dot(Vector.sub(v1, v2), Vector.sub(v1, v2))
    }
    /**
     * Project a Vector onto a second Vector(v1 onto v2)
     * @param {*} v1 Vector 1
     * @param {*} v2 Vector 2
     * @returns A Vector object
     */
    static project(v1, v2) { // Returns projection of v1 onto v2, finds closest point on line segment to circle, shadows, reflection physics, etc
        let x = Vector.dot(v1, v2) / Vector.dot(v2, v2)
        return new Vector(x * v2.x, x * v2.y)
    }
    /**
     * Finds the closest point on a line(l1,l2) to a point(p3)
     * @param {*} l1 Starting Vector for the line
     * @param {*} l2 Ending Vector for the line
     * @param {*} p3 The Point to compare to
     * @returns A Vector object
     */
    static pointToLine(l1, l2, p3) {
        let AB = Vector.sub(l2, l1) // The line segment to check collision with
        let AC = Vector.sub(p3, l1) // The line from one end of the line segment to the center of the circle
        let D = Vector.add(Vector.project(AC, AB), l1) // The point on the line segment closest to the center of the circle
        let AD = Vector.sub(D, l1) // The line from D to the start of the line segment

        let k // Percent of distance from p1 to p2 that D is located. If < 0, D is off behind p1 | if > 1, D is off behind p2
        if (Math.abs(AB.x) > Math.abs(AB.y)) { // Uses whichever x or y is higher to reduce chance of dividing by zero if line is axis aligned
            k = AD.x / AB.x
        } else {
            k = AD.y / AB.x
        }

        if (k <= 0) { // Return appropriate distance based on k value
            return Math.sqrt(Vector.hypot2(p3, l1))
        } else if (k >= 1) {
            return Math.sqrt(Vector.hypot2(p3, l2))
        } else return Math.sqrt(Vector.hypot2(p3, D))
    }
    /**
     * Find the length of a Vector
     * @param {*} v The Vector
     * @returns A float
     */
    static magnitude(v) { // Length of a vector
        return Math.sqrt(v.x ** 2 + v.y ** 2)
    }
    /**
     * Rotate a Vector about the origin r radians 
     * @param {*} v The Vector to rotate
     * @param {*} r The amount of rotation in radians
     * @returns A Vector object
     */
    static rotate(v, r) { // Rotates v about the origin r radians
        let x = v.x * Math.cos(r) - v.y * Math.sin(r)
        let y = v.x * Math.sin(r) + v.y * Math.cos(r)
        return new Vector(x, y)
    }
    /**
     * Rotate a Vector(v1) about another Vector(v2) r radians
     * @param {*} v1 The Vector to rotate
     * @param {*} v2 The Vector to rotate about
     * @param {*} r The amount of rotation in radians
     * @returns A Vector object
     */
    static rotateAbout(v1, v2, r) { // Rotates v1 about v2 r radians
        let offset = Vector.sub(v1, v2)
        return Vector.add(Vector.rotate(offset, r), v2)
    }
    /**
     * Normalize a Vector to a magnitude of 1
     * @param {*} v The Vector to normalize
     * @returns A Vector object
     */
    static normalize(v) { // Normalize vector to a magnitude of 1
        let length = Math.sqrt(v.x ** 2 + v.y ** 2)
        if (length == 0) {
            return new Vector(0, 0)
        } else {
            return new Vector(v.x / length, v.y / length)
        }
    }
    /**
     * Find the distance between 2 Vectors
     * @param {*} v1 Vector 1
     * @param {*} v2 Vector 2
     * @returns A float
     */
    static distance(v1, v2) { // Distance between 2 vectors
        return Vector.magnitude(Vector.sub(v1, v2));
    }
}

window.Vector = Vector