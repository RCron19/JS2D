class Elevator extends Actor {
    constructor(enabled = true, floors = [], speed = 100) { // Input floors as an array of y levels
        super("Elevator")
        this.enabled = true
        this.running = false
        this.nextFloor = 0
        this.floors = []
        this.speed = speed
        if (floors.length > 0) {
            for (let i = 0; i < floors.length; i++) {
                this.floors.push(floors[i])
            }
        }
        this.sizeX = 200
        this.sizeY = 25
        this.player = GameObject.find("PlayerCharacter")
        this.interactComp = new InteractComponent("Use Elevator")
        this.addComponent(this.interactComp)
        this.addComponent(new Rectangle("darkslategrey", "dimgrey", this.sizeX, this.sizeY))
        this.blocking = true
    }
    beginPlay() {

    }
    update(ctx) {
        if (Vector.distance(this.player.transform.getPosAsVector(), this.transform.getPosAsVector()) < 150 && this.enabled && !this.running) {
            this.interactComp.interactable = true
        } else {
            this.interactComp.interactable = false
        }
        if (this.interactComp.interacting) {
            this.operate()
        }
        if (this.running) {
            if (this.floors[this.nextFloor] > this.transform.y) {
                console.log("down")
                this.move(new Vector(0, Time.deltaTime * this.speed))
                if (Math.abs(this.transform.y - this.floors[this.nextFloor]) < 1) {
                    this.transform.y = this.floors[this.nextFloor]
                    this.running = false
                }
            } else if (this.floors[this.nextFloor] < this.transform.y) {
                console.log("up")
                this.move(new Vector(0, -Time.deltaTime * this.speed))
                if (Math.abs(this.transform.y - this.floors[this.nextFloor]) < 1) {
                    this.transform.y = this.floors[this.nextFloor]
                    this.running = false
                }
            } else if(this.transform.y == this.floors[this.nextFloor]) {
                this.move(new Vector(0, 1))
                this.operate()
            }
        }
        super.update(ctx)
    }
    draw(ctx) {
        ctx.fillStyle = "lightslategrey"
        ctx.strokeStyle = "dimgrey"
        ctx.lineWidth = Globals.lineWidth
        ctx.beginPath()
        ctx.rect(this.transform.x - (this.sizeX / 2), this.transform.y - 200, this.sizeX, this.sizeY * 8)
        ctx.fill()
        ctx.stroke()
        ctx.fillStyle = "darkslategrey"
        ctx.strokeStyle = "dimgrey"
        ctx.beginPath()
        ctx.rect(this.transform.x - (this.sizeX / 2), this.transform.y - 200, this.sizeX, this.sizeY)
        ctx.fill()
        ctx.stroke()
        super.draw(ctx)
    }
    operate() {
        console.log(this.floors[this.nextFloor])
        if (this.nextFloor >= this.floors.length - 1) {
            this.nextFloor = 0
        } else this.nextFloor++
        this.running = true
        console.log(this.floors[this.nextFloor])
    }
}

window.Elevator = Elevator