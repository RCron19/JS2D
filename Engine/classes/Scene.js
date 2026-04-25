class Scene { // Base class for all scenes which house gameObjects to provide additional functionality

    gameObjects = [] // List of all gameObjects currently in the scene
    terrain = [] // List of all static objects
    actors = [] // List of all dynamic objects
    playerCamera = new Camera() // The default camera
    killPlaneY = 1000 // Y level at which objects will be destroyed

    constructor(levelName = "Scene", backgroundColor = "white") {
        this.backgroundColor = backgroundColor
        this.started = false
        this.levelName = levelName
    }
    /**
     * Called when a new scene is started, not when a scene is reloaded
     */
    beginPlay() { // Start the scene
        this.playerCamera.addToScene()
        this.started = true
        for (const gameObject of this.gameObjects) {
            if (gameObject.beginPlay && !gameObject.started) {
                gameObject.beginPlay()
                gameObject.started = true
            }
        }
    }
    /**
     * not actually in use right now
     */
    endPlay() {
        for (const gameObject of this.gameObjects) {
            if (gameObject.endPlay) {
                gameObject.endPlay()
            }
        }
    }
    /**
     * Calls draw to all objects in the scene, adjusting appropriately based on camera position and scale
     * @param {*} ctx The context to draw to
     */
    draw(ctx) { // Call draw on all gameObjects in the scene
        ctx.fillStyle = this.backgroundColor
        ctx.fillRect(0, 0, Engine.viewportSizeX, Engine.viewportSizeY)
        ctx.save()
        ctx.translate(-this.playerCamera.transform.x, -this.playerCamera.transform.y) // Update draw position based on camera position
        ctx.scale(this.playerCamera.transform.sX, this.playerCamera.transform.sX)
        for (const gameObject of this.gameObjects) {
            if (gameObject.draw) {
                gameObject.draw(ctx)
            }
        }
        ctx.restore()
    }
    /**
     * Calls drawUI on all objects in the scene
     * @param {*} ctx The context to draw to
     */
    drawUI(ctx) {
        for (const gameObject of this.gameObjects) {
            if(gameObject.drawUI) {
                gameObject.drawUI(ctx)
            }
        }
    }
    /**
     * Calls drawDebug on all objects in the scene
     * @param {*} ctx The context to draw to
     */
    drawDebug(ctx) {
        ctx.save()
        ctx.translate(-this.playerCamera.transform.x, -this.playerCamera.transform.y)
        for (const gameObject of this.gameObjects) {
            if(gameObject.drawDebug) {
                gameObject.drawDebug(ctx)
            }
        }
        ctx.restore()
    }
    /**
     * Calls update on all objects in the scene
     * @param {*} ctx The context to draw to
     */
    update(ctx) { // Call update on all gameObjects in the scene
        this.findCollisions()
        for (const gameObject of this.gameObjects) {
            if (gameObject.beginPlay && !gameObject.started) {
                gameObject.beginPlay()
                gameObject.started = true
            }
        }

        for (const gameObject of this.gameObjects) {
            if (gameObject.started && gameObject.update) {
                gameObject.update(ctx)
                if(gameObject.transform.y > this.killPlaneY) {
                    gameObject.markedForDestroy = true
                }
            }
        }

        this.gameObjects.sort((a, b) => a.layer - b.layer)
        this.gameObjects = this.gameObjects.filter(g => !g.markedForDestroy)
        this.actors = this.actors.filter(g => !g.markedForDestroy)
        this.terrain = this.terrain.filter(g => !g.markedForDestroy)
    }
    /**
     * Determines if any objects in the scene are in collision, and calls hit on the actors if necesary
     */
    findCollisions() { // Checks bounding boxes first, then precise collision if necessary
        for (const actor of this.actors) {
            if(actor.physics) {
                actor.physics.onGround = false
            }
        }
        for (let i = 0; i < this.actors.length; i++) { // Check all actors in the scene against eachother
            let actor1 = this.actors[i]
            for (let c = i + 1; c < this.actors.length; c++) {
                let actor2 = this.actors[c]
                if (Collisions.broadPhase(actor1, actor2)) {
                    let hit = Collisions.narrowPhase(actor1, actor2)
                    if (hit.blockingHit) {
                        actor1.hit(actor2, hit)
                        actor2.hit(actor1, hit)
                        PhysicsSystem.resolveCollision(actor1, actor2, hit)

                    }
                }
            }
        }
        for (const actor of this.actors) { // Check all actors in the scene against each terrain piece
            for (const terrainPiece of this.terrain) {
                if (Collisions.broadPhase(actor, terrainPiece)) {
                    let hit = Collisions.narrowPhase(actor, terrainPiece)
                    if (hit.blockingHit) {
                        actor.hit(terrainPiece, hit)
                        PhysicsSystem.resolveCollision(actor, terrainPiece, hit)
                    }
                }
            }
        }
    }
}

window.Scene = Scene