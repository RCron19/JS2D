class Terrain extends GameObject { // Base class for static, non-updating game objects.
    constructor(name = "Terrain") {
        super(name)
    }
    /**
     * Add the terrain piece to the list of terrain in the scene
     * @param {*} posX Starting X Position
     * @param {*} posY Starting Y Position
     * @param {*} r Starting rotation (in radians)
     */
    addToScene(posX = 0, posY = 0, r = 0) {
        super.addToScene(posX, posY, r)
        Engine.currentScene.terrain.push(this)
    }
}

window.Terrain = Terrain