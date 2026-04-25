import "./classes/GameObject.js"
import "./classes/Actor.js"
import "./classes/Terrain.js"
import "./classes/Component.js"
import "./classes/Scene.js"

import "./components/Mesh.js"
import "./components/meshes/Circle.js"
import "./components/meshes/Rectangle.js"
import "./components/meshes/Line.js"
import "./components/TextComponent.js"
import "./components/Controller.js"
import "./components/Physics.js"
import "./components/Transform.js"
import "./components/AdvancedMovementComponent.js"
import "./components/AdvancedMovementController.js"
import "./components/AIController.js"
import "./components/ProgressBar.js"

import "./prefabs/Camera.js"
import "./prefabs/CollisionVolume.js"
import "./prefabs/LineTrace.js"

import "./static/Collisions.js"
import "./static/HitResult.js"
import "./static/PhysicsSystem.js"
import "./static/EventSystem.js"
import "./static/Event.js"
import "./static/DamageSystem.js"
import "./static/Globals.js"
import "./static/Input.js"
import "./static/Time.js"
import "./static/Vector.js"
import "./static/LevelData.js"

class Engine { // Driver class for the engine. All other classes must be imported here. 

    ctx // Current canvas context (2d)
    canvas // Current canvas
    viewportSizeX // The area which will render the current scene
    viewportSizeY
    currentScene // Currently selected scene
    nextScene // Next Scene to switch to
    debugMode = false // Whether to render debug components

    static tick() { // The core engine loop, updating and drawing all other necesarry engine and game assets
        if (Engine.nextScene) {
            Engine.currentScene = Engine.nextScene
            Engine.nextScene = null
            if(!Engine.currentScene.started) {
                Engine.currentScene.beginPlay()
            }
        }
        if(Input.keysDownThisFrame.includes("DebugMode")) {
            if(this.debugMode) {
                this.debugMode = false
            } else this.debugMode = true
        }
        this.canvas = document.querySelector("#canv")
        this.ctx = this.canvas.getContext("2d")
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
        Engine.currentScene.update(this.ctx)

        ctx.save()
        ctx.translate((ctx.canvas.width / 2) - (Engine.viewportSizeX / 2), (ctx.canvas.height / 2) - (Engine.viewportSizeY / 2))
        Engine.currentScene.draw(this.ctx)
        Engine.currentScene.drawUI(this.ctx)
        if (this.debugMode) Engine.currentScene.drawDebug(this.ctx)
        Engine.drawLetterbox(this.ctx)
        ctx.restore()


        Input.update()

    }

    static setup(name = "", viewportSizeX = 500, viewportSizeY = 500) { // Setup pre-tick info
        if (name != "") {
            document.title = name
        }
        this.viewportSizeX = viewportSizeX
        this.viewportSizeY = viewportSizeY
        document.body.style.margin = "0px"
        document.body.style.overflow = "hidden"

        let canvas = document.createElement("canvas")
        canvas.id = "canv"
        document.body.appendChild(canvas);

        document.addEventListener("keydown", Input.keydown)
        document.addEventListener("keyup", Input.keyup)
        document.addEventListener("mousemove", Input.mousemove)
        document.addEventListener("mouseup", Input.mouseup);
        document.addEventListener("mousedown", Input.mousedown);
        document.addEventListener("wheel", Input.wheel);

        document.addEventListener('contextmenu', event => event.preventDefault())

        setInterval(Engine.tick, Time.msBetweenFrames)
    }

    static changeScene(scene) { // Safely switch the currently selected scene and reset events
        EventSystem.events = []
        Engine.currentScene = scene
    }

    static drawLetterbox(ctx) {
        ctx.fillStyle = "darkgrey"
        ctx.strokeStyle = "black"
        ctx.lineWidth = Globals.lineWidthThin
        ctx.beginPath() // Right Side
        ctx.rect(Engine.viewportSizeX, -5, (ctx.canvas.width - Engine.viewportSizeX) / 2, Engine.viewportSizeY + 10)
        ctx.fill()
        ctx.beginPath() // Left Side
        ctx.rect(-((ctx.canvas.width - Engine.viewportSizeX) / 2), -5, (ctx.canvas.width - Engine.viewportSizeX) / 2, Engine.viewportSizeY + 10)
        ctx.fill()
        ctx.beginPath() // Top
        ctx.rect(-((ctx.canvas.width - Engine.viewportSizeX) / 2), -((ctx.canvas.height - Engine.viewportSizeY) / 2), ctx.canvas.width, ((ctx.canvas.height - Engine.viewportSizeY) / 2))
        ctx.fill()
        ctx.beginPath() // Bottom
        ctx.rect(-((ctx.canvas.width - Engine.viewportSizeX) / 2), Engine.viewportSizeY, ctx.canvas.width, ((ctx.canvas.height - Engine.viewportSizeY) / 2))
        ctx.fill()

        ctx.beginPath() // Border stroke
        ctx.rect(0, 0, Engine.viewportSizeX, Engine.viewportSizeY)
        ctx.stroke()
    }
}

window.Engine = Engine