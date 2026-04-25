class Collisions { // Data class for collision detection functions
  // Lookup table for all shape-shape combinations
  static collisionTypes = {
    "Rectangle-Rectangle": Collisions.rectRect,
    "Rectangle-Circle": Collisions.rectCircle,
    "Rectangle-Line": Collisions.rectLine,
    "Circle-Rectangle": (c, r) => Collisions.rectCircle(r, c, -1),
    "Circle-Circle": Collisions.circleCircle,
    "Circle-Line": (c, l) => Collisions.lineCircle(l, c),
    "Line-Rectangle": (l, r) => Collisions.rectLine(r, l),
    "Line-Circle": Collisions.lineCircle,
    "Line-Line": Collisions.lineLine
  }
  /////////////////////////////////////////////////////////////////////
  //
  //
  // Phasing Functions
  //
  //
  /////////////////////////////////////////////////////////////////////
  /**
   * Determines if 2 objects AABB's are in collision 
   * @param {*} object1 
   * @param {*} object2 
   * @returns Whether a hit was detected
   */
  static broadPhase(object1, object2) { // Quick bounding box check
    if (!object1.mesh || !object2.mesh) return false
    let AABB1 = object1.mesh.AABB
    let AABB2 = object2.mesh.AABB
    return !(
      AABB1.maxX < AABB2.minX ||
      AABB1.minX > AABB2.maxX ||
      AABB1.maxY < AABB2.minY ||
      AABB1.minY > AABB2.maxY
    )
  }
  /**
   * Determines the correct function for the given shapes and finds if they are in precise collision
   * @param {*} object1 
   * @param {*} object2 
   * @returns A hit result object containing all relevant information
   */
  static narrowPhase(object1, object2) { // Precise check
    let mesh1 = object1.mesh
    let mesh2 = object2.mesh
    let key = `${mesh1.constructor.name}-${mesh2.constructor.name}`
    if (Collisions.collisionTypes[key]) {
      return Collisions.collisionTypes[key](mesh1, mesh2)
    } else {
      console.log("shape collision not found")
      return false
    }
  }
  /////////////////////////////////////////////////////////////////////
  //
  //
  // Collision Detection Functions
  //
  //
  /////////////////////////////////////////////////////////////////////
  /**
   * Determine if 2 circle mesh components are in collision
   * @param {*} circle1 Circle 1
   * @param {*} circle2 Circle 2
   * @returns A HitResult object containing useful information about the contact
   */
  static circleCircle(circle1, circle2) { // Updated to HitResult, fully physics ready
    let distance = Math.sqrt((circle1.transform.x - circle2.transform.x) ** 2 + (circle1.transform.y - circle2.transform.y) ** 2)
    let radiSum = circle1.radius + circle2.radius
    if (distance < radiSum) {
      let normal = Collisions.getCollisionNormal(circle1, circle2)
      let penDepth = radiSum - distance
      let contactPoint = Vector.add(normal, Vector.multiply(circle1.transform.getPosAsVector(), circle1.radius))
      return new HitResult(true, normal, penDepth, contactPoint)
    }
    return new HitResult(false)
  }
  /**
   * Determine if 2 rectangle mesh components are in collision
   * @param {*} rect1 Rectangle 1
   * @param {*} rect2 Rectangle 2
   * @returns A HitResult object containing useful information about the contact
   */
  static rectRect(rect1, rect2) { // Updated to HitResult, fully phsyics ready
    if (rect1.transform.r == 0 && rect2.transform.r == 0) { // Axis aligned check
      if (
        rect1.transform.x - rect1.sizeX / 2 > rect2.transform.x + rect2.sizeX / 2 ||
        rect1.transform.x + rect1.sizeX / 2 < rect2.transform.x - rect2.sizeX / 2 ||
        rect1.transform.y - rect1.sizeY / 2 > rect2.transform.y + rect2.sizeY / 2 ||
        rect1.transform.y + rect1.sizeY / 2 < rect2.transform.y - rect2.sizeY / 2
      ) {
        return new HitResult(false)
      } else {
        let overlapX = Math.min(
          (rect1.transform.x + rect1.sizeX / 2) - (rect2.transform.x - rect2.sizeX / 2),
          (rect2.transform.x + rect2.sizeX / 2) - (rect1.transform.x - rect1.sizeX / 2)
        )
        let overlapY = Math.min(
          (rect1.transform.y + rect1.sizeY / 2) - (rect2.transform.y - rect2.sizeY / 2),
          (rect2.transform.y + rect2.sizeY / 2) - (rect1.transform.y - rect1.sizeY / 2)
        )
        let normal = new Vector()
        if (overlapX < overlapY) {
          normal = new Vector(rect1.transform.x < rect2.transform.x ? -1 : 1, 0); // Left or Right
        } else {
          normal = new Vector(0, rect1.transform.y < rect2.transform.y ? -1 : 1); // Top or Bottom
        }
        if (Vector.dot(Vector.sub(rect2.transform, rect1.transform), normal) < 0) {
          normal = Vector.multiply(normal, -1);
        }
        let penDepth = Math.min(overlapX, overlapY)
        let contactPoint = Collisions.getContactPoint(rect1, rect2)
        return new HitResult(true, normal, penDepth, contactPoint)
      }
    } else { // Seperating Axes Thereom check
      let corners1 = Collisions.findCorners(rect1)
      let corners2 = Collisions.findCorners(rect2)
      let axes = [...Collisions.getAxes(corners1), ...Collisions.getAxes(corners2)]

      let minPenDepth = 10000
      let normal = new Vector()


      for (let axis of axes) {
        let projection1 = Collisions.projectCorners(corners1, axis)
        let projection2 = Collisions.projectCorners(corners2, axis)
        if (projection1.max < projection2.min || projection2.max < projection1.min) {
          return new HitResult(false) // Gap found = cant be colliding
        }

        let penDepth = Math.min(projection1.max - projection2.min, projection2.max - projection1.min)
        if (penDepth < minPenDepth) {
          minPenDepth = penDepth
          normal = Vector.normalize(axis)
        }
        if (Vector.dot(Vector.sub(rect2.transform, rect1.transform), normal) < 0) {
          normal = Vector.multiply(normal, -1);
        }

      }
      let contactPoint = Collisions.getContactPoint(rect1, rect2)
      return new HitResult(true, normal, minPenDepth, contactPoint) // No gap found = must be colliding
    }
  }
  /**
   * Determine if a line mesh component and a circle mesh component are in collision
   * @param {*} line The Line
   * @param {*} circle The Circle
   * @returns A HitResult object containing generalized information, not physics ready
   */
  static lineCircle(line, circle) {
    let [p1, p2] = Collisions.findEnds(line)
    console.log(Vector.pointToLine(p1, p2, circle.transform.getPosAsVector()))
    if (Vector.pointToLine(p1, p2, circle.transform.getPosAsVector()) > circle.radius) {
      return new HitResult(false)
    } else {
      let normal = Collisions.getCollisionNormal(line, circle)
      let penDepth = 1
      let contactPoint = Collisions.getContactPoint(line, circle)
      return new HitResult(true, normal, penDepth, contactPoint)
    }
  }
  /**
   * Determine if 2 line mesh components are in collision
   * @param {*} line1 Line 1
   * @param {*} line2 Line 2
   * @returns A HitResult object containing generalized information, not physics ready
   */
  static lineLine(line1, line2) {
    let [p1, p2] = Collisions.findEnds(line1)
    let [p3, p4] = Collisions.findEnds(line2)
    // Calculate distance to the point of intersection
    let d1 = ((p4.x - p3.x) * (p1.y - p3.y) - (p4.y - p3.y) * (p1.x - p3.x)) / ((p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y))
    let d2 = ((p2.x - p1.x) * (p1.y - p3.y) - (p2.y - p1.y) * (p1.x - p3.x)) / ((p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y))

    if (d1 >= 0 && d1 <= 1 && d2 >= 0 && d2 <= 1) {
      let normal = Collisions.getCollisionNormal(line1, line2)
      let penDepth = 1
      let contactPoint = Collisions.getContactPoint(line1, line2)
      return new HitResult(true, normal, penDepth, contactPoint)
    } else return new HitResult(false)
  }
  /**
   * Determine if a rectangle mesh component and a circle mesh component are in collision
   * @param {*} rect The Rectangle
   * @param {*} circle The Circle
   * @param {*} flip Default 1, if flip is -1, circle and rect are swapped
   * @returns 
   */
  static rectCircle(rect, circle, flip = 1) { // Updated to HitResult, fully physics ready
    let localC
    if (rect.transform.r != 0) {
      localC = Vector.rotateAbout(circle.transform.getPosAsVector(), rect.transform.getPosAsVector(), -rect.transform.r)
    } else {
      localC = circle.transform.getPosAsVector()
    }

    let tX = localC.x // If these get through the following ifs, then the circle is either horizontally or vertically "inside" the rect already
    let tY = localC.y

    if (localC.x < (rect.transform.x - (rect.sizeX / 2))) // Left Edge
      tX = (rect.transform.x - (rect.sizeX / 2))
    else if (localC.x > (rect.transform.x + (rect.sizeX / 2))) // Right Edge
      tX = (rect.transform.x + (rect.sizeX / 2))
    if (localC.y < (rect.transform.y - (rect.sizeY / 2))) // Top Edge
      tY = (rect.transform.y - (rect.sizeY / 2))
    else if (localC.y > (rect.transform.y + (rect.sizeY / 2))) // Bottom Edge
      tY = (rect.transform.y + (rect.sizeY / 2))

    let distX = localC.x - tX
    let distY = localC.y - tY
    let distance = Math.sqrt((distX ** 2) + (distY ** 2))
    if (distance <= circle.radius) {
      let normal
      if (Math.abs(distX) > Math.abs(distY)) { // Find closest edge, use that direction for normal
        normal = new Vector(distX > 0 ? -1 : 1, 0);
      } else {
        normal = new Vector(0, distY > 0 ? -1 : 1);
      }
      if (rect.transform.r !== 0) {
        normal = Vector.rotate(normal, rect.transform.r)
      }
      if (Vector.dot(Vector.sub(circle.transform.getPosAsVector(), rect.transform.getPosAsVector()), normal) < 0) {
        normal = Vector.multiply(normal, -1);
      }
      normal = Vector.multiply(normal, flip) // Fix for when function called by circle-rect rather than rect-circle
      let penDepth = circle.radius - distance
      let contactPoint = new Vector(tX, tY)
      return new HitResult(true, normal, penDepth, contactPoint)
    } else return new HitResult(false)
  }
  /**
   * Determine if a rectangle mesh component and a line mesh componenet are in collision
   * @param {*} rect The Rectangle
   * @param {*} line The Line
   * @returns A HitResult object containing useful information about the contact
   */
  static rectLine(rect, line) {
    let [p1, p2] = Collisions.findEnds(line)
    let corners = Collisions.findCorners(rect)
    let left = Collisions.lineLinePoints(p1, p2, corners[0], corners[2])
    let right = Collisions.lineLinePoints(p1, p2, corners[1], corners[3])
    let top = Collisions.lineLinePoints(p1, p2, corners[0], corners[1])
    let bottom = Collisions.lineLinePoints(p1, p2, corners[2], corners[3])
    let sides = [left, right, top, bottom]
    for (const side of sides) {
      if (side.blockingHit) {
        let normal = side.normal
        let penDepth = side.penDepth
        let contactPoint = side.contactPoint
        return new HitResult(true, normal, penDepth, contactPoint)
      }
    }
    return new HitResult(false)
  }
  /////////////////////////////////////////////////////////////////////
  //
  //
  // Helper Functions
  //
  //
  /////////////////////////////////////////////////////////////////////
  /**
   * Given a mesh, finds the corners of it's AABB
   * @param {*} mesh 
   * @returns An array of corner points in order of top left, top right, bottom left, bottom right
   */
  static findCorners(mesh) { // Returns (x,y) of each corner of a given mesh, in order of top left, top right, bottom left, bottom right
    let w, x, y, z
    switch (true) {
      case mesh instanceof Rectangle:
        w = new Vector((mesh.transform.x - mesh.sizeX / 2), (mesh.transform.y - mesh.sizeY / 2)) // Top left
        x = new Vector((mesh.transform.x + mesh.sizeX / 2), (mesh.transform.y - mesh.sizeY / 2)) // Top Right
        y = new Vector((mesh.transform.x - mesh.sizeX / 2), (mesh.transform.y + mesh.sizeY / 2)) // Bottom Left
        z = new Vector((mesh.transform.x + mesh.sizeX / 2), (mesh.transform.y + mesh.sizeY / 2)) // Bottom Right
        if (mesh.transform.r != 0) {
          w = Vector.rotateAbout(w, mesh.transform.getPosAsVector(), mesh.transform.r)
          x = Vector.rotateAbout(x, mesh.transform.getPosAsVector(), mesh.transform.r)
          y = Vector.rotateAbout(y, mesh.transform.getPosAsVector(), mesh.transform.r)
          z = Vector.rotateAbout(z, mesh.transform.getPosAsVector(), mesh.transform.r)
        }
        break;
      case mesh instanceof Circle:
        w = new Vector(mesh.transform.x - mesh.radius, mesh.transform.y - mesh.radius) // Top Left
        x = new Vector(mesh.transform.x + mesh.radius, mesh.transform.y - mesh.radius) // Top Right
        y = new Vector(mesh.transform.x - mesh.radius, mesh.transform.y + mesh.radius) // Bottom Left
        z = new Vector(mesh.transform.x + mesh.radius, mesh.transform.y + mesh.radius) // Bottom Right
        break;
      case mesh instanceof Line:
        let [p1, p2] = Collisions.findEnds(mesh)
        w = y = p1
        x = z = p2
        break;
      default:
        w, x, y, z = new Vector(0, 0)
    }
    return [w, x, y, z]
  }
  /**
   * Given 4 points as line endpoints, determines if the lines are in collision
   * @param {*} p1 Line 1 start
   * @param {*} p2 Line 1 end
   * @param {*} p3 Line 2 start
   * @param {*} p4 Line 2 end
   * @returns A hitresult object
   */
  static lineLinePoints(p1, p2, p3, p4) { // Accepts 4 vectors as line1 start and end, and line2 start and end
    // Calculate distance to the point of intersection
    let d1 = ((p4.x - p3.x) * (p1.y - p3.y) - (p4.y - p3.y) * (p1.x - p3.x)) / ((p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y))
    let d2 = ((p2.x - p1.x) * (p1.y - p3.y) - (p2.y - p1.y) * (p1.x - p3.x)) / ((p4.y - p3.y) * (p2.x - p1.x) - (p4.x - p3.x) * (p2.y - p1.y))

    if (d1 >= 0 && d1 <= 1 && d2 >= 0 && d2 <= 1) {
      let lineDirection = Vector.sub(p2, p1)
      let normal = Vector.normalize(new Vector(-lineDirection.y, lineDirection.x))
      let contactPoint = new Vector(p1.x + d1 * (p2.x - p1.x), p1.y + d1 * (p2.y - p1.y))
      let penDepth = Math.abs(Vector.dot(Vector.sub(contactPoint, p1), normal))
      return new HitResult(true, normal, penDepth, contactPoint)
    } else {
      return new HitResult(false)
    }
  }
  /**
   * Finds the x and y axes of a set of corners
   * @param {*} corners An array of 4 corner points
   * @returns An array of the 2 axis vectors
   */
  static getAxes(corners) { // Returns vectors perpendicular to the edges of the provided rect corners
    let e1 = Vector.sub(corners[1], corners[0])
    let e2 = Vector.sub(corners[2], corners[0])
    let a1 = Vector.normalize(new Vector(-e1.y, e1.x))
    let a2 = Vector.normalize(new Vector(-e2.y, e2.x))
    return [a1, a2]
  }
  /**
   * Given 4 corners and an axis, project the corners onto the axis
   * @param {*} corners 
   * @param {*} axis 
   * @returns The projection of the corners onto the axis
   */
  static projectCorners(corners, axis) { // Projects the corners of a rect onto an axis
    let min = Vector.dot(corners[0], axis)
    let max = min

    for (let i = 1; i < corners.length; i++) {
      let projection = Vector.dot(corners[i], axis)
      min = Math.min(min, projection)
      max = Math.max(max, projection)
    }

    return { min, max }
  }
/**
 * Given a line mesh, find the end point vectors
 * @param {*} line 
 * @returns An array of the end point vectors
 */
  static findEnds(line) { // Returns (x, y) of each end point of a given line
    let p1, p2
    if (line) {
      p1 = new Vector(line.transform.x - line.length / 2, line.transform.y)
      p2 = new Vector(line.transform.x + line.length / 2, line.transform.y)
      if (line.transform.r != 0) {
        p1 = Vector.rotateAbout(p1, line.transform.getPosAsVector(), line.transform.r)
        p2 = Vector.rotateAbout(p2, line.transform.getPosAsVector(), line.transform.r)
      }
    } else {
      p1, p2 = new Vector(0, 0)
    }

    return [p1, p2]
  }
  /**
   * Finds the generic normal of 2 objects
   * @param {*} object1 
   * @param {*} object2 
   * @returns The normal vector
   */
  static getCollisionNormal(object1, object2) { // Returns generic normal value of collision between 2 objects
    let normal = Vector.normalize(Vector.sub(object2.transform.getPosAsVector(), object1.transform.getPosAsVector()))
    // if (Math.abs(normal.x) < 0.1) normal.x = 0
    // if (Math.abs(normal.y) < 0.1) normal.y = normal.y > 0 ? 1 : -1
    return normal
  }
  /**
   * Provides the mid point between the center of 2 meshes
   * @param {*} object1 
   * @param {*} object2 
   * @returns The mid point
   */
  static getContactPoint(object1, object2) { // Returns center point between 2 objects
    return new Vector(
      (object1.transform.x + object2.transform.x) / 2,
      (object1.transform.y + object2.transform.y) / 2
    )
  }
}

window.Collisions = Collisions
