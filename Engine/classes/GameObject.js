class GameObject { // Base class for all game objects. Lacks update as dynamic objects are created through the actor child class

    components = [] // Attached components
    layer = 0 // Draw layer, lower = drawn earlier
    started // Whether the object has started or not
    markedForDestroy // Remove all references to the object and delete on next update
    blocking // Whether the object provides blocking for collisions

    constructor(name = "GameObject") {
        this.name = name
        this.addComponent(new Transform())
        this.transform.x = 0
        this.transform.y = 0
        this.started = false
        this.markedForDestroy = false
        this.blocking = true
    }
    /**
     * Add a component to the object
     * @param {*} component The component to add
     */
    addComponent(component) { // Safely adds components and sets their parent
        this.components.push(component)
        component.parent = this
    }
    /**
     * Called on scene start and when an object is added to the scene
     */
    beginPlay() {
        for (let component of this.components) {
            if (component.beginPlay && !component.started) {
                component.beginPlay()
                component.started = true
            }
        }
    }
    /**
     * Called after update each frame to reflect the world state
     * @param {*} ctx The context to draw to
     */
    draw(ctx) { // Call draw on all components with a valid draw()
        for (let component of this.components) {
            if (component.draw) {
                component.draw(ctx)
            }
        }
    }
    /**
     * Called after draw each frame to draw to screen space, on the top layer
     * @param {*} ctx The context to draw to
     */
    drawUI(ctx) {
        for (let component of this.components) {
            if (component.drawUI) {
                component.drawUI(ctx)
            }
        }
    }
    /**
     * Called between draw and drawUI, toggleable in the engine, intended for in-dev use only
     * @param {*} ctx The context to draw to
     */
    drawDebug(ctx) {
        for (let component of this.components) {
            if (component.drawDebug) {
                component.drawDebug(ctx)
            }
        }
    }
    /**
     * Finds a component with the given name on the object
     * @param {*} name The constructor name of the component to search for 
     * @returns A reference to the component, if found
     */
    getComponent(name) {
        return this.components.find(c => c.constructor.name == name)
    }
    /**
     * Called when a collision occurs against this object
     * @param {*} object The object colliding
     * @param {*} hitResult Hit information related to the collision
     */
    hit(object, hitResult) {
        for (let component of this.components) {
            if (component.hit) {
                component.hit(object, hitResult)
            }
        }
    }
    /**
     * Remove object from the scene
     */
    destroy() {
        this.markedForDestroy = true
    }
    /**
     * Finds all instances of an object type in the scene
     * @param {*} name The name parameter of the object to find
     * @returns An array of matching objects
     */
    static filter(name) {
        return Engine.currentScene.gameObjects.filter(go => go.name == name)
    }
    /**
     * Finds the first instance of an object type
     * @param {*} name The name parameter of the object to find
     * @returns Reference to the object found
     */
    static find(name) {
        return Engine.currentScene.gameObjects.find(go => go.name == name)
    }
    /**
     * Get object transform
     */
    get transform() { // Easily get transform values
        return this.components[0]
    }
    /**
     * Get object mesh
     */
    get mesh() {
        return this.components.find(c => c instanceof Mesh)
    }
    /**
     * Get object physics component
     */
    get physics() {
        return this.components.find(p => p instanceof Physics)
    }
    /**
     * Add the object to the list of objects in the scene
     * @param {*} posX Starting X Position
     * @param {*} posY Starting Y Position
     * @param {*} r Starting rotation (in radians)
     */
    addToScene(posX = 0, posY = 0, r = 0) { // Add GameObject to currentScene list of GameObjects
        this.transform.x = posX
        this.transform.y = posY
        this.transform.r = r
        Engine.currentScene.gameObjects.push(this)
    }
}

window.GameObject = GameObject